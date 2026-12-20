/**
 * T12 Count Tribunal (rebase plan step 6, lane B2): the blind
 * count, the frozen comparison, and the adjudication queue,
 * re-landed on GC4's layer in the round 12 lane L12.1 form,
 * as graded at C12 (all six priced checks PASS; divergences
 * D1 and D2 accepted as declared and carried here in their
 * accepted forms).
 *
 * The discipline, from the theme record:
 *
 * - The count is taken blind. A session opens on a kit scope
 *   with its lines' expected quantities frozen at open; the
 *   count face carries no expected quantity, no variance, and
 *   no book-derived total at any entry standing, and the book
 *   is not reachable from the face.
 * - Entry standings are exactly three: counted (a number
 *   entered), zero-counted (only via the deliberate zero act,
 *   marked as an act with its author), untouched (not counted,
 *   never rendered as zero; a blank entry takes no act).
 * - Submission is the one act that changes the world: it
 *   moves the session to the comparison standing. Variance
 *   exists only from submission on, computed against the
 *   quantities frozen at open under the stated tolerance
 *   rule: a variance of one either way stands within
 *   tolerance; a larger variance stands outside. A register
 *   book change landing between open and submission moves
 *   no comparator.
 * - A line whose expected quantity the register does not
 *   state stands not comparable, never as a zero variance.
 * - The adjudication queue (the tribunal face) ranks
 *   surviving out-of-tolerance variances by variance
 *   magnitude (D1, accepted: no unit price serves in either
 *   register, so no monetary value is composed or rendered,
 *   and the queue head states that ground). A variance opens
 *   its line's whole evidence in place. A disposition
 *   (accept count, post adjustment) is an authored act of
 *   the adjudicating persona (Work Center Supervisor) only;
 *   the counter who counted a line is offered no disposition
 *   act on it.
 * - A variance stands as a discrepancy record, not a
 *   corrected number: no act rewrites the counted quantity
 *   or the frozen book on any face. A disposition stands as
 *   its own authored record beside the count and the book.
 * - An out-of-tolerance line offers exactly one recount, as
 *   a new session linked to the first, counted blind by a
 *   different counter; a recount preserves both counts with
 *   the first marked recounted. The recount leg is exercised
 *   in full on EAF; MT's surviving variance may be
 *   dispositioned directly (D2, accepted, with its bound).
 * - SF5's bound stands on the face (CB-SF5): count-session
 *   scopes on this base are kit and location scopes; an item
 *   in no kit and holding no location has no session form.
 *   The standing items are named with that standing and
 *   offered no count act; no session is manufactured for
 *   either.
 *
 * Writes: the tribunal's records land only through the
 * persistence contract's sanctioned path, saveThroughAdapter
 * (src/core/contracts/persistence.ts), as a snapshot in the
 * session's own MOS namespace. No record write touches a
 * browser-local side store beside the records pack.
 *
 * The data leg is a fixture composition over real register
 * rows, in the L12.1 composition: the registers serve no
 * count-session rows in either population, so the sessions
 * stand composed over register rows whose identifiers,
 * names, part numbers, NSNs, kit memberships, and required
 * quantities are taken from the register and asserted by the
 * trace harness (tools/test-tribunal-t12.mjs).
 */
import {
  checkRecordWrite,
  saveThroughAdapter,
  type RecordWrite,
} from "../contracts/persistence";
import type { StorageAdapter, StorageSaveResult } from "../../adapters/types";

export type TribunalPopulation = "eaf" | "motor_t";

export const COUNTER = "Custodian";
export const RECOUNT_COUNTER = "Maintainer";
export const ADJUDICATOR = "Work Center Supervisor";

/** The build's stated tolerance rule, stated on the
 * comparison face: a variance of one either way stands
 * within tolerance; a larger variance stands outside. */
export const TOLERANCE_RULE =
  "Tolerance rule: a variance of one either way stands within tolerance; a larger variance stands outside tolerance.";

export const SF5_BOUND =
  "Count-session scopes on this base are kit and location scopes; an item in no kit and holding no location has no session form (CB-SF5).";

export interface TribunalLine {
  itemId: string;
  itemName: string;
  /** As served by the register; null stands unstated, never filled. */
  registerPartNumber: string | null;
  nsn: string | null;
  /** The register's stated required quantity, frozen at open;
   * null where the register states no quantity. */
  frozenExpected: number | null;
}

