/**
 * T22 Guardrails (round 14, lane L14.2): the guarded entry —
 * one consequential entry programmed end to end on GC4's
 * layer, first build at lightweight weight, in the theme
 * record's form (six priced checks).
 *
 * The discipline, from the theme record:
 *
 * - Selection from a library replaces free typing of
 *   identity. The library is the register itself: a line is
 *   selected, never free-typed, and carries its served
 *   standings (required, on-hand, usage) with it.
 * - Fields enter in the library's fixed order: line, entry
 *   kind, quantity, the override reason where a soft
 *   crossing stands, then review. A field is unlocked by
 *   the field before it; return from review is to the field
 *   the review names.
 * - The derived value is the surface's fact: the projected
 *   on-hand after the entry, the remaining against the
 *   requirement, and the on-hand-derived shortage recompute
 *   from the fields at every entry act and stand on the
 *   face. No act accepts the derived value as an input.
 * - Response is proportional. A soft crossing (a quantity
 *   over the line's band) stands but is blocked from review
 *   until a named override reason stands; the reason lands
 *   in the quality log with author and entry in the same
 *   act. A hard crossing (a negative quantity; a quantity
 *   over the stated ceiling; a duplicate of an open line)
 *   cannot stand at any act: the refusal names its
 *   arithmetic and lands in the quality log in the same act.
 * - Commit happens only from review: all fields and derived
 *   values stand together there, and the commit act exists
 *   only there.
 * - The quality log is its own stream: overrides and hard
 *   refusals stand in it, readable without the operational
 *   record, and persist as their own snapshot through the
 *   sanctioned path.
 *
 * Band honesty, in full: a soft band is computed from the
 * line's served usage and on-hand (band high = usage +
 * on-hand, the total the register has recorded moving or
 * holding for the line); the stated ceiling is the total
 * quantity accounted for the line in served records
 * (required + usage + on-hand). A limit needing a fact the
 * register does not serve is not invented: an entry whose
 * band inputs do not serve stands as unbanded with the
 * missing inputs named, never as in band, and no ceiling
 * stands for it. On the registers as served, no EAF line
 * serves both on-hand and usage, and no Motor Transport
 * line serves either, so the priced banded leg stands in
 * this lane's fixture composition (a fixture standing over
 * a real register row, declared on the fixture's face and
 * on the lane record), and every register-served line in
 * both populations stands unbanded with its missing inputs
 * named.
 *
 * Bounds standing on the surface's face, in the contract
 * backlog's terms:
 *
 * - CB-SF2: both populations serve zero requisitions, so
 *   the requisition entry kind stands gated where it
 *   stands: no requisition kind is offered on this surface,
 *   and no decision act stands offered anywhere on it. The
 *   priced ground is the consequential quantities the
 *   served layer carries: issue and count quantities, and
 *   receipt quantities as served.
 *
 * Writes: the operational record and the quality log land
 * only through the persistence contract's sanctioned path
 * (checkRecordWrite, then saveThroughAdapter), as separate
 * snapshots in the population's own MOS namespace. No
 * record write touches a browser-local side store beside
 * the records pack.
 *
 * The data leg is a fixture composition over real register
 * rows: identifiers, names, part numbers, provenance,
 * locations, required quantities, and every register-served
 * on-hand and usage standing are taken from the register of
 * record and asserted by the trace harness
 * (tools/test-guardrails-t22.mjs). The banded line's
 * on-hand and usage standings, and the open entries the
 * duplicate leg prices against, are the fixture
 * composition's own record, declared where they stand.
 */
import {
  checkRecordWrite,
  saveThroughAdapter,
  type RecordWrite,
} from "../contracts/persistence";
import type { StorageAdapter, StorageSaveResult } from "../../adapters/types";

export type GuardrailsPopulation = "eaf" | "motor_t";

/** The personas who make consequential entries: the
 * Custodian's and Material Control's entry loop (theme
 * record, commitment 5). */
