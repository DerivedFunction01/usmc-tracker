/**
 * T10 Task Card (rebase plan step 6, lane A3): the maintenance
 * event as the surface — one event standing whole with its bill
 * of requirements in procedure order, staged requirement by
 * requirement through the served count-session acts, and
 * reconciled at its close form — re-landed on GC4's layer in
 * the round 11 lane L11.1 form, as graded at C11 (all priced
 * checks met; keeps: the event home, the blocked-requirement
 * read, the procedure-order advance, the reconciliation close
 * form, and the Requirement Link in both directions).
 *
 * The discipline, from the theme record and the C11 verdicts:
 *
 * - The event is a named object with a bill. Its requirements
 *   stand in procedure order, each carrying its item's standing
 *   and its own three quantities (required, staged, consumed)
 *   as served. A requirement's standing derives per requirement
 *   from its own served facts; the event's standing is the
 *   conjunction stated as counts of requirements by standing,
 *   never a percentage or a rolled-up verdict.
 * - A blocked item's consequence is the event it blocks: a
 *   blocked requirement names its blocking item and that item's
 *   shortfall standing whole, on the register's own statement.
 * - The Requirement Link is a standing navigation act in both
 *   directions: from an event to any requirement's item, and
 *   from a named item to the events whose bills name it.
 * - At the close form, consumed and found stand per requirement
 *   against required; a divergent requirement stands as two
 *   readings, never averaged or reconciled away.
 * - A quantity the register does not state stands not stated,
 *   never as zero and never as staged.
 *
 * Bounds standing on the surface's face, in the contract
 * backlog's terms:
 *
 * - CB-SF2: the event's disposition is not a served act. No
 *   decision act (proceed, accept, waive, order, transfer)
 *   stands offered anywhere on this surface; a blocked
 *   requirement's disposition stands as read and evidenced
 *   only. The staging leg works through the served
 *   count-session acts only.
 * - CB-SF5: a requirement whose item stands in no kit and
 *   holds no location has no session form; the card states
 *   that standing on the requirement's face and offers no
 *   session act for it.
 * - D1, carried in C11's accepted form with its bound stated
 *   here rather than resolved: no maintenance event row stands
 *   served in either starter population, so the priced
 *   instance (the M31 182-day event) stands unscoped — every
 *   requirement on it stands quantities-not-stated and
 *   unscoped, and no session act can stand on it. The priced
 *   instance carries the blocked read, the link, the density
 *   check, and the SF5 form; the staging and reconciliation
 *   legs are exercised on the scoped companion fixture event
 *   (EVT-FIX-EAF-2, the DCP-F83 kit event), whose bill the
 *   register states quantities and scopes for. The bound
 *   retires when the programme's event-population item serves
 *   event rows with scoped bills.
 * - D2, carried in C11's accepted form: procedure order on the
 *   priced bill is the shipping document's line order (ship-1016
 *   lines 1 to 8), the order the register's own source document
 *   names the items in, the card's step order not being
 *   item-keyed in any held record; the order basis stands on
 *   the event's face.
 *
 * Writes: the staging acts' records land only through the
 * persistence contract's sanctioned path, saveThroughAdapter
 * (src/core/contracts/persistence.ts), as a snapshot in the
 * population's own MOS namespace. No record write touches a
 * browser-local side store beside the records pack.
 *
 * The data leg is a fixture composition in the schema's own
 * event and requirement shapes over real register rows, in
 * the L11.1 composition: identifiers, names, part numbers,
 * provenance, required quantities, scopes, and shortfall
 * standings are taken from the register of record and asserted
 * by the trace harness (tools/test-events-t10.mjs); staged,
 * consumed, and found are the fixture events' own record,
 * composed in the L11.1 form. The Motor Transport population
 * serves no event: its event set states the absence, and its
 * Requirement Link states that no shipped-zero shortfall
 * stands in its register; nothing is manufactured for it.
 */
import {
  checkRecordWrite,
  saveThroughAdapter,
  type RecordWrite,
} from "../contracts/persistence";
import type { StorageAdapter, StorageSaveResult } from "../../adapters/types";

export type EventsPopulation = "eaf" | "motor_t";

/** The persona who works the event: staging and reconciliation
 * are the Maintainer's acts (theme record, commitment 5). */
export const MAINTAINER = "Maintainer";