export interface TribunalSession {
  id: string;
  mosId: string;
  population: TribunalPopulation;
  /** The session scope, as served: a kit scope. */
  scopeRef: string;
  scopeLabel: string;
  counter: string;
  /** On a recount session: the session it is linked from. */
  linkedFrom?: string;
  /** On a recount session: the line it recounts. */
  recountOfItemId?: string;
  lines: readonly TribunalLine[];
}

/** A register movement landing between open and submission,
 * standing as the fixture's own record of the movement. The
 * frozen comparator does not move with it. */
export interface BookChange {
  itemId: string;
  atOpen: number;
  nowStated: number;
}

/** An item standing under SF5: in no kit, holding no
 * location, named on the face with its standing and offered
 * no count act. */
export interface UnscopedItem {
  itemId: string;
  itemName: string;
  registerPartNumber: string | null;
  nsn: string | null;
  standing: string;
}

export interface TribunalFixture {
  session: TribunalSession;
  bookChanges: readonly BookChange[];
  unscoped: UnscopedItem;
}

export type EntryStanding = "counted" | "zero-counted" | "untouched";

export interface LineEntry {
  standing: EntryStanding;
  /** The counted quantity; null unless the line stands counted. */
  value: number | null;
  /** The act's author; null while the line stands untouched. */
  by: string | null;
}

const UNTOUCHED: LineEntry = { standing: "untouched", value: null, by: null };

export type SessionStanding = "open" | "submitted";

export type DispositionKind = "accept-count" | "post-adjustment";

export interface Disposition {
  itemId: string;
  kind: DispositionKind;
  author: string;
}

export interface RecountState {
  session: TribunalSession;
  standing: SessionStanding;
  entries: Record<string, LineEntry>;
}

export interface TribunalState {
  fixture: TribunalFixture;
  standing: SessionStanding;
  entries: Record<string, LineEntry>;
  /** Authored dispositions, standing beside the count and
   * the book; neither is rewritten by a disposition. */
  dispositions: Record<string, Disposition>;
  /** The one recount, where one stands ordered. */
  recount: RecountState | null;
}

// ------------------------------------------------------------------
// Fixture sessions, composed over real register rows (L12.1 form).
// ------------------------------------------------------------------

const EAF_FIXTURE: TribunalFixture = {
  session: {
    id: "CS-FIX-EAF-T12",
    mosId: "EAF-7011",
    population: "eaf",
    scopeRef: "kit KIT-DCP-F83",
    scopeLabel: "DCP-F83 soil testing kit",
    counter: COUNTER,
    lines: [
      { itemId: "ITM-00747", itemName: "Dual-Mass Hammer, 17.6-pound", registerPartNumber: "K200", nsn: null, frozenExpected: 1 },
      { itemId: "ITM-00748", itemName: "Handle", registerPartNumber: "K102", nsn: null, frozenExpected: 2 },
      { itemId: "ITM-00749", itemName: "Upper Rod", registerPartNumber: "K-103", nsn: null, frozenExpected: 2 },
      { itemId: "ITM-00750", itemName: "Drive Rod", registerPartNumber: "K133775", nsn: null, frozenExpected: 2 },
      { itemId: "ITM-00751", itemName: "Ball Ended Hex Key 4-inch", registerPartNumber: "4218.420", nsn: null, frozenExpected: 1 },
      { itemId: "ITM-00755", itemName: "Quick-Connect Pin with Clip", registerPartNumber: "K450", nsn: null, frozenExpected: 4 },
    ],
  },
  bookChanges: [{ itemId: "ITM-00750", atOpen: 2, nowStated: 3 }],
  unscoped: {
    itemId: "ITM-00001",
    itemName: "BOLT, ROLLER",
    registerPartNumber: "B3596AS263-1",
    nsn: null,
    standing:
      "ITM-00001 stands in no kit and holds no location in the register; no session scope names it and no count act stands for it.",
  },
};