export const ENTRY_AUTHORS = ["Custodian", "Material Control"] as const;
export type EntryAuthor = (typeof ENTRY_AUTHORS)[number];

export const SF2_BOUND =
  "The requisition entry kind stands gated (CB-SF2): both populations serve zero requisitions, so no requisition kind stands offered on this surface and no decision act stands offered anywhere on it; the kinds offered are issue, count, and receipt quantities, the consequential quantities the served layer carries.";

export const BAND_RULE =
  "Band rule: the soft band's high is the line's served usage plus its served on-hand; the stated ceiling is the line's required plus usage plus on-hand, the total quantity accounted for the line in served records. A line whose band inputs do not serve stands unbanded, with the missing inputs named.";

export type EntryKind = "issue" | "count" | "receipt";
export const ENTRY_KINDS: readonly EntryKind[] = ["issue", "count", "receipt"];
export const KIND_LABEL: Record<EntryKind, string> = {
  issue: "Issue",
  count: "Count",
  receipt: "Receipt",
};

/** The library's fixed field order, stated on the face. */
export const FIELD_ORDER = [
  "line",
  "kind",
  "quantity",
  "override reason (where a soft crossing stands)",
  "review",
] as const;

export interface ItemProvenance {
  basisClass: string;
  verificationStatus: string;
  settledBy: string;
  sourceRef: string;
}

/** A served standing: a value and where it stands from —
 * the register as served, or this lane's fixture
 * composition where the register serves none. */
export interface ServedStanding {
  value: number;
  source: "register" | "fixture composition";
}

export interface LibraryLine {
  itemId: string;
  itemName: string;
  registerPartNumber: string | null;
  provenance: ItemProvenance;
  /** The register's stated required quantity; null where
   * the register states none — not stated, never filled. */
  required: number | null;
  /** Served on-hand (items.qty_on_hand); null where no
   * standing serves it. */
  onHand: ServedStanding | null;
  /** Served usage (items.qty_shipped, the quantity the
   * register records as moved for the line); null where no
   * standing serves it. */
  usage: ServedStanding | null;
  location: string | null;
}

export interface CommittedEntry {
  lineId: string;
  kind: EntryKind;
  quantity: number;
  author: string;
  /** Every committed entry stands open on this surface: no
   * close act stands offered, so a second entry of the same
   * kind on the same line is a duplicate of an open line. */
  standing: "open";
  bandStanding: BandStandingKind;
}

export interface GuardrailsFixture {
  population: GuardrailsPopulation;
  mosId: string;
  lines: readonly LibraryLine[];
  /** Open entries standing at load, the fixture
   * composition's own record, declared on its face. */
  openAtLoad: readonly CommittedEntry[];
  /** The fixture composition, stated on the fixture's face. */
  composition: string;
}

// ------------------------------------------------------------------
// Fixture composition over real register rows.
// ------------------------------------------------------------------

const DCP_SETTLED =
  "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)";
const M31_SETTLED =
  "51-5FAA-1/-2/-3 IPB and the activity's IMRL extract / AESR 4790/27A records (§1B)";
const GM2_SETTLED = "Work-centre Tool Control Manual and container inventories (§1B)";

