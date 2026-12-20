/**
 * T15 Pin Propagation (rebase plan step 6, wave 4, lane B4):
 * the declared target as the surface — a persona declares an
 * end-state and the system derives the gap backwards along
 * the links the register itself states — re-landed on GC4's
 * layer in the round 12 lane L12.4 form, as graded at C12
 * (CONTINUE; keeps K12.4a–e; all priced checks PASS;
 * divergences D1 and D2 accepted as declared).
 *
 * The discipline, from the theme record and the C12 verdicts:
 *
 * - The declared target is the surface. A persona declares an
 *   end-state (a blocked procedure or a kit); the system
 *   derives the gap backwards along links the register itself
 *   states (kit membership, shortfall blocking statements).
 *   No unstated link is derived; each target's face states
 *   its derivation coverage.
 * - Pins stand on the target's lines wherever this surface
 *   set renders them. A collection act landing on a pinned
 *   line re-states its target's standing in passing, in the
 *   same act, inside the act panel — no separate report act
 *   exists anywhere on this surface.
 * - A target's standing is counts of its lines by standing,
 *   never a percentage or a rolled-up verdict. The
 *   completable standing fires only when every line's served
 *   standing closes its gap, and it fires in the closing act
 *   itself; closing a completable target records its name on
 *   the set's closed line.
 * - A line whose required quantity the register does not
 *   state stands not stated and holds its target open; no
 *   count recorded against it closes it.
 * - Line standings compose as: Closed (found closes
 *   required), Short (found stated and short), Not stated
 *   (no found line, or required not stated), Blocked (a
 *   shortfall standing whole on the line).
 *
 * Bounds standing on the surface's face, in the contract
 * backlog's terms:
 *
 * - CB-SF2: no decision act — order, transfer, accept —
 *   stands offered anywhere on this surface; declaring,
 *   reading, or closing a target is not a decision act, and
 *   declaring a target orders nothing.
 * - CB-SF5: the priced target's lines stand in no kit and
 *   hold no location; no per-item session scope names them
 *   (the register states no kit membership, no location, and
 *   no quantity for ITM-00002, ITM-00003, and ITM-00004), so
 *   their counts stand through no session and no session act
 *   stands for them.
 * - D1, carried in C12's accepted form with its bound stated
 *   here rather than resolved: the one-screen density claim
 *   is priced and traced on the 20-line kit targets; the
 *   VIPIR (33-line) and 24P (45-line) bills stand whole as
 *   lists and scroll.
 * - D2, carried in C12's accepted form: the priced target's
 *   chain is its three shortfall-linked lines only; the M31
 *   event's wider bill (the shipping document's remaining
 *   lines) is reached by no link the register states for
 *   this target and stands on T10's surface, not in this
 *   chain.
 *
 * Writes: every write (declarations, count acts, target
 * closes) lands only through the persistence contract's
 * sanctioned path, saveThroughAdapter
 * (src/core/contracts/persistence.ts), as a snapshot in the
 * population's own MOS namespace. No record write touches a
 * browser-local side store beside the records pack.
 *
 * The data leg is a fixture composition in the schema's own
 * target and session shapes over real register rows, in the
 * L12.4 composition: identifiers, names, part numbers,
 * required quantities, kit memberships, and shortfall
 * standings are taken from the registers of record and
 * asserted by the trace harness (tools/test-targets-t15.mjs);
 * the fixture count sessions (CS-FIX form, one per carried
 * kit) are the targets' own record. The registers serve no
 * event rows (maintenance_events and requisitions serve zero
 * rows in both populations), so the priced target stands in
 * fixture form over the register's shortfall rows. The Motor
 * Transport register serves no shortfall row (0 served): no
 * blocked event target stands in its target set, and the set
 * states that absence on its face; nothing is manufactured.
 */
import {
  checkRecordWrite,
  saveThroughAdapter,
  type RecordWrite,
} from "../contracts/persistence";
import type { StorageAdapter, StorageSaveResult } from "../../adapters/types";

export type TargetsPopulation = "eaf" | "motor_t";

/** The persona who declares and closes targets (theme
 * record): the Work Center Supervisor. Count acts are the
 * sessions' acts, taken by the sessions' counter. */
export const SUPERVISOR = "Work Center Supervisor";
export const COUNTER = "Custodian";

export const SF2_BOUND =
  "No decision act — order, transfer, accept — stands offered anywhere on this surface (CB-SF2); declaring, reading, or closing a target is not a decision act, and declaring a target orders nothing.";