export const SF2_BOUND =
  "The event's disposition is not a served act (CB-SF2): no decision act — proceed, accept, waive, order, or transfer — stands offered on this surface; a blocked requirement's disposition stands as read and evidenced only.";

export const SF5_BOUND =
  "A requirement whose item stands in no kit and holds no location has no session form (CB-SF5); the card states that standing on the requirement's face and offers no session act for it.";

export const D1_BOUND =
  "D1 (accepted at C11, bound stated): no maintenance event row stands served in either starter population, so the priced instance stands unscoped — the staging and reconciliation legs are exercised on the scoped companion fixture event EVT-FIX-EAF-2; the priced instance carries the blocked read, the Requirement Link, and the SF5 form.";

export interface ItemProvenance {
  basisClass: string;
  verificationStatus: string;
  settledBy: string;
  sourceRef: string;
}

/** A shortfall row standing whole, as the register serves it. */
export interface ShortfallStanding {
  id: string;
  itemId: string;
  nameAsWritten: string;
  partNumber: string | null;
  qtyOnHandOrShipped: string;
  localStatus: string;
  basisClass: string;
  sourceRef: string;
  settledBy: string;
  /** The register's own statement of the blocking consequence. */
  notes: string;
}

export interface EventRequirement {
  itemId: string;
  itemName: string;
  registerPartNumber: string | null;
  provenance: ItemProvenance;
  /** The register's stated required quantity; null where the
   * register states none — not stated, never filled. */
  required: number | null;
  /** The fixture event's own record of what the work consumed;
   * null where the record states none. */
  consumed: number | null;
  /** The reconciliation session's found quantity; null where
   * the session's record states none. */
  found: number | null;
  /** The item's place as the register serves it; null where the
   * register states no location. */
  location: string | null;
  /** True where a count-session scope names this requirement's
   * item on this event (a kit scope), so a staging act stands. */
  scoped: boolean;
  /** The blocking shortfall standing whole, where one stands. */
  shortfall: ShortfallStanding | null;
}

export interface EventRecord {
  id: string;
  mosId: string;
  population: EventsPopulation;
  endItem: string;
  /** Null where no procedure reference stands in the register
   * for the event — not stated, never filled. */
  procedureRef: string | null;
  /** The order basis for the bill, stated on the event's face. */
  orderBasis: string;
  /** The fixture composition, stated on the event's face. */
  composition: string;
  requirements: readonly EventRequirement[];
}

export interface FixtureSession {
  id: string;
  eventId: string;
  scopeRef: string;
  standing: "open" | "closed";
  role: "staging" | "reconciliation";
  /** Lines standing at load: itemId to counted quantity. A
   * requirement with no line stands not staged (staging) in
   * the staging session's record. */
  linesAtLoad: Readonly<Record<string, number>>;
}

export interface EventsFixture {
  population: EventsPopulation;
  mosId: string;
  events: readonly EventRecord[];
  sessions: readonly FixtureSession[];
  /** The shipped-zero items standing on the event set as the
   * Requirement Link's named items. */
  linkItems: readonly ShortfallStanding[];
  /** The event set's absence standing, where the population
   * serves no event (Motor Transport). */
  absence: string | null;
  /** The link's standing where no shipped-zero shortfall
   * stands in the population's register (Motor Transport). */
  linkAbsence: string | null;
}

// ------------------------------------------------------------------
// Fixture composition, in the L11.1 form over real register rows.
// ------------------------------------------------------------------

const M31_SETTLED =
  "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)";
const DCP_SETTLED =
  "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)";
const DCP_SOURCE = "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json";
const SHF_NOTES =
  "qty_required and qty_short are blank by design: no held dataset carries a Qty Required for shipping lines, so the shortfall quantity is indeterminate, not zero (Lane F §1.3). These three lines block the M31 maintenance events that need them (plan §5 Maintenance Event).";
const SHF_SETTLED = "Requisition and awaiting-parts history, OOMA/NALCOMIS extracts (§1B)";
const SHF_STATUS = "Shipped zero; no held source records whether it was ever ordered";

function m31Provenance(line: number): ItemProvenance {
  return {
    basisClass: "held",
    verificationStatus: "provisional",
    settledBy: M31_SETTLED,
    sourceRef: `Lane F §1.1/§1.5; ship-1016.xlsx line(s) ${line}`,
  };
}