const EAF_FIXTURE: GuardrailsFixture = {
  population: "eaf",
  mosId: "EAF-7011",
  composition:
    "Fixture composition over real register rows: identity, name, part number, provenance, location, and required quantity are the register's as served for every line. No register line serves both on-hand and usage, so the banded line's on-hand (5) and usage (3) standings are this composition's own record over ITM-00750, declared here; the open entry at load is this composition's own record. Every other line carries its register standings whole, and stands unbanded where the register serves no band input.",
  lines: [
    {
      itemId: "ITM-00750",
      itemName: "Drive Rod",
      registerPartNumber: "K133775",
      provenance: {
        basisClass: "held",
        verificationStatus: "provisional",
        settledBy: DCP_SETTLED,
        sourceRef: "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
      },
      required: 2,
      onHand: { value: 5, source: "fixture composition" },
      usage: { value: 3, source: "fixture composition" },
      location: "DCP-F83 kit (Pelican 1720 case)",
    },
    {
      itemId: "ITM-01256",
      itemName: "6” Phillips Screwdriver",
      registerPartNumber: "SDDP31IRAR",
      provenance: {
        basisClass: "held",
        verificationStatus: "provisional",
        settledBy: GM2_SETTLED,
        sourceRef: "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
      },
      required: 1,
      onHand: { value: 0, source: "register" },
      usage: null,
      location: "Tool room — GM-2 kit (General Maintenance Toolkit, 'Full Integrity'), drawer 1, slot B",
    },
    {
      itemId: "ITM-00001",
      itemName: "BOLT, ROLLER",
      registerPartNumber: "B3596AS263-1",
      provenance: {
        basisClass: "held",
        verificationStatus: "provisional",
        settledBy: M31_SETTLED,
        sourceRef: "Lane F §1.1/§1.5; ship-1016.xlsx line(s) 1",
      },
      required: null,
      onHand: null,
      usage: { value: 1, source: "register" },
      location: null,
    },
  ],
  openAtLoad: [
    {
      lineId: "ITM-00001",
      kind: "receipt",
      quantity: 1,
      author: "Material Control",
      standing: "open",
      bandStanding: "unbanded",
    },
  ],
};

const MT_FIXTURE: GuardrailsFixture = {
  population: "motor_t",
  mosId: "MOTOR-T-3521-3531",
  composition:
    "Fixture composition over real register rows: identity, name, part number, provenance, and required quantity are the register's as served for every line. The Motor Transport register serves no on-hand and no usage standing for any line, so every line stands unbanded with both missing inputs named; no banded line is manufactured for this population. The open entry at load is this composition's own record.",
  lines: [
    {
      itemId: "MT-00003",
      itemName: "SCREW,CAP,HEXAGON HEAD",
      registerPartNumber: "B1821BH075C475N",
      provenance: {
        basisClass: "documented",
        verificationStatus: "provisional",
        settledBy: "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
        sourceRef: "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
      },
      required: 6,
      onHand: null,
      usage: null,
      location: null,
    },
    {
      itemId: "MT-00004",
      itemName: "WASHER,FLAT",
      registerPartNumber: "2436168",
      provenance: {
        basisClass: "documented",
        verificationStatus: "provisional",
        settledBy: "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)",
        sourceRef: "TM 9-2320-280-24P (public PDF via oshkoshequipment.com), Fig. 144",
      },
      required: 16,
      onHand: null,
      usage: null,
      location: null,
    },
  ],
  openAtLoad: [
    {
      lineId: "MT-00004",
      kind: "issue",
      quantity: 2,
      author: "Custodian",
      standing: "open",
      bandStanding: "unbanded",
    },
  ],
};

export const GUARDRAILS_FIXTURES: Record<GuardrailsPopulation, GuardrailsFixture> = {
  eaf: EAF_FIXTURE,
  motor_t: MT_FIXTURE,
};

// ------------------------------------------------------------------
// Bands and the derived value. Both compute from served
// standings only; a missing input stands named, never filled.
// ------------------------------------------------------------------

export type BandStandingKind = "in-band" | "soft-crossing" | "unbanded";

export interface Band {
  standing: "banded" | "unbanded";
  /** usage + on-hand, where both serve; null where unbanded. */
  high: number | null;
  /** required + usage + on-hand, where all three serve;
   * null where no ceiling stands. */
  ceiling: number | null;
  /** The band inputs that do not serve, named. */
  missing: readonly string[];
}