export const SF5_BOUND =
  "The priced target's lines stand in no kit and hold no location; no per-item session scope names them and their counts stand through no session (CB-SF5).";

export const D1_BOUND =
  "D1 (accepted at C12, bound stated): the one-screen density claim is priced and traced on the 20-line kit targets; the VIPIR (33-line) and 24P (45-line) bills stand whole as lists and scroll.";

export const D2_BOUND =
  "D2 (accepted at C12): the priced target's chain is its three shortfall-linked lines only; the M31 event's wider bill is reached by no link the register states for this target and stands on T10's surface, not in this chain.";

export const PRICED_COVERAGE =
  "Derivation coverage: the register states no kit membership, no location, and no quantity for ITM-00002, ITM-00003, and ITM-00004, so no session scope names them (CB-SF5) and no further link is derived. The chain is derived from the shortfall blocking statements only (D2).";

export const KIT_COVERAGE =
  "Derivation coverage: membership is the register's kit rows for this kit, stated whole; the register states no prerequisite link between members of this kit and no requisition for any member, and no further link is derived.";

/** A shortfall row standing whole, as the register serves it. */
export interface ShortfallStanding {
  id: string;
  itemId: string;
  nameAsWritten: string;
  partNumber: string | null;
  qtyRequired: string;
  qtyOnHandOrShipped: string;
  qtyShort: string;
  localStatus: string;
  basisClass: string;
  sourceRef: string;
  settledBy: string;
  /** The register's own statement of the blocking consequence. */
  notes: string;
}

export interface TargetLine {
  itemId: string;
  itemName: string;
  registerPartNumber: string | null;
  /** The register's stated required quantity; null where the
   * register states none — not stated, never filled. */
  required: number | null;
  /** The blocking shortfall standing whole, where one stands. */
  shortfall: ShortfallStanding | null;
}

export interface TargetDef {
  id: string;
  population: TargetsPopulation;
  kind: "priced-event" | "kit";
  /** The name recorded on the set's closed line at closing. */
  name: string;
  /** The end-state as declared: the blocked procedure or the kit. */
  endState: string;
  procedureRef: string | null;
  kitId: string | null;
  /** The register's exact system_or_kit string, for kit targets. */
  kitString: string | null;
  /** The fixture count session standing on this target, where one stands. */
  sessionId: string | null;
  /** The derivation coverage, stated on the target's face. */
  coverage: string;
  lines: readonly TargetLine[];
}

export interface FixtureSession {
  id: string;
  targetId: string;
  scopeRef: string;
  standing: "open";
  /** Lines standing not scanned at load; every other member
   * whose required quantity the register states stands found
   * at that quantity in this session's record. */
  openLines: readonly string[];
}

export interface TargetsFixture {
  population: TargetsPopulation;
  mosId: string;
  /** The priced blocked-procedure target, where the
   * population's register serves shortfalls (EAF only). */
  pricedTarget: TargetDef | null;
  /** Kit targets declarable on the surface, over kits the
   * register carries whole. */
  kitTargets: readonly TargetDef[];
  sessions: readonly FixtureSession[];
  /** The target set's absence standing, where the population
   * serves no shortfall row (Motor Transport). */
  absence: string | null;
}

// ------------------------------------------------------------------
// Fixture composition, in the L12.4 form over real register rows.
// ------------------------------------------------------------------

const SHF_NOTES =
  "qty_required and qty_short are blank by design: no held dataset carries a Qty Required for shipping lines, so the shortfall quantity is indeterminate, not zero (Lane F §1.3). These three lines block the M31 maintenance events that need them (plan §5 Maintenance Event).";
const SHF_SETTLED = "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)";
const SHF_STATUS = "Shipped zero; no held source records whether it was ever ordered";

function shf(id: string, itemId: string, name: string, part: string): ShortfallStanding {
  return {
    id,
    itemId,
    nameAsWritten: name,
    partNumber: part,
    qtyRequired: "",
    qtyOnHandOrShipped: "0 (Qty Shipped)",
    qtyShort: "",
    localStatus: SHF_STATUS,
    basisClass: "held",
    sourceRef: "Lane F §1.3; ship-1016.xlsx lines 2-4",
    settledBy: SHF_SETTLED,
    notes: SHF_NOTES,
  };
}

function L(
  itemId: string,
  itemName: string,
  part: string | null,
  required: number | null,
  shortfall: ShortfallStanding | null = null,
): TargetLine {
  return { itemId, itemName, registerPartNumber: part, required, shortfall };
}