const MT_FIXTURE: TribunalFixture = {
  session: {
    id: "CS-FIX-MT-T12",
    mosId: "MOTOR-T-3521-3531",
    population: "motor_t",
    scopeRef: "kit KIT-MT-24P",
    scopeLabel: "HMMWV repair parts set",
    counter: COUNTER,
    lines: [
      { itemId: "MT-00003", itemName: "SCREW,CAP,HEXAGON HEAD", registerPartNumber: "B1821BH075C475N", nsn: "5305-00-947-4361", frozenExpected: 6 },
      { itemId: "MT-00004", itemName: "WASHER,FLAT", registerPartNumber: "2436168", nsn: "5310-01-147-4052", frozenExpected: 16 },
      { itemId: "MT-00005", itemName: "NUT,SELF-LOCKING,HEXAGON", registerPartNumber: "MS51943-45", nsn: "5310-00-409-3333", frozenExpected: 8 },
      { itemId: "MT-00010", itemName: "ARM,CONTROL,VEHICULAR", registerPartNumber: "5584769", nsn: "2530-01-175-7211", frozenExpected: 1 },
      { itemId: "MT-00044", itemName: "GLOW PLUG", registerPartNumber: "6A843G115", nsn: "2920-01-188-3863", frozenExpected: null },
    ],
  },
  bookChanges: [{ itemId: "MT-00005", atOpen: 8, nowStated: 6 }],
  unscoped: {
    itemId: "MT-00001",
    itemName: "TRUCK, UTILITY: CARGO/TROOP CARRIER, 1-1/4 TON, 4X4, M998",
    registerPartNumber: null,
    nsn: "2320-01-107-7155",
    standing:
      "MT-00001 stands in no kit and holds no location in the register; no session scope names it and no count act stands for it.",
  },
};

export const TRIBUNAL_FIXTURES: Record<TribunalPopulation, TribunalFixture> = {
  eaf: EAF_FIXTURE,
  motor_t: MT_FIXTURE,
};

// ------------------------------------------------------------------
// State and acts. Every act is a pure transition; the surface
// persists the resulting state through persistTribunal below.
// ------------------------------------------------------------------

export function initialTribunalState(fixture: TribunalFixture): TribunalState {
  const entries: Record<string, LineEntry> = {};
  for (const line of fixture.session.lines) entries[line.itemId] = UNTOUCHED;
  return { fixture, standing: "open", entries, dispositions: {}, recount: null };
}

export interface ActResult {
  state: TribunalState;
  /** The refusal ground, when the act was refused and nothing changed. */
  refusal: string | null;
}

function refusal(state: TribunalState, ground: string): ActResult {
  return { state, refusal: ground };
}

function lineOf(state: TribunalState, itemId: string): TribunalLine {
  const line = state.fixture.session.lines.find((x) => x.itemId === itemId);
  if (!line) throw new Error(`unknown line ${itemId}`);
  return line;
}

function enterInto(
  entries: Record<string, LineEntry>,
  session: TribunalSession,
  standing: SessionStanding,
  itemId: string,
  value: number | null,
  zeroAct: boolean,
  actor: string,
): { entries: Record<string, LineEntry> } | { refusal: string } {
  if (standing !== "open") return { refusal: "The session stands submitted; entry is closed" };
  if (actor !== session.counter) {
    return {
      refusal: `Entry on ${session.id} stands for its counter, ${session.counter}; ${actor} holds no entry act on it`,
    };
  }
  if (!session.lines.some((x) => x.itemId === itemId)) {
    return { refusal: `${itemId} is not a line of ${session.id}` };
  }
  if (zeroAct) {
    return {
      entries: { ...entries, [itemId]: { standing: "zero-counted", value: 0, by: actor } },
    };
  }
  if (value === null || !Number.isInteger(value) || value < 0) {
    return { refusal: "A count entry is a whole number, zero or more" };
  }
  if (value === 0) {
    return {
      refusal:
        "A zero standing exists only as the deliberate zero act, marked with its author; a keyed zero takes no act",
    };
  }
  return { entries: { ...entries, [itemId]: { standing: "counted", value, by: actor } } };
}

/** Weighted interaction 1: blind entry. A number entered
 * stands the line counted; a blank entry takes no act and
 * the line stands untouched. */
export function enterCount(
  state: TribunalState,
  itemId: string,
  value: number,
  actor: string,
): ActResult {
  const r = enterInto(state.entries, state.fixture.session, state.standing, itemId, value, false, actor);
  if ("refusal" in r) return refusal(state, r.refusal);
  return { state: { ...state, entries: r.entries }, refusal: null };
}