const ON_HAND_INPUT = "served on-hand (items.qty_on_hand)";
const USAGE_INPUT = "served usage (items.qty_shipped)";
const REQUIRED_INPUT = "served required quantity (items.qty_required)";

export function bandOf(line: LibraryLine): Band {
  const missing: string[] = [];
  if (line.onHand === null) missing.push(ON_HAND_INPUT);
  if (line.usage === null) missing.push(USAGE_INPUT);
  if (missing.length > 0) return { standing: "unbanded", high: null, ceiling: null, missing };
  const high = (line.usage as ServedStanding).value + (line.onHand as ServedStanding).value;
  if (line.required === null) {
    return { standing: "banded", high, ceiling: null, missing: [REQUIRED_INPUT] };
  }
  return { standing: "banded", high, ceiling: line.required + high, missing: [] };
}

/** The band standing of one quantity against a line: a hard
 * crossing is priced by enterQuantity's arithmetic, never
 * rendered here; this standing is in band, soft crossing, or
 * unbanded. */
export function bandStandingOf(line: LibraryLine, quantity: number): BandStandingKind {
  const band = bandOf(line);
  if (band.standing === "unbanded" || band.high === null) return "unbanded";
  return quantity > band.high ? "soft-crossing" : "in-band";
}

export interface DerivedValue {
  /** The projected on-hand after the entry; null where the
   * served facts do not compute it — not stated. */
  projectedOnHand: number | null;
  /** required − projected on-hand; null where either side
   * does not stand. */
  remaining: number | null;
  /** The on-hand-derived shortage: the remaining, floored
   * at zero; null where the remaining does not stand. */
  shortage: number | null;
}

/** The derived value, recomputed from the fields at every
 * act. A count entry's projected on-hand is the counted
 * quantity itself; an issue draws the served on-hand down;
 * a receipt adds to it. */
export function derivedOf(line: LibraryLine, kind: EntryKind, quantity: number): DerivedValue {
  let projected: number | null;
  if (kind === "count") projected = quantity;
  else if (line.onHand === null) projected = null;
  else projected = kind === "issue" ? line.onHand.value - quantity : line.onHand.value + quantity;
  const remaining = projected === null || line.required === null ? null : line.required - projected;
  return {
    projectedOnHand: projected,
    remaining,
    shortage: remaining === null ? null : Math.max(0, remaining),
  };
}

// ------------------------------------------------------------------
// State: one draft entry in the library's fixed order, the
// operational record, and the quality log as its own stream.
// ------------------------------------------------------------------

export type DraftStage = "kind" | "quantity" | "override" | "review";

export interface EntryDraft {
  lineId: string;
  kind: EntryKind | null;
  quantity: number | null;
  overrideReason: string | null;
  stage: DraftStage;
}

export interface QualityLogEntry {
  seq: number;
  kind: "override" | "hard-refusal";
  author: string;
  lineId: string;
  entryKind: EntryKind;
  quantity: number;
  /** The named override reason, or the refusal's arithmetic. */
  detail: string;
}

export interface GuardrailsState {
  fixture: GuardrailsFixture;
  draft: EntryDraft | null;
  /** The operational record: committed entries standing open. */
  entries: CommittedEntry[];
  /** The quality log: its own stream, separate from the
   * operational record. */
  qualityLog: QualityLogEntry[];
}

export function initialGuardrailsState(fixture: GuardrailsFixture): GuardrailsState {
  return {
    fixture,
    draft: null,
    entries: fixture.openAtLoad.map((e) => ({ ...e })),
    qualityLog: [],
  };
}

export function lineOf(fixture: GuardrailsFixture, lineId: string): LibraryLine {
  const line = fixture.lines.find((l) => l.itemId === lineId);
  if (!line) throw new Error(`unknown library line ${lineId}`);
  return line;
}

export interface ActResult {
  state: GuardrailsState;
  refusal: string | null;
}

function refused(state: GuardrailsState, ground: string): ActResult {
  return { state, refusal: ground };
}