const PRICED_TARGET: TargetDef = {
  id: "TGT-EAF-M31",
  population: "eaf",
  kind: "priced-event",
  name: "TGT-EAF-M31",
  endState: "M31 MCEAGS",
  procedureRef: "M31 182-day Card 3 (NAVAIR 51-5FAA-2)",
  kitId: null,
  kitString: null,
  sessionId: null,
  coverage: PRICED_COVERAGE,
  lines: [
    L("ITM-00002", "ROLLER ASSY, ENERGY ABS", "B3596AS264-1", null, shf("SHF-001", "ITM-00002", "ROLLER ASSY, ENERGY ABS", "B3596AS264-1")),
    L("ITM-00003", "ROLLER, ALUM, ENERGY ABSORBER", "B3596AS266-1", null, shf("SHF-002", "ITM-00003", "ROLLER, ALUM, ENERGY ABSORBER", "B3596AS266-1")),
    L("ITM-00004", "ROLLER ASSY, ALUM, STABZR", "B3596AS267-1", null, shf("SHF-003", "ITM-00004", "ROLLER ASSY, ALUM, STABZR", "B3596AS267-1")),
  ],
};

const DCP_TARGET: TargetDef = {
  id: "KIT-DCP-F83",
  population: "eaf",
  kind: "kit",
  name: "KIT-DCP-F83",
  endState: "DCP-F83 soil testing kit (Kessler K-100 family)",
  procedureRef: null,
  kitId: "KIT-DCP-F83",
  kitString: "DCP-F83 soil testing kit (Kessler K-100 family)",
  sessionId: "CS-FIX-EAF-T15",
  coverage: KIT_COVERAGE,
  lines: [
L("ITM-00747", "Dual-Mass Hammer, 17.6-pound", "K200", 1),
      L("ITM-00748", "Handle", "K102", 2),
      L("ITM-00749", "Upper Rod", "K-103", 2),
      L("ITM-00750", "Drive Rod", "K133775", 2),
      L("ITM-00751", "Ball Ended Hex Key 4-inch", "4218.420", 1),
      L("ITM-00752", "Wrench, 9/16-inch Open End, Black", "4218.445", 2),
      L("ITM-00753", "3-IN-ONE Oil", "4218.430", 1),
      L("ITM-00754", "Permanent Marker", "K555", 1),
      L("ITM-00755", "Quick-Connect Pin with Clip", "K450", 4),
      L("ITM-00756", "Drive Rod - Marking Tape", "K560", 1),
      L("ITM-00757", "Vertical Scale, 40-inch", "K500", 1),
      L("ITM-00758", "Vertical Scale Foot", "K510", 2),
      L("ITM-00759", "Vertical Scale Upper Attachment", "K530", 2),
      L("ITM-00760", "Hardened Point with Flats", "K700", 2),
      L("ITM-00761", "Cone Adapters with Flats", "K800", 3),
      L("ITM-00762", "Thread-Locking Compound", null, 1),
      L("ITM-00763", "Disposable Cones (Pack of 25)", "4218.900", 1),
      L("ITM-00764", "Manufacturer's User's Manual and CD", "K010", 2),
      L("ITM-00765", "NAVAIR Operation and Maintenance for the DCP", null, 2),
      L("ITM-00766", "Pelican 1720 Case with Custom Foam", "P-1720", 1),
  ],
};