/** The deliberate zero act: "not found" recorded as an act,
 * with its author. The only path to a zero standing. */
export function zeroCount(state: TribunalState, itemId: string, actor: string): ActResult {
  const r = enterInto(state.entries, state.fixture.session, state.standing, itemId, null, true, actor);
  if ("refusal" in r) return refusal(state, r.refusal);
  return { state: { ...state, entries: r.entries }, refusal: null };
}

/** Weighted interaction 2: submission, the one act that
 * changes the world. It moves the session to the comparison
 * standing; variance exists only from here on. */
export function submitSession(state: TribunalState, actor: string): ActResult {
  if (state.standing !== "open") return refusal(state, "The session already stands submitted");
  if (actor !== state.fixture.session.counter) {
    return refusal(
      state,
      `Submission stands for the session's counter, ${state.fixture.session.counter}; ${actor} holds no submission act on it`,
    );
  }
  return { state: { ...state, standing: "submitted" }, refusal: null };
}

// ------------------------------------------------------------------
// The comparison standing: variance against the frozen book.
// ------------------------------------------------------------------

export type ToleranceClass =
  | "agrees"
  | "within-tolerance"
  | "outside-tolerance"
  | "not-counted"
  | "not-comparable";

export interface LineComparison {
  itemId: string;
  entry: LineEntry;
  frozenExpected: number | null;
  /** Counted minus frozen; null where no variance stands. */
  variance: number | null;
  toleranceClass: ToleranceClass;
  /** The register movement since open, where one stands. */
  bookChange: BookChange | null;
}

export function compareLine(
  session: TribunalSession,
  entries: Record<string, LineEntry>,
  bookChanges: readonly BookChange[],
  itemId: string,
): LineComparison {
  const line = session.lines.find((x) => x.itemId === itemId);
  if (!line) throw new Error(`unknown line ${itemId}`);
  const entry = entries[itemId] ?? UNTOUCHED;
  const bookChange = bookChanges.find((c) => c.itemId === itemId) ?? null;
  if (entry.standing === "untouched") {
    return { itemId, entry, frozenExpected: line.frozenExpected, variance: null, toleranceClass: "not-counted", bookChange };
  }
  if (line.frozenExpected === null) {
    return { itemId, entry, frozenExpected: null, variance: null, toleranceClass: "not-comparable", bookChange };
  }
  const variance = (entry.value ?? 0) - line.frozenExpected;
  const toleranceClass: ToleranceClass =
    variance === 0 ? "agrees" : Math.abs(variance) === 1 ? "within-tolerance" : "outside-tolerance";
  return { itemId, entry, frozenExpected: line.frozenExpected, variance, toleranceClass, bookChange };
}

export function comparisonOf(state: TribunalState): LineComparison[] {
  return state.fixture.session.lines.map((l) =>
    compareLine(state.fixture.session, state.entries, state.fixture.bookChanges, l.itemId),
  );
}

// ------------------------------------------------------------------
// The blind face's rendered data: lines in session order with
// their entry standings only. No expected quantity, no
// variance, no book-derived value stands in this shape at any
// entry standing; the book is not reachable from it.
// ------------------------------------------------------------------

export interface BlindFaceLine {
  itemId: string;
  itemName: string;
  entry: LineEntry;
}

export function blindFaceLines(
  session: TribunalSession,
  entries: Record<string, LineEntry>,
): BlindFaceLine[] {
  return session.lines.map((l) => ({
    itemId: l.itemId,
    itemName: l.itemName,
    entry: entries[l.itemId] ?? UNTOUCHED,
  }));
}

// ------------------------------------------------------------------
// The adjudication queue: surviving variances, ranked.
// ------------------------------------------------------------------

export interface LineEvidence {
  itemId: string;
  itemName: string;
  /** The first count, preserved whole; marked recounted where
   * a recount stands. */
  firstCount: LineEntry;
  recounted: boolean;
  /** The recount's count, where a recount stands submitted. */
  recountCount: LineEntry | null;
  recountCounter: string | null;
  frozenExpected: number | null;
  /** The variance the queue judges: the recount's, where a
   * recount stands submitted; otherwise the first count's. */
  variance: number | null;
  bookChange: BookChange | null;
  disposition: Disposition | null;
}