function shf(id: string, itemId: string, name: string, part: string): ShortfallStanding {
  return {
    id,
    itemId,
    nameAsWritten: name,
    partNumber: part,
    qtyOnHandOrShipped: "0 (Qty Shipped)",
    localStatus: SHF_STATUS,
    basisClass: "held",
    sourceRef: "Lane F §1.3; ship-1016.xlsx lines 2-4",
    settledBy: SHF_SETTLED,
    notes: SHF_NOTES,
  };
}

const SHF_001 = shf("SHF-001", "ITM-00002", "ROLLER ASSY, ENERGY ABS", "B3596AS264-1");
const SHF_002 = shf("SHF-002", "ITM-00003", "ROLLER, ALUM, ENERGY ABSORBER", "B3596AS266-1");
const SHF_003 = shf("SHF-003", "ITM-00004", "ROLLER ASSY, ALUM, STABZR", "B3596AS267-1");

function m31Req(
  line: number,
  itemId: string,
  itemName: string,
  part: string,
  shortfall: ShortfallStanding | null,
): EventRequirement {
  return {
    itemId,
    itemName,
    registerPartNumber: part,
    provenance: m31Provenance(line),
    required: null,
    consumed: null,
    found: null,
    location: null,
    scoped: false,
    shortfall,
  };
}

function dcpReq(
  itemId: string,
  itemName: string,
  part: string,
  required: number,
  consumed: number | null,
  found: number | null,
): EventRequirement {
  return {
    itemId,
    itemName,
    registerPartNumber: part,
    provenance: {
      basisClass: "held",
      verificationStatus: "provisional",
      settledBy: DCP_SETTLED,
      sourceRef: DCP_SOURCE,
    },
    required,
    consumed,
    found,
    location: "DCP-F83 kit (Pelican 1720 case)",
    scoped: true,
    shortfall: null,
  };
}

const EAF_FIXTURE: EventsFixture = {
  population: "eaf",
  mosId: "EAF-7011",
  events: [
    {
      id: "EVT-FIX-EAF-1",
      mosId: "EAF-7011",
      population: "eaf",
      endItem: "M31 MCEAGS",
      procedureRef: "M31 182-day Card 3 (NAVAIR 51-5FAA-2)",
      orderBasis:
        "Procedure order is the shipping document's line order (ship-1016 lines 1 to 8), the order the register's own source document names the items in (D2, accepted at C11).",
      composition:
        "Fixture extract in the schema's event and requirement shapes over real register items: the register's M31 cluster rows of shipping document 1016, lines 1 to 8. No M31 cluster row states any quantity and none stands in any kit or holds any location, as the register serves them.",
      requirements: [
        m31Req(1, "ITM-00001", "BOLT, ROLLER", "B3596AS263-1", null),
        m31Req(2, "ITM-00002", "ROLLER ASSY, ENERGY ABS", "B3596AS264-1", SHF_001),
        m31Req(3, "ITM-00003", "ROLLER, ALUM, ENERGY ABSORBER", "B3596AS266-1", SHF_002),
        m31Req(4, "ITM-00004", "ROLLER ASSY, ALUM, STABZR", "B3596AS267-1", SHF_003),
        m31Req(5, "ITM-00005", "CLIP, TOP ROLLER", "B3596AS269-1", null),
        m31Req(6, "ITM-00006", "RING, STABILIZER", "B3596AS271-1", null),
        m31Req(7, "ITM-00007", "LANYARD ASSY, LOCKOUT", "B3596AS273-1", null),
        m31Req(8, "ITM-00008", "LANYARD ASSY, STORAGE", "B3596AS274-1", null),
      ],
    },
    {
      id: "EVT-FIX-EAF-2",
      mosId: "EAF-7011",
      population: "eaf",
      endItem: "DCP-F83 soil testing kit",
      procedureRef: null,
      orderBasis: "Procedure order is register order over the kit's members.",
      composition:
        "Fixture extract in the schema's event and requirement shapes over real register items: six KIT-DCP-F83 members in register order, whose required quantities the register states. Staged, consumed, and found are this fixture event's own record (sessions CS-FIX-EAF-T10 and CS-FIX-EAF-T10R).",
      requirements: [
        dcpReq("ITM-00747", "Dual-Mass Hammer, 17.6-pound", "K200", 1, null, null),
        dcpReq("ITM-00748", "Handle", "K102", 2, null, null),
        dcpReq("ITM-00749", "Upper Rod", "K-103", 2, null, null),
        dcpReq("ITM-00750", "Drive Rod", "K133775", 2, 2, 1),
        dcpReq("ITM-00751", "Ball Ended Hex Key 4-inch", "4218.420", 1, 1, 1),
        dcpReq("ITM-00755", "Quick-Connect Pin with Clip", "K450", 4, 3, 3),
      ],
    },
  ],
  sessions: [
    {
      id: "CS-FIX-EAF-T10",
      eventId: "EVT-FIX-EAF-2",
      scopeRef: "kit KIT-DCP-F83",
      standing: "open",
      role: "staging",
      linesAtLoad: { "ITM-00747": 1, "ITM-00748": 1, "ITM-00750": 2, "ITM-00751": 1, "ITM-00755": 4 },
    },
    {
      id: "CS-FIX-EAF-T10R",
      eventId: "EVT-FIX-EAF-2",
      scopeRef: "kit KIT-DCP-F83",
      standing: "closed",
      role: "reconciliation",
      linesAtLoad: { "ITM-00750": 1, "ITM-00751": 1, "ITM-00755": 3 },
    },
  ],
  linkItems: [SHF_001, SHF_002, SHF_003],
  absence: null,
  linkAbsence: null,
};