const VIPIR_TARGET: TargetDef = {
  id: "KIT-VIPIR-L204",
  population: "eaf",
  kind: "kit",
  name: "KIT-VIPIR-L204",
  endState: "VIPIR-L204 airfield lighting package",
  procedureRef: null,
  kitId: "KIT-VIPIR-L204",
  kitString: "VIPIR-L204 airfield lighting package",
  sessionId: "CS-FIX-EAF-T15B",
  coverage: KIT_COVERAGE,
  lines: [
L("ITM-00767", "ILBE Pack", "628022-2", 1),
      L("ITM-00768", "POUCH 1", "628022-3", 1),
      L("ITM-00769", "VIPIR Lights", "69200", 20),
      L("ITM-00770", "POUCH 2", "628022-4", 1),
      L("ITM-00771", "Remote Control Receiver (Includes 10 spares)", "68002", 30),
      L("ITM-00772", "Remote Control Transmitter", "67003", 2),
      L("ITM-00773", "Antennas (Includes 8 spares)", "68006", 40),
      L("ITM-00774", "POUCH 3", "628022-5", 1),
      L("ITM-00775", "Universal Mounting Bases (Includes 10 spares)", "99001", 30),
      L("ITM-00776", "8-in. Cable Ties", "L-8-18-0-C", 100),
      L("ITM-00777", "14-in. Cable Ties", "MS3367-2-0", 100),
      L("ITM-00778", "POUCH 4", "628022-6", 1),
      L("ITM-00779", "Type 123 Batteries", "DL 123", 60),
      L("ITM-00780", "Type AA Batteries", "MN1500", 64),
      L("ITM-00781", "POUCH 5", "628022-7", 1),
      L("ITM-00782", "Safety Wire Rolls", "MS20995C41", 2),
      L("ITM-00783", "Spikes", "T-103", 50),
      L("ITM-00784", "Concrete Anchors", "ND3-134", 100),
      L("ITM-00785", "POUCH 6", "628022-8", 1),
      L("ITM-00786", "Masonry Drill Bits", "DW5402", 25),
      L("ITM-00787", "Hammers", "P16", 2),
      L("ITM-00788", "Phillips Screwdrivers", "64-102", 2),
      L("ITM-00789", "Flat Screwdrivers", "66-166", 2),
      L("ITM-00790", "Diagonal Pliers", "B107.11 TY I, CL 1, ST A", 2),
      L("ITM-00791", "Safety Wire Twister", "B107.18 TY I, CL 2, ST B", 2),
      L("ITM-00792", "Hand-Held Rock Drill", "P26", 2),
      L("ITM-00793", "CARRIED WITH THE KIT", null, null),
      L("ITM-00794", "Day Marker Panel (VS-17/GVX)", "8345-00-174-6865", 6),
      L("ITM-00795", "Chem Lights, Red", "6260-01-178-5559", 10),
      L("ITM-00796", "Chem Lights, Green", "6260-01-074-4229", 10),
      L("ITM-00797", "Chem Lights, Yellow", "6260-01-196-0136", 10),
      L("ITM-00798", "Sandbags", "8105-00-142-9345", 50),
      L("ITM-00799", "Entrenching Tool, Tri-Fold (E-Tool)", "5120-01-476-7556", 2),
  ],
};

const BII_TARGET: TargetDef = {
  id: "KIT-MT-BII",
  population: "motor_t",
  kind: "kit",
  name: "KIT-MT-BII",
  endState: "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)",
  procedureRef: null,
  kitId: "KIT-MT-BII",
  kitString: "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)",
  sessionId: "CS-FIX-MT-T15",
  coverage: KIT_COVERAGE,
  lines: [
L("MT-00048", "BEARING,SLEEVE", "12340310", 1),
      L("MT-00049", "SETSCREW", "9428747", 4),
      L("MT-00050", "BAG,ASSEMBLY,PAMPHLET", "11676920", 1),
      L("MT-00051", "BAG,TOOL,ENVELOPE TYPE", "MIL-B-43648-4", 1),
      L("MT-00052", "BINDER,LOOSE-LEAF", "11677003", 1),
      L("MT-00053", "EXTINGUISHER,FIRE", "12255633-1", 1),
      L("MT-00054", "FIRST AID KIT,GENERAL PURPOSE", "11677011", 1),
      L("MT-00055", "FOLDER,FILE", "43986-1", 1),
      L("MT-00056", "HANDLE,JACK", "12255298", 1),
      L("MT-00057", "JACK,SCISSORS,HAND", "11640481", 1),
      L("MT-00058", "MAX TOOL KIT", "57K3528", 1),
      L("MT-00059", "CASE,CARRYING", "595-030", 1),
      L("MT-00060", "AX,HAND", "595-010", 1),
      L("MT-00061", "SHOVEL ATTACHMENT", "595-040", 1),
      L("MT-00062", "PLIERS,SLIP JOINT", "11655775-3", 1),
      L("MT-00063", "SCREWDRIVER,CROSS TIP", "11655777-12", 1),
      L("MT-00064", "SCREWDRIVER,FLAT TIP", "SSDE-66", 1),
      L("MT-00065", "SPREADER BAR ASSEMBLY", "12342102", 1),
      L("MT-00066", "TM 9-2320-280-10 (OPERATOR'S MANUAL, IN PAMPHLET BAG)", null, 1),
      L("MT-00067", "HOSE ASSEMBLY,AIR BREATHING, 6 FT (BII assembly)", null, 1),
  ],
};