function isAuthor(author: string): author is EntryAuthor {
  return (ENTRY_AUTHORS as readonly string[]).includes(author);
}

/** A hard refusal: the entry cannot stand, the refusal names
 * its arithmetic, and the refusal lands in the quality log
 * in the same act. The draft's quantity does not stand. */
function hardRefusal(
  state: GuardrailsState,
  draft: EntryDraft,
  quantity: number,
  author: string,
  arithmetic: string,
): ActResult {
  const entry: QualityLogEntry = {
    seq: state.qualityLog.length + 1,
    kind: "hard-refusal",
    author,
    lineId: draft.lineId,
    entryKind: draft.kind as EntryKind,
    quantity,
    detail: arithmetic,
  };
  return {
    state: { ...state, qualityLog: [...state.qualityLog, entry] },
    refusal: arithmetic,
  };
}

// ------------------------------------------------------------------
// The entry acts, in the library's fixed order.
// ------------------------------------------------------------------

/** Field 1: select the register line from the governed
 * library. Identity is never free-typed: an id the library
 * does not carry takes no draft. */
export function selectLine(state: GuardrailsState, lineId: string, author: string): ActResult {
  if (!isAuthor(author)) {
    return refused(state, `${author} holds no consequential-entry act on this surface`);
  }
  if (!state.fixture.lines.some((l) => l.itemId === lineId)) {
    return refused(state, `${lineId} stands in no library line; identity is selected from the register, never free-typed`);
  }
  if (state.draft) {
    return refused(state, "An entry already stands in programme; finish or abandon it before selecting another line");
  }
  return {
    state: { ...state, draft: { lineId, kind: null, quantity: null, overrideReason: null, stage: "kind" } },
    refusal: null,
  };
}

export function abandonDraft(state: GuardrailsState): ActResult {
  return { state: { ...state, draft: null }, refusal: null };
}

/** Field 2: the entry kind, unlocked by the line before it. */
export function enterKind(state: GuardrailsState, kind: EntryKind): ActResult {
  const draft = state.draft;
  if (!draft) return refused(state, "No line stands selected; the kind field is locked until a line is selected");
  if (draft.stage !== "kind" && draft.stage !== "quantity") {
    return refused(state, "The kind field stands entered; return from review to change it");
  }
  return { state: { ...state, draft: { ...draft, kind, stage: "quantity" } }, refusal: null };
}

/** Field 3: the quantity. The hard tier prices here, on its
 * arithmetic: a negative quantity, a quantity over the
 * stated ceiling, or a duplicate of an open line cannot
 * stand at any act. A quantity that stands carries its band
 * standing with it: a soft crossing moves the draft to the
 * override field; any other standing moves it toward
 * review. The derived value recomputes from the fields this
 * act moves (derivedOf reads the standing quantity). */
export function enterQuantity(state: GuardrailsState, quantity: number, author: string): ActResult {
  const draft = state.draft;
  if (!draft || draft.kind === null) {
    return refused(state, "The quantity field is locked until the line and the kind stand entered, in the library's order");
  }
  if (draft.stage !== "quantity") {
    return refused(state, "The quantity field stands entered; return from review to change it");
  }
  if (!isAuthor(author)) {
    return refused(state, `${author} holds no consequential-entry act on this surface`);
  }
  const line = lineOf(state.fixture, draft.lineId);
  if (!Number.isInteger(quantity) || quantity < 0) {
    return hardRefusal(
      state, draft, quantity, author,
      `Hard refusal: quantity ${quantity} is negative or not whole; a consequential quantity is a whole number, zero or more, and this entry cannot stand`,
    );
  }
  const band = bandOf(line);
  if (band.ceiling !== null && quantity > band.ceiling) {
    return hardRefusal(
      state, draft, quantity, author,
      `Hard refusal: quantity ${quantity} is over the stated ceiling ${band.ceiling} for ${line.itemId} (required ${line.required} + usage ${(line.usage as ServedStanding).value} + on-hand ${(line.onHand as ServedStanding).value}); this entry cannot stand`,
    );
  }
  const duplicate = state.entries.find((e) => e.lineId === draft.lineId && e.kind === draft.kind);
  if (duplicate) {
    return hardRefusal(
      state, draft, quantity, author,
      `Hard refusal: the open ${KIND_LABEL[draft.kind]} entry of ${duplicate.quantity} by ${duplicate.author} already stands open on ${draft.lineId}; a duplicate of an open line cannot stand`,
    );
  }
  const standing = bandStandingOf(line, quantity);
  return {
    state: {
      ...state,
      draft: { ...draft, quantity, stage: standing === "soft-crossing" ? "override" : "quantity" },
    },
    refusal: null,
  };
}