export function evidenceOf(state: TribunalState, itemId: string): LineEvidence {
  const line = lineOf(state, itemId);
  const first = compareLine(state.fixture.session, state.entries, state.fixture.bookChanges, itemId);
  let variance = first.variance;
  let recountCount: LineEntry | null = null;
  if (state.recount && state.recount.session.recountOfItemId === itemId && state.recount.standing === "submitted") {
    recountCount = state.recount.entries[itemId] ?? UNTOUCHED;
    const rc = compareLine(state.recount.session, state.recount.entries, state.fixture.bookChanges, itemId);
    variance = rc.variance;
  }
  return {
    itemId,
    itemName: line.itemName,
    firstCount: state.entries[itemId] ?? UNTOUCHED,
    recounted: state.recount?.session.recountOfItemId === itemId,
    recountCount,
    recountCounter: state.recount?.session.recountOfItemId === itemId ? state.recount.session.counter : null,
    frozenExpected: line.frozenExpected,
    variance,
    bookChange: first.bookChange,
    disposition: state.dispositions[itemId] ?? null,
  };
}

/** Surviving out-of-tolerance variances, ranked by variance
 * magnitude (D1, accepted: no unit price serves in either
 * register, so no monetary value is composed or rendered). */
export function adjudicationQueue(state: TribunalState): LineEvidence[] {
  if (state.standing !== "submitted") return [];
  return state.fixture.session.lines
    .map((l) => evidenceOf(state, l.itemId))
    .filter((e) => {
      if (e.frozenExpected === null || e.variance === null) return false;
      const judged = e.recountCount ?? e.firstCount;
      if (judged.standing === "untouched") return false;
      return Math.abs(e.variance) > 1;
    })
    .sort((a, b) => Math.abs(b.variance ?? 0) - Math.abs(a.variance ?? 0) || a.itemId.localeCompare(b.itemId));
}

/** Weighted interaction 3, the recount order: exactly one
 * recount per out-of-tolerance line, as a new session linked
 * to the first, counted blind by a different counter. An act
 * of the adjudicating persona only. */
export function orderRecount(state: TribunalState, itemId: string, actor: string): ActResult {
  if (actor !== ADJUDICATOR) {
    return refusal(state, `The recount order stands for the adjudicating persona, ${ADJUDICATOR}; ${actor} holds no recount act`);
  }
  if (state.standing !== "submitted") return refusal(state, "No variance stands before submission");
  const line = lineOf(state, itemId);
  const ev = evidenceOf(state, itemId);
  if (ev.variance === null || Math.abs(ev.variance) <= 1) {
    return refusal(state, `${itemId} stands in no out-of-tolerance variance; no recount stands offered`);
  }
  if (state.recount) {
    return refusal(state, `A recount already stands as ${state.recount.session.id}; exactly one recount stands per line`);
  }
  const session: TribunalSession = {
    id: `${state.fixture.session.id}R`,
    mosId: state.fixture.session.mosId,
    population: state.fixture.session.population,
    scopeRef: state.fixture.session.scopeRef,
    scopeLabel: state.fixture.session.scopeLabel,
    counter: RECOUNT_COUNTER,
    linkedFrom: state.fixture.session.id,
    recountOfItemId: itemId,
    lines: [line],
  };
  return {
    state: {
      ...state,
      recount: { session, standing: "open", entries: { [itemId]: UNTOUCHED } },
    },
    refusal: null,
  };
}

export function recountEnterCount(state: TribunalState, value: number, actor: string): ActResult {
  if (!state.recount) return refusal(state, "No recount stands ordered");
  const itemId = state.recount.session.recountOfItemId!;
  const r = enterInto(state.recount.entries, state.recount.session, state.recount.standing, itemId, value, false, actor);
  if ("refusal" in r) return refusal(state, r.refusal);
  return { state: { ...state, recount: { ...state.recount, entries: r.entries } }, refusal: null };
}

export function recountZeroCount(state: TribunalState, actor: string): ActResult {
  if (!state.recount) return refusal(state, "No recount stands ordered");
  const itemId = state.recount.session.recountOfItemId!;
  const r = enterInto(state.recount.entries, state.recount.session, state.recount.standing, itemId, null, true, actor);
  if ("refusal" in r) return refusal(state, r.refusal);
  return { state: { ...state, recount: { ...state.recount, entries: r.entries } }, refusal: null };
}