const P24_TARGET: TargetDef = {
  id: "KIT-MT-24P",
  population: "motor_t",
  kind: "kit",
  name: "KIT-MT-24P",
  endState: "HMMWV M998 series — TM 9-2320-280-24P",
  procedureRef: null,
  kitId: "KIT-MT-24P",
  kitString: "HMMWV M998 series — TM 9-2320-280-24P",
  sessionId: "CS-FIX-MT-T15B",
  coverage: KIT_COVERAGE,
  lines: [
L("MT-00003", "SCREW,CAP,HEXAGON HEAD", "B1821BH075C475N", 6),
      L("MT-00004", "WASHER,FLAT", "2436168", 16),
      L("MT-00005", "NUT,SELF-LOCKING,HEXAGON", "MS51943-45", 8),
      L("MT-00006", "NUT,SELF-LOCKING,HEXAGON", "MS51943-35", 8),
      L("MT-00007", "NUT,SELF-LOCKING,HEXAGON", "MS51943-36", 8),
      L("MT-00008", "WASHER,FLAT", "2436162", 16),
      L("MT-00009", "WASHER,FLAT", "2436163", 16),
      L("MT-00010", "ARM,CONTROL,VEHICULAR", "5584769", 1),
      L("MT-00011", "ARM,CONTROL,VEHICULAR", "5584770", 1),
      L("MT-00012", "BUSHING,SLEEVE", "12338270", 2),
      L("MT-00013", "PARTS KIT,BALL JOINT", "C-205-TEZ-35", 2),
      L("MT-00014", "FITTING,LUBRICATION", "MS15001-1", 1),
      L("MT-00015", "NUT,PLAIN,SLOTTED,HEXAGON", "MS35692-54", 1),
      L("MT-00016", "RETAINER,BALL JOINT", "12338320", 2),
      L("MT-00017", "NUT,SELF-LOCKING,HEXAGON", "MS51943-35", 1),
      L("MT-00018", "WASHER,LOCK", "MS35338-46", 1),
      L("MT-00019", "WASHER,KEY", "5585103", 1),
      L("MT-00020", "PIN,STRAIGHT,THREADED", "12339310", 1),
      L("MT-00021", "STEERING WHEEL", "12446803", 1),
      L("MT-00022", "NUT,PLAIN,HEXAGON", "7063812", 1),
      L("MT-00023", "HOUSING,STEERING COLUMN", "12446802", 1),
      L("MT-00024", "SUPPORT,STEERING COLUMN", "12342875", 1),
      L("MT-00025", "WASHER,FLAT", "MS27183-10", 2),
      L("MT-00026", "SUPPORT,STEERING COLUMN", "12342876", 1),
      L("MT-00027", "NUT,SELF-LOCKING,HEXAGON", "8712289-4", 2),
      L("MT-00028", "FITTING,LUBRICATION", "MS15002-1", 1),
      L("MT-00029", "PROPELLER SHAFT WITH UNIVERSAL JOINT", "902-04-48-244", 1),
      L("MT-00030", "RESISTOR,FIXED,WIRE WOUND", "12338468", 1),
      L("MT-00031", "NUT,PLAIN,HEXAGON", "5593038", 2),
      L("MT-00032", "CLAMP,HOSE", "481655-305", 10),
      L("MT-00033", "TUBE,BENT,METALLIC", "12339263", 1),
      L("MT-00034", "SCREW,CAP,HEXAGON HEAD", "MS90725-6", 1),
      L("MT-00035", "GROMMET,NONMETALLIC", "AN931-10-14", 2),
      L("MT-00036", "HEATER,VEHICULAR,COMPARTMENT", "30250", 1),
      L("MT-00037", "MOTOR,DIRECT CURRENT", "30266", 1),
      L("MT-00038", "PLATE,MOUNTING", "12342809", 1),
      L("MT-00039", "WASHER,LOCK", "MS35333-39", 2),
      L("MT-00040", "NUT,PLAIN,HEXAGON", "MS35650-302", 2),
      L("MT-00041", "IMPELLER,FAN,AXIAL", "12342808", 1),
      L("MT-00042", "NUT,SELF-LOCKING,HEXAGON", "MS51943-33", 4),
      L("MT-00043", "WASHER,FLAT", "2436162", 4),
      L("MT-00044", "GLOW PLUG", "6A843G115", null),
      L("MT-00045", "HUB ASSEMBLY,VEHICULAR", "6009352", null),
      L("MT-00046", "GENERATOR,ENGINE ACCESSORY", "5730136", null),
      L("MT-00047", "Support Assembly, B", "12338637", null),
  ],
};