const MT_FIXTURE: EventsFixture = {
  population: "motor_t",
  mosId: "MOTOR-T-3521-3531",
  events: [],
  sessions: [],
  linkItems: [],
  absence:
    "The extract serves no maintenance event for this population, and none is manufactured: no event row stands served in the Motor Transport register.",
  linkAbsence:
    "No shipped-zero shortfall stands in this population's register (0 shortfall rows served), so no item stands on the Requirement Link for Motor Transport.",
};

export const EVENTS_FIXTURES: Record<EventsPopulation, EventsFixture> = {
  eaf: EAF_FIXTURE,
  motor_t: MT_FIXTURE,
};

// ------------------------------------------------------------------
// State and standings. Standings derive per requirement from
// its own served facts; the event's standing is the counts.
// ------------------------------------------------------------------

export interface EventsState {
  fixture: EventsFixture;
  /** The staging session's lines as they stand: sessionId to
   * (itemId to counted quantity). Seeded from the fixture
   * sessions' lines at load; the count acts move them. */
  sessionLines: Record<string, Record<string, number>>;
}

export function initialEventsState(fixture: EventsFixture): EventsState {
  const sessionLines: Record<string, Record<string, number>> = {};
  for (const s of fixture.sessions) sessionLines[s.id] = { ...s.linesAtLoad };
  return { fixture, sessionLines };
}

export function eventOf(fixture: EventsFixture, eventId: string): EventRecord {
  const ev = fixture.events.find((e) => e.id === eventId);
  if (!ev) throw new Error(`unknown event ${eventId}`);
  return ev;
}

export function stagingSessionOf(fixture: EventsFixture, eventId: string): FixtureSession | null {
  return fixture.sessions.find((s) => s.eventId === eventId && s.role === "staging") ?? null;
}

export function reconciliationSessionOf(fixture: EventsFixture, eventId: string): FixtureSession | null {
  return fixture.sessions.find((s) => s.eventId === eventId && s.role === "reconciliation") ?? null;
}

/** The requirement's staged quantity, from the staging
 * session's lines: the line's counted quantity, or 0 where no
 * line stands (not staged). Null where the event carries no
 * staging session or the requirement states no required
 * quantity — the staged leg does not stand there. */
export function stagedOf(state: EventsState, event: EventRecord, req: EventRequirement): number | null {
  const session = stagingSessionOf(state.fixture, event.id);
  if (!session || req.required === null) return null;
  return state.sessionLines[session.id]?.[req.itemId] ?? 0;
}

export type RequirementStanding =
  | "blocked"
  | "staged-whole"
  | "staged-in-part"
  | "not-staged"
  | "quantities-not-stated";

export const STANDING_LABEL: Record<RequirementStanding, string> = {
  blocked: "Blocked",
  "staged-whole": "Staged whole",
  "staged-in-part": "Staged in part",
  "not-staged": "Not staged",
  "quantities-not-stated": "Quantities not stated",
};