/** Field 4: the named override reason, standing only where
 * a soft crossing stands. Naming it lands the override in
 * the quality log with author and entry in the same act. */
export function nameOverride(state: GuardrailsState, reason: string, author: string): ActResult {
  const draft = state.draft;
  if (!draft || draft.stage !== "override" || draft.quantity === null || draft.kind === null) {
    return refused(state, "No soft crossing stands on the entry; the override field stands only where a band is crossed");
  }
  if (!isAuthor(author)) {
    return refused(state, `${author} holds no consequential-entry act on this surface`);
  }
  const trimmed = reason.trim();
  if (!trimmed) {
    return refused(state, "A soft crossing is blocked from review until a named override reason stands");
  }
  const line = lineOf(state.fixture, draft.lineId);
  const band = bandOf(line);
  const entry: QualityLogEntry = {
    seq: state.qualityLog.length + 1,
    kind: "override",
    author,
    lineId: draft.lineId,
    entryKind: draft.kind,
    quantity: draft.quantity,
    detail: `${trimmed} (band high ${band.high} for ${draft.lineId}: usage ${(line.usage as ServedStanding).value} + on-hand ${(line.onHand as ServedStanding).value})`,
  };
  return {
    state: {
      ...state,
      draft: { ...draft, overrideReason: trimmed },
      qualityLog: [...state.qualityLog, entry],
    },
    refusal: null,
  };
}

/** The review state: all fields and derived values standing
 * together. A soft crossing is blocked from review until
 * its override reason stands. */
export function enterReview(state: GuardrailsState): ActResult {
  const draft = state.draft;
  if (!draft || draft.quantity === null || draft.kind === null) {
    return refused(state, "Review stands only where the line, the kind, and the quantity stand entered, in the library's order");
  }
  if (draft.stage === "override" && draft.overrideReason === null) {
    return refused(state, "A soft crossing is blocked from review until a named override reason stands in the quality log");
  }
  return { state: { ...state, draft: { ...draft, stage: "review" } }, refusal: null };
}

/** Return from review is to the field the review names. */
export function returnFromReview(state: GuardrailsState, field: "kind" | "quantity"): ActResult {
  const draft = state.draft;
  if (!draft || draft.stage !== "review") {
    return refused(state, "Return stands only from the review state");
  }
  return { state: { ...state, draft: { ...draft, stage: field } }, refusal: null };
}

/** The commit act, existing only in the review state: the
 * entry lands in the operational record standing open, with
 * its band standing. From any other standing the commit act
 * does not exist. */
export function commitFromReview(state: GuardrailsState, author: string): ActResult {
  const draft = state.draft;
  if (!draft || draft.stage !== "review" || draft.quantity === null || draft.kind === null) {
    return refused(state, "No commit act exists outside the review state");
  }
  if (!isAuthor(author)) {
    return refused(state, `${author} holds no consequential-entry act on this surface`);
  }
  const line = lineOf(state.fixture, draft.lineId);
  const entry: CommittedEntry = {
    lineId: draft.lineId,
    kind: draft.kind,
    quantity: draft.quantity,
    author,
    standing: "open",
    bandStanding: bandStandingOf(line, draft.quantity),
  };
  return { state: { ...state, draft: null, entries: [...state.entries, entry] }, refusal: null };
}