const EAF_FIXTURE: TargetsFixture = {
  population: "eaf",
  mosId: "EAF-7011",
  pricedTarget: PRICED_TARGET,
  kitTargets: [DCP_TARGET, VIPIR_TARGET],
  sessions: [
    { id: "CS-FIX-EAF-T15", targetId: "KIT-DCP-F83", scopeRef: "kit KIT-DCP-F83", standing: "open", openLines: ["ITM-00749", "ITM-00755"] },
    { id: "CS-FIX-EAF-T15B", targetId: "KIT-VIPIR-L204", scopeRef: "kit KIT-VIPIR-L204", standing: "open", openLines: ["ITM-00793"] },
  ],
  absence: null,
};

const MT_FIXTURE: TargetsFixture = {
  population: "motor_t",
  mosId: "MOTOR-T-3521-3531",
  pricedTarget: null,
  kitTargets: [BII_TARGET, P24_TARGET],
  sessions: [
    { id: "CS-FIX-MT-T15", targetId: "KIT-MT-BII", scopeRef: "kit KIT-MT-BII", standing: "open", openLines: ["MT-00066", "MT-00067"] },
    { id: "CS-FIX-MT-T15B", targetId: "KIT-MT-24P", scopeRef: "kit KIT-MT-24P", standing: "open", openLines: ["MT-00044", "MT-00045", "MT-00046", "MT-00047"] },
  ],
  absence:
    "Motor Transport serves no shortfall row (0 served): no blocked event target stands in this target set, and none is manufactured.",
};

export const TARGETS_FIXTURES: Record<TargetsPopulation, TargetsFixture> = {
  eaf: EAF_FIXTURE,
  motor_t: MT_FIXTURE,
};

export function allTargets(fixture: TargetsFixture): TargetDef[] {
  return [...(fixture.pricedTarget ? [fixture.pricedTarget] : []), ...fixture.kitTargets];
}

export function targetOf(fixture: TargetsFixture, targetId: string): TargetDef {
  const t = allTargets(fixture).find((x) => x.id === targetId);
  if (!t) throw new Error(`unknown target ${targetId}`);
  return t;
}

export function sessionOf(fixture: TargetsFixture, sessionId: string): FixtureSession | null {
  return fixture.sessions.find((s) => s.id === sessionId) ?? null;
}

// ------------------------------------------------------------------
// State and standings. Standings derive per line from its own
// served facts; the target's standing is the counts.
// ------------------------------------------------------------------

export interface TargetsState {
  fixture: TargetsFixture;
  /** Kit target ids declared on the surface, in declaration order. */
  declared: string[];
  /** The sessions' found lines as they stand: sessionId to
   * (itemId to found quantity). Seeded from the fixture
   * sessions' records; the count acts move them. */
  sessionLines: Record<string, Record<string, number>>;
  /** Names of closed targets, standing on the set's closed line. */
  closed: string[];
  closedIds: string[];
}

export function initialTargetsState(fixture: TargetsFixture): TargetsState {
  const sessionLines: Record<string, Record<string, number>> = {};
  for (const session of fixture.sessions) {
    const target = targetOf(fixture, session.targetId);
    const lines: Record<string, number> = {};
    for (const line of target.lines) {
      if (line.required !== null && !session.openLines.includes(line.itemId)) {
        lines[line.itemId] = line.required;
      }
    }
    sessionLines[session.id] = lines;
  }
  return { fixture, declared: [], sessionLines, closed: [], closedIds: [] };
}

/** The targets standing on the set: the priced target (where
 * one stands) and the declared kit targets, none of them closed. */
export function standingTargets(state: TargetsState): TargetDef[] {
  return allTargets(state.fixture).filter(
    (t) =>
      !state.closedIds.includes(t.id) &&
      (t.kind === "priced-event" || state.declared.includes(t.id)),
  );
}

export type LineStanding = "blocked" | "closed" | "short" | "not-stated";

export const STANDING_LABEL: Record<LineStanding, string> = {
  blocked: "Blocked",
  closed: "Closed",
  short: "Short",
  "not-stated": "Not stated",
};

export function lineStanding(state: TargetsState, target: TargetDef, line: TargetLine): LineStanding {
  if (line.shortfall) return "blocked";
  if (line.required === null) return "not-stated";
  if (!target.sessionId) return "not-stated";
  const found = state.sessionLines[target.sessionId]?.[line.itemId];
  if (found === undefined) return "not-stated";
  if (found >= line.required) return "closed";
  return "short";
}