export function requirementStanding(
  state: EventsState,
  event: EventRecord,
  req: EventRequirement,
): RequirementStanding {
  if (req.shortfall) return "blocked";
  if (req.required === null) return "quantities-not-stated";
  const staged = stagedOf(state, event, req) ?? 0;
  if (staged >= req.required) return "staged-whole";
  if (staged > 0) return "staged-in-part";
  return "not-staged";
}

/** The event's standing: counts of requirements by standing,
 * stated as counts, never as a percentage or a verdict. */
export function eventStanding(
  state: EventsState,
  event: EventRecord,
): Record<RequirementStanding, number> {
  const counts: Record<RequirementStanding, number> = {
    blocked: 0,
    "staged-whole": 0,
    "staged-in-part": 0,
    "not-staged": 0,
    "quantities-not-stated": 0,
  };
  for (const req of event.requirements) counts[requirementStanding(state, event, req)]++;
  return counts;
}

/** Procedure-order advance: the first requirement standing not
 * staged or staged in part, in bill order; null where none
 * stands unstaged. */
export function nextUnstaged(
  state: EventsState,
  event: EventRecord,
): EventRequirement | null {
  for (const req of event.requirements) {
    const standing = requirementStanding(state, event, req);
    if (standing === "staged-in-part" || standing === "not-staged") return req;
  }
  return null;
}

// ------------------------------------------------------------------
// The one write act: staging a requirement through the served
// count-session acts, in procedure order, on the event surface.
// ------------------------------------------------------------------

export interface ActResult {
  state: EventsState;
  refusal: string | null;
}

function refusal(state: EventsState, ground: string): ActResult {
  return { state, refusal: ground };
}

/** Weighted interaction 1's act: count a requirement's line on
 * the event's open staging session. The act re-states the
 * requirement and the event's standing in the same movement
 * (both derive from the session lines this act moves). A
 * requirement whose item is unscoped states its SF5 standing
 * and takes no session act. */
export function countRequirement(
  state: EventsState,
  eventId: string,
  itemId: string,
  value: number,
  actor: string,
): ActResult {
  if (actor !== MAINTAINER) {
    return refusal(state, `Staging on the event stands for the ${MAINTAINER}; ${actor} holds no staging act on it`);
  }
  const event = state.fixture.events.find((e) => e.id === eventId);
  if (!event) return refusal(state, `No event ${eventId} stands in this population`);
  const req = event.requirements.find((r) => r.itemId === itemId);
  if (!req) return refusal(state, `${itemId} is not a requirement of ${eventId}`);
  if (!req.scoped) {
    return refusal(
      state,
      `${itemId} stands in no kit and holds no location; no session scope names it and no session act stands for it (CB-SF5)`,
    );
  }
  const session = stagingSessionOf(state.fixture, eventId);
  if (!session || session.standing !== "open") {
    return refusal(state, `No open staging session stands on ${eventId}`);
  }
  if (!Number.isInteger(value) || value < 0) {
    return refusal(state, "A count is a whole number, zero or more");
  }
  const lines = { ...(state.sessionLines[session.id] ?? {}), [itemId]: value };
  return {
    state: { ...state, sessionLines: { ...state.sessionLines, [session.id]: lines } },
    refusal: null,
  };
}

// ------------------------------------------------------------------
// The reconciliation close form: consumed and found per
// requirement against required, divergences as two readings.
// ------------------------------------------------------------------

export type CloseStanding =
  | "blocked"
  | "reconciled"
  | "two-readings"
  | "consumed-short"
  | "quantities-not-stated";

export const CLOSE_LABEL: Record<CloseStanding, string> = {
  blocked: "Blocked",
  reconciled: "Reconciled",
  "two-readings": "Two readings stand",
  "consumed-short": "Consumed short of required",
  "quantities-not-stated": "Quantities not stated",
};

export interface CloseRow {
  itemId: string;
  required: number | null;
  consumed: number | null;
  found: number | null;
  standing: CloseStanding;
}

export function closeRow(req: EventRequirement): CloseRow {
  let standing: CloseStanding;
  if (req.shortfall) standing = "blocked";
  else if (req.consumed === null || req.found === null) standing = "quantities-not-stated";
  else if (req.consumed !== req.found) standing = "two-readings";
  else if (req.required !== null && req.consumed < req.required) standing = "consumed-short";
  else standing = "reconciled";
  return { itemId: req.itemId, required: req.required, consumed: req.consumed, found: req.found, standing };
}