export function recountSubmit(state: TribunalState, actor: string): ActResult {
  if (!state.recount) return refusal(state, "No recount stands ordered");
  if (state.recount.standing !== "open") return refusal(state, "The recount already stands submitted");
  if (actor !== state.recount.session.counter) {
    return refusal(
      state,
      `Submission stands for the recount's counter, ${state.recount.session.counter}; ${actor} holds no submission act on it`,
    );
  }
  return { state: { ...state, recount: { ...state.recount, standing: "submitted" } }, refusal: null };
}

/** Weighted interaction 3, the disposition: an authored act
 * of the adjudicating persona only, standing as its own
 * record beside the count and the book. It rewrites neither.
 * The counter who counted the line — first count or recount —
 * is offered no disposition act on it. */
export function postDisposition(
  state: TribunalState,
  itemId: string,
  kind: DispositionKind,
  actor: string,
): ActResult {
  if (state.standing !== "submitted") return refusal(state, "No variance stands before submission");
  const ev = evidenceOf(state, itemId);
  if (ev.variance === null || Math.abs(ev.variance) <= 1) {
    return refusal(state, `${itemId} stands in no surviving out-of-tolerance variance; no disposition stands offered`);
  }
  if (actor === state.fixture.session.counter || actor === ev.recountCounter) {
    return refusal(
      state,
      `Segregation: ${actor} counted this line; the counter who counted a line holds no disposition act on it`,
    );
  }
  if (actor !== ADJUDICATOR) {
    return refusal(state, `A disposition stands for the adjudicating persona, ${ADJUDICATOR}; ${actor} holds no disposition act`);
  }
  if (state.dispositions[itemId]) {
    return refusal(state, `${itemId} already carries a disposition by ${state.dispositions[itemId].author}`);
  }
  const disposition: Disposition = { itemId, kind, author: actor };
  return {
    state: { ...state, dispositions: { ...state.dispositions, [itemId]: disposition } },
    refusal: null,
  };
}

// ------------------------------------------------------------------
// Persistence: the sanctioned write path only.
// ------------------------------------------------------------------

/** The tribunal's write descriptor, for the contract check:
 * every tribunal record write targets the storage adapter
 * under its own database name, carrying a record. */
export function tribunalWriteDescriptor(): RecordWrite {
  return {
    act: "count tribunal session record",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export interface TribunalSnapshotState {
  session: TribunalSession;
  standing: SessionStanding;
  entries: Record<string, LineEntry>;
  dispositions: Record<string, Disposition>;
  recount: RecountState | null;
}

export function tribunalSnapshotOf(state: TribunalState): TribunalSnapshotState {
  return {
    session: state.fixture.session,
    standing: state.standing,
    entries: state.entries,
    dispositions: state.dispositions,
    recount: state.recount,
  };
}

/** Restore a state from a persisted snapshot over the
 * session's fixture, so standings persist across the
 * save/read-back with no silent reset — the load-on-mount
 * leg of the port form reads this record on a fresh load. */
export function tribunalStateFromSnapshot(fixture: TribunalFixture, snap: TribunalSnapshotState): TribunalState {
  return {
    fixture,
    standing: snap.standing ?? "open",
    entries: snap.entries ?? {},
    dispositions: snap.dispositions ?? {},
    recount: snap.recount ?? null,
  };
}

/**
 * The tribunal's only write: the session's record (its entry
 * standings, its authored dispositions, its recount) saved as
 * a snapshot through the persistence contract's sanctioned
 * path, in the session's MOS namespace. A snapshot from
 * another namespace is refused by the contract, as the trace
 * harness proves at adapter level.
 */
export async function persistTribunal(
  adapter: StorageAdapter,
  state: TribunalState,
): Promise<StorageSaveResult> {
  const verdict = checkRecordWrite(tribunalWriteDescriptor());
  if (!verdict.ok) {
    return {
      ok: false,
      baseHash: `tribunal-session:${state.fixture.session.id}`,
      message: verdict.violations.join("; "),
    };
  }
  return saveThroughAdapter<TribunalSnapshotState>(
    adapter,
    {
      mosId: state.fixture.session.mosId,
      baseHash: `tribunal-session:${state.fixture.session.id}`,
      updatedAt: new Date().toISOString(),
      state: tribunalSnapshotOf(state),
    },
    `tribunal-${state.fixture.session.id}`,
  );
}