/** The found quantity standing on a line, where a session line stands. */
export function foundOf(state: TargetsState, target: TargetDef, line: TargetLine): number | null {
  if (!target.sessionId) return null;
  return state.sessionLines[target.sessionId]?.[line.itemId] ?? null;
}

/** The target's standing: counts of lines by standing, stated
 * as counts, never as a percentage or a verdict. */
export function targetStanding(
  state: TargetsState,
  target: TargetDef,
): Record<LineStanding, number> {
  const counts: Record<LineStanding, number> = { blocked: 0, closed: 0, short: 0, "not-stated": 0 };
  for (const line of target.lines) counts[lineStanding(state, target, line)]++;
  return counts;
}

/** The completable standing: every line's served standing
 * closes its gap. Fires only on full served closure. */
export function isCompletable(state: TargetsState, target: TargetDef): boolean {
  return target.lines.length > 0 && targetStanding(state, target).closed === target.lines.length;
}

export interface PinnedLine {
  target: TargetDef;
  line: TargetLine;
}

/** Every pinned line across standing targets, each naming its target. */
export function pinnedLines(state: TargetsState): PinnedLine[] {
  return standingTargets(state).flatMap((target) => target.lines.map((line) => ({ target, line })));
}

/** From a pinned line, the targets whose chains name it —
 * the link in the line-to-target direction. */
export function targetsNaming(fixture: TargetsFixture, itemId: string): TargetDef[] {
  return allTargets(fixture).filter((t) => t.lines.some((l) => l.itemId === itemId));
}

// ------------------------------------------------------------------
// Acts. Every act is a pure transition; the surface persists
// the resulting state through persistTargets below.
// ------------------------------------------------------------------

export interface RestatedStanding {
  targetId: string;
  targetName: string;
  counts: Record<LineStanding, number>;
  completable: boolean;
}

export interface ActResult {
  state: TargetsState;
  refusal: string | null;
  /** The target standing re-stated in passing by a count act,
   * in the same act; null for other acts and refusals. */
  restated: RestatedStanding | null;
}

function refusal(state: TargetsState, ground: string): ActResult {
  return { state, refusal: ground, restated: null };
}

function restate(state: TargetsState, target: TargetDef): RestatedStanding {
  return {
    targetId: target.id,
    targetName: target.name,
    counts: targetStanding(state, target),
    completable: isCompletable(state, target),
  };
}

/** Declaring a target on a kit: an act of the Work Center
 * Supervisor. The target lands with its chain standing —
 * exactly the register's members for the kit — its
 * derivation coverage on its face, and its gap whole at
 * declaration. Declaring a target orders nothing (CB-SF2). */
export function declareTarget(state: TargetsState, targetId: string, actor: string): ActResult {
  if (actor !== SUPERVISOR) {
    return refusal(state, `Declaring a target stands for the ${SUPERVISOR}; ${actor} holds no declare act`);
  }
  const target = state.fixture.kitTargets.find((t) => t.id === targetId);
  if (!target) return refusal(state, `${targetId} is not a declarable kit target in this population`);
  if (state.closedIds.includes(targetId)) return refusal(state, `${targetId} stands closed`);
  if (state.declared.includes(targetId)) return refusal(state, `${targetId} already stands declared`);
  return { state: { ...state, declared: [...state.declared, targetId] }, refusal: null, restated: null };
}

/** Weighted interaction 2's act: a collection act landing on
 * a pinned line — a count through the target's fixture count
 * session. The act re-states the target's standing in
 * passing, in the same act (the returned restated standing,
 * derived from the session lines this act moves); no
 * separate report act exists. A line whose required quantity
 * the register does not state takes the count as a record
 * and stands not stated still, holding its target open. A
 * priced target's line stands in no session (CB-SF5) and
 * takes no count act. */