export function closeForm(event: EventRecord): CloseRow[] {
  return event.requirements.map(closeRow);
}

/** The close posts the event's standing as counts of
 * requirements by standing. */
export function closeCounts(event: EventRecord): Record<CloseStanding, number> {
  const counts: Record<CloseStanding, number> = {
    blocked: 0,
    reconciled: 0,
    "two-readings": 0,
    "consumed-short": 0,
    "quantities-not-stated": 0,
  };
  for (const row of closeForm(event)) counts[row.standing]++;
  return counts;
}

// ------------------------------------------------------------------
// The Requirement Link, in both directions, and the item
// standing a requirement opens in place.
// ------------------------------------------------------------------

export interface ItemStanding {
  itemId: string;
  itemName: string;
  registerPartNumber: string | null;
  provenance: ItemProvenance;
  location: string | null;
  scoped: boolean;
  shortfall: ShortfallStanding | null;
  /** The events whose bills name this item. */
  events: readonly EventRecord[];
}

export function itemStanding(fixture: EventsFixture, itemId: string): ItemStanding | null {
  for (const event of fixture.events) {
    const req = event.requirements.find((r) => r.itemId === itemId);
    if (req) {
      return {
        itemId,
        itemName: req.itemName,
        registerPartNumber: req.registerPartNumber,
        provenance: req.provenance,
        location: req.location,
        scoped: req.scoped,
        shortfall: req.shortfall,
        events: fixture.events.filter((e) => e.requirements.some((r) => r.itemId === itemId)),
      };
    }
  }
  const link = fixture.linkItems.find((s) => s.itemId === itemId);
  if (link) {
    return {
      itemId,
      itemName: link.nameAsWritten,
      registerPartNumber: link.partNumber,
      provenance: {
        basisClass: link.basisClass,
        verificationStatus: "provisional",
        settledBy: link.settledBy,
        sourceRef: link.sourceRef,
      },
      location: null,
      scoped: false,
      shortfall: link,
      events: fixture.events.filter((e) => e.requirements.some((r) => r.itemId === itemId)),
    };
  }
  return null;
}

/** From a named item, the events it blocks: the events whose
 * bills name it, standing with the item's shortfall where one
 * stands. */
export function eventsNaming(fixture: EventsFixture, itemId: string): EventRecord[] {
  return fixture.events.filter((e) => e.requirements.some((r) => r.itemId === itemId));
}

// ------------------------------------------------------------------
// Persistence: the sanctioned write path only.
// ------------------------------------------------------------------

export function eventsWriteDescriptor(): RecordWrite {
  return {
    act: "maintenance event staging record",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export interface EventsSnapshotState {
  population: EventsPopulation;
  sessionLines: Record<string, Record<string, number>>;
}

export function eventsSnapshotOf(state: EventsState): EventsSnapshotState {
  return { population: state.fixture.population, sessionLines: state.sessionLines };
}

/** Restore a state from a persisted snapshot over the
 * population's fixture, so standings persist across the
 * save/read-back with no silent reset — the load-on-mount
 * leg of the port form reads this record on a fresh load. */
export function eventsStateFromSnapshot(fixture: EventsFixture, snap: EventsSnapshotState): EventsState {
  return {
    fixture,
    sessionLines: snap.sessionLines ?? {},
  };
}

/**
 * The events surface's only write: the staging sessions'
 * lines (the count acts' record) saved as a snapshot through
 * the persistence contract's sanctioned path, in the
 * population's MOS namespace. A snapshot from another
 * namespace is refused by the contract, as the trace harness
 * proves at adapter level.
 */
export async function persistEvents(
  adapter: StorageAdapter,
  state: EventsState,
): Promise<StorageSaveResult> {
  const verdict = checkRecordWrite(eventsWriteDescriptor());
  if (!verdict.ok) {
    return {
      ok: false,
      baseHash: `events-population:${state.fixture.population}`,
      message: verdict.violations.join("; "),
    };
  }
  return saveThroughAdapter<EventsSnapshotState>(
    adapter,
    {
      mosId: state.fixture.mosId,
      baseHash: `events-population:${state.fixture.population}`,
      updatedAt: new Date().toISOString(),
      state: eventsSnapshotOf(state),
    },
    `events-${state.fixture.population}`,
  );
}