/** The quality log read back as its own stream, separate
 * from the operational record. */
export function qualityLogOf(state: GuardrailsState): readonly QualityLogEntry[] {
  return state.qualityLog;
}

export function operationalRecordOf(state: GuardrailsState): readonly CommittedEntry[] {
  return state.entries;
}

// ------------------------------------------------------------------
// Persistence: the sanctioned write path only, the two
// streams as separate snapshots in the population's own
// MOS namespace.
// ------------------------------------------------------------------

export function guardrailsWriteDescriptor(): RecordWrite {
  return {
    act: "guarded entry operational record",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export function qualityLogWriteDescriptor(): RecordWrite {
  return {
    act: "guardrails quality log",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export interface GuardrailsSnapshotState {
  population: GuardrailsPopulation;
  entries: CommittedEntry[];
}

export interface QualityLogSnapshotState {
  population: GuardrailsPopulation;
  qualityLog: QualityLogEntry[];
}

/** Restore a state from the persisted snapshots over the
 * population's fixture, so standings persist across the
 * save/read-back with no silent reset — the load-on-mount
 * leg of the port form reads these records on a fresh
 * load. The two streams restore from their own snapshots,
 * as they persist: a stream with no snapshot standing
 * opens in its fixture form. The entry in programme (the
 * draft) stands outside both snapshots, as the persist
 * form carries it, and opens standing nowhere. */
export function guardrailsStateFromSnapshots(
  fixture: GuardrailsFixture,
  ops: GuardrailsSnapshotState | null,
  log: QualityLogSnapshotState | null,
): GuardrailsState {
  return {
    fixture,
    draft: null,
    entries: ops?.entries ?? fixture.openAtLoad.map((e) => ({ ...e })),
    qualityLog: log?.qualityLog ?? [],
  };
}

async function persist<T>(
  adapter: StorageAdapter,
  mosId: string,
  population: GuardrailsPopulation,
  descriptor: RecordWrite,
  snapshotState: T,
  snapshotName: string,
): Promise<StorageSaveResult> {
  const verdict = checkRecordWrite(descriptor);
  if (!verdict.ok) {
    return {
      ok: false,
      baseHash: `guardrails-population:${population}`,
      message: verdict.violations.join("; "),
    };
  }
  return saveThroughAdapter<T>(
    adapter,
    {
      mosId,
      baseHash: `guardrails-population:${population}`,
      updatedAt: new Date().toISOString(),
      state: snapshotState,
    },
    snapshotName,
  );
}

/** The operational record's only write: the committed
 * entries saved as a snapshot through the persistence
 * contract's sanctioned path. The snapshot carries no
 * quality log: the streams are separate. */
export async function persistGuardrails(
  adapter: StorageAdapter,
  state: GuardrailsState,
): Promise<StorageSaveResult> {
  return persist<GuardrailsSnapshotState>(
    adapter,
    state.fixture.mosId,
    state.fixture.population,
    guardrailsWriteDescriptor(),
    { population: state.fixture.population, entries: state.entries },
    `guardrails-${state.fixture.population}`,
  );
}

/** The quality log's only write: its own snapshot through
 * the same sanctioned path, readable without the
 * operational record. */
export async function persistQualityLog(
  adapter: StorageAdapter,
  state: GuardrailsState,
): Promise<StorageSaveResult> {
  return persist<QualityLogSnapshotState>(
    adapter,
    state.fixture.mosId,
    state.fixture.population,
    qualityLogWriteDescriptor(),
    { population: state.fixture.population, qualityLog: state.qualityLog },
    `guardrails-quality-${state.fixture.population}`,
  );
}