export function countLine(
  state: TargetsState,
  sessionId: string,
  itemId: string,
  value: number,
  actor: string,
): ActResult {
  if (actor !== COUNTER) {
    return refusal(state, `A count act stands for the sessions' counter, ${COUNTER}; ${actor} holds no count act`);
  }
  const priced = state.fixture.pricedTarget;
  if (priced && priced.lines.some((l) => l.itemId === itemId)) {
    return refusal(
      state,
      `${itemId} stands in no kit and holds no location; no session scope names it and its count stands through no session (CB-SF5)`,
    );
  }
  const session = sessionOf(state.fixture, sessionId);
  if (!session) {
    return refusal(state, `No session ${sessionId} stands in this population`);
  }
  const target = targetOf(state.fixture, session.targetId);
  const line = target.lines.find((l) => l.itemId === itemId);
  if (!line) return refusal(state, `${itemId} is not a line of ${target.id}`);
  if (!Number.isInteger(value) || value < 0) {
    return refusal(state, "A count is a whole number, zero or more");
  }
  const lines = { ...(state.sessionLines[session.id] ?? {}), [itemId]: value };
  const next: TargetsState = { ...state, sessionLines: { ...state.sessionLines, [session.id]: lines } };
  return { state: next, refusal: null, restated: restate(next, target) };
}

/** Weighted interaction 3's closing act: closing a target
 * whose completable standing stands. An act of the Work
 * Center Supervisor; the target's name is recorded on the
 * set's closed line. Closing is not a decision act (CB-SF2). */
export function closeTarget(state: TargetsState, targetId: string, actor: string): ActResult {
  if (actor !== SUPERVISOR) {
    return refusal(state, `Closing a target stands for the ${SUPERVISOR}; ${actor} holds no close act`);
  }
  const target = allTargets(state.fixture).find((t) => t.id === targetId);
  if (!target) return refusal(state, `No target ${targetId} stands in this population`);
  if (state.closedIds.includes(targetId)) return refusal(state, `${targetId} already stands closed`);
  if (!standingTargets(state).some((t) => t.id === targetId)) {
    return refusal(state, `${targetId} does not stand on the target set`);
  }
  if (!isCompletable(state, target)) {
    const counts = targetStanding(state, target);
    return refusal(
      state,
      `${targetId} does not stand completable: Closed ${counts.closed} · Short ${counts.short} · Not stated ${counts["not-stated"]} · Blocked ${counts.blocked}; a target closes only when every line's served standing closes its gap`,
    );
  }
  return {
    state: {
      ...state,
      declared: state.declared.filter((d) => d !== targetId),
      closed: [...state.closed, target.name],
      closedIds: [...state.closedIds, targetId],
    },
    refusal: null,
    restated: null,
  };
}

// ------------------------------------------------------------------
// Persistence: the sanctioned write path only.
// ------------------------------------------------------------------

export function targetsWriteDescriptor(): RecordWrite {
  return {
    act: "declared target record",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export interface TargetsSnapshotState {
  population: TargetsPopulation;
  declared: string[];
  sessionLines: Record<string, Record<string, number>>;
  closed: string[];
  closedIds: string[];
}

export function targetsSnapshotOf(state: TargetsState): TargetsSnapshotState {
  return {
    population: state.fixture.population,
    declared: state.declared,
    sessionLines: state.sessionLines,
    closed: state.closed,
    closedIds: state.closedIds,
  };
}

/** Restore a state from a persisted snapshot over the
 * population's fixture, so standings persist across the
 * save/read-back with no silent reset — the load-on-mount
 * leg of the port form reads this record on a fresh load. */
export function targetsStateFromSnapshot(fixture: TargetsFixture, snap: TargetsSnapshotState): TargetsState {
  return {
    fixture,
    declared: snap.declared ?? [],
    sessionLines: snap.sessionLines ?? {},
    closed: snap.closed ?? [],
    closedIds: snap.closedIds ?? [],
  };
}

/**
 * The targets surface's only write: the target set's record
 * (declarations, the sessions' count lines, target closes)
 * saved as a snapshot through the persistence contract's
 * sanctioned path, in the population's MOS namespace. A
 * snapshot from another namespace is refused by the contract,
 * as the trace harness proves at adapter level.
 */
export async function persistTargets(
  adapter: StorageAdapter,
  state: TargetsState,
): Promise<StorageSaveResult> {
  const verdict = checkRecordWrite(targetsWriteDescriptor());
  if (!verdict.ok) {
    return {
      ok: false,
      baseHash: `targets-population:${state.fixture.population}`,
      message: verdict.violations.join("; "),
    };
  }
  return saveThroughAdapter<TargetsSnapshotState>(
    adapter,
    {
      mosId: state.fixture.mosId,
      baseHash: `targets-population:${state.fixture.population}`,
      updatedAt: new Date().toISOString(),
      state: targetsSnapshotOf(state),
    },
    `targets-${state.fixture.population}`,
  );
}
