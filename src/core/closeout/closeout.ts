/**
 * T23 Blocked Closeout (round 14, lane L14.3): the close
 * face, its enumerated blockers, the incomplete close with
 * its follow-on, the reviewer send-back, and the parent
 * standing computed from its children, built at lightweight
 * weight on GC4's layer in the step-6 lane form.
 *
 * The discipline, from the theme record:
 *
 * - The closeout is a distinct act, not the last field of
 *   the work. The close face evaluates every precondition
 *   and stands its blockers enumerated: each blocker named
 *   with its ground and the act that would clear it. A
 *   blocked close attempt is refused with the blockers
 *   named; no generic failure state exists on the build.
 * - The close act stands available only when no blocker
 *   stands. A blocker cleared from the close face is
 *   cleared in place, leaves the list in the same act, and
 *   the list re-evaluates at every read.
 * - Incompletion converts, never evaporates. The
 *   incomplete close is unavailable without a mandatory
 *   reason; taken with its reason, the remainder converts
 *   in the same act into a follow-on standing as a new
 *   owned session in this surface's record form, with the
 *   reason attached. The incomplete close never renders
 *   as closed.
 * - Review is a loop, not a gate. The closed closeout
 *   passes to the reviewer, who accepts it or sends it
 *   back with the missing information named; the return
 *   reopens the same closeout for the same recorder and
 *   creates no new record. The reviewer step is a
 *   verification standing, not a decision act: accepting
 *   a closeout certifies the record's completeness; it
 *   does not order, transfer, or accept a shortage, and
 *   CB-SF2 stands untouched.
 * - Parent standing is computed from its children at
 *   every read, never stored as a claim. A parent with
 *   an open child stands open; closing the last child
 *   closes the parent in the same act. No parent close
 *   act exists anywhere on the build.
 * - Wall honesty: a blocker whose ground is a standing
 *   contract names the contract on its face and offers
 *   no clearing act the layer does not serve. The
 *   shortage-without-disposition blocker is grounded in
 *   CB-SF2 (the decision act is not served on this
 *   base); the unscoped-line blocker is grounded in
 *   CB-SF5 (no per-item count-session scope names the
 *   line's item).
 *
 * Fixture form, stated on the face: the close face prices
 * over session and custody data; both serve zero rows in
 * both populations on this base (count sessions asserted
 * zero by the re-landed T12 and T25 harnesses; custody
 * rows zero in both registers). The sessions and their
 * custody lines therefore stand as fixture extracts in
 * the T20 form over real register items: every line's
 * identifier, name, part number, NSN, and stated quantity
 * are taken from the register and asserted by the trace
 * harness (tools/test-closeout-t23.mjs). The wave-1
 * pack-record custody events on this base (checkout,
 * return, flag-broken, written through the adapter by the
 * waveA rewiring) are not the served custody population
 * this surface prices over and are not presented as it.
 * CB-SF8's kinds (transfers, loans, subcustody, with
 * directing authority and expected return written) stand
 * unlanded and are not designed around.
 *
 * Writes: the closeout's records land only through the
 * persistence contract's sanctioned path,
 * saveThroughAdapter (src/core/contracts/persistence.ts),
 * as a snapshot in the parent's own MOS namespace. No
 * record write touches a browser-local side store beside
 * the records pack.
 */
import {
  checkRecordWrite,
  saveThroughAdapter,
  type RecordWrite,
} from "../contracts/persistence";
import type { StorageAdapter, StorageSaveResult } from "../../adapters/types";

export type CloseoutPopulation = "eaf" | "motor_t";

export const RECORDER = "Custodian";
export const REVIEWER = "Supervisor";

export const FIXTURE_FORM =
  "Fixture form: the registers serve no session rows and no custody rows in either population on this base. The sessions and their custody lines stand as fixture extracts over real register items; every register fact on a line is asserted against the register by the trace harness.";

export const CUSTODY_POPULATION_NOTE =
  "The pack-record custody events on this base (checkout, return, flag-broken) are the waveA set's surface records, not the served custody population this close face prices over, and are not presented as it. CB-SF8's kinds (transfers, loans, subcustody) stand unlanded and are not designed around.";

export const REVIEWER_CLAUSE =
  "The reviewer step is a verification standing, not a decision act: accepting a closeout certifies the record's completeness; it does not order, transfer, or accept a shortage. CB-SF2 stands untouched.";

export const SF2_GROUND =
  "The shortage stands without a disposition standing. A disposition is a decision act; no served decision act stands on this base (CB-SF2).";

export const SF5_GROUND =
  "The line's item stands in no kit and holds no location; no session scope names it (CB-SF5).";

/** One custody line of a closing session, standing over a
 * real register item. Quantities the register does not
 * state stand null, never filled. */
export interface CloseoutLine {
  itemId: string;
  itemName: string;
  registerPartNumber: string | null;
  nsn: string | null;
  /** The register's stated quantity for the line; null
   * where the register states no quantity. */
  expectedQty: number | null;
  /** The count standing as the fixture extract carries it;
   * null where no count stands. */
  countedQty: number | null;
  /** Whether the custody line's basis stands stated. */
  basisStated: boolean;
  /** Whether an unresolved duplicate identity stands on
   * the line. */
  duplicateUnresolved: boolean;
  /** Whether the line's item stands inside a session
   * scope. A line standing outside every scope carries
   * the CB-SF5 wall. */
  inScope: boolean;
}

export type WorkStanding = "open" | "closed" | "closed-incomplete";
export type ReviewStanding = "not-standing" | "awaiting" | "accepted" | "sent-back";

export interface SendBack {
  by: string;
  /** The missing information, named by the reviewer. */
  missingInfo: string;
}

export interface CloseoutSession {
  id: string;
  label: string;
  recorder: string;
  /** On a follow-on: the session it was spawned from. */
  spawnedFrom?: string;
  /** On a follow-on: the incomplete close's reason,
   * attached at spawn. */
  spawnReason?: string;
  workStanding: WorkStanding;
  reviewStanding: ReviewStanding;
  /** The incomplete close's mandatory reason, where one
   * stands taken. */
  incompleteReason: string | null;
  /** The follow-on this session's incomplete close
   * spawned, where one stands. */
  followOnId: string | null;
  sendBack: SendBack | null;
  lines: CloseoutLine[];
}

export interface CloseoutParent {
  id: string;
  mosId: string;
  population: CloseoutPopulation;
  label: string;
}

export interface CloseoutFixture {
  parent: CloseoutParent;
  sessions: readonly CloseoutSession[];
}

export interface CloseoutState {
  fixture: CloseoutFixture;
  sessions: CloseoutSession[];
}

// ------------------------------------------------------------------
// Fixture extracts, composed over real register rows.
// ------------------------------------------------------------------

function line(partial: CloseoutLine): CloseoutLine {
  return partial;
}

const EAF_FIXTURE: CloseoutFixture = {
  parent: {
    id: "CO-PAR-EAF-T23",
    mosId: "EAF-7011",
    population: "eaf",
    label: "DCP-F83 shift closeout",
  },
  sessions: [
    {
      id: "CO-FIX-EAF-A",
      label: "Issue and return session, DCP-F83 kit",
      recorder: RECORDER,
      workStanding: "open",
      reviewStanding: "not-standing",
      incompleteReason: null,
      followOnId: null,
      sendBack: null,
      lines: [
        line({ itemId: "ITM-00747", itemName: "Dual-Mass Hammer, 17.6-pound", registerPartNumber: "K200", nsn: null, expectedQty: 1, countedQty: 1, basisStated: false, duplicateUnresolved: false, inScope: true }),
        line({ itemId: "ITM-00748", itemName: "Handle", registerPartNumber: "K102", nsn: null, expectedQty: 2, countedQty: null, basisStated: true, duplicateUnresolved: false, inScope: true }),
        line({ itemId: "ITM-00749", itemName: "Upper Rod", registerPartNumber: "K-103", nsn: null, expectedQty: 2, countedQty: 2, basisStated: true, duplicateUnresolved: true, inScope: true }),
      ],
    },
    {
      id: "CO-FIX-EAF-B",
      label: "Receipt session, DCP-F83 kit",
      recorder: RECORDER,
      workStanding: "open",
      reviewStanding: "not-standing",
      incompleteReason: null,
      followOnId: null,
      sendBack: null,
      lines: [
        line({ itemId: "ITM-00750", itemName: "Drive Rod", registerPartNumber: "K133775", nsn: null, expectedQty: 2, countedQty: 1, basisStated: true, duplicateUnresolved: false, inScope: true }),
        line({ itemId: "ITM-00751", itemName: "Ball Ended Hex Key 4-inch", registerPartNumber: "4218.420", nsn: null, expectedQty: 1, countedQty: 1, basisStated: true, duplicateUnresolved: false, inScope: true }),
        line({ itemId: "ITM-00001", itemName: "BOLT, ROLLER", registerPartNumber: "B3596AS263-1", nsn: null, expectedQty: null, countedQty: 1, basisStated: true, duplicateUnresolved: false, inScope: false }),
      ],
    },
  ],
};

const MT_FIXTURE: CloseoutFixture = {
  parent: {
    id: "CO-PAR-MT-T23",
    mosId: "MOTOR-T-3521-3531",
    population: "motor_t",
    label: "HMMWV repair parts shift closeout",
  },
  sessions: [
    {
      id: "CO-FIX-MT-A",
      label: "Issue and return session, HMMWV repair parts set",
      recorder: RECORDER,
      workStanding: "open",
      reviewStanding: "not-standing",
      incompleteReason: null,
      followOnId: null,
      sendBack: null,
      lines: [
        line({ itemId: "MT-00003", itemName: "SCREW,CAP,HEXAGON HEAD", registerPartNumber: "B1821BH075C475N", nsn: "5305-00-947-4361", expectedQty: 6, countedQty: 6, basisStated: false, duplicateUnresolved: false, inScope: true }),
        line({ itemId: "MT-00004", itemName: "WASHER,FLAT", registerPartNumber: "2436168", nsn: "5310-01-147-4052", expectedQty: 16, countedQty: null, basisStated: true, duplicateUnresolved: false, inScope: true }),
        line({ itemId: "MT-00005", itemName: "NUT,SELF-LOCKING,HEXAGON", registerPartNumber: "MS51943-45", nsn: "5310-00-409-3333", expectedQty: 8, countedQty: 8, basisStated: true, duplicateUnresolved: true, inScope: true }),
      ],
    },
    {
      id: "CO-FIX-MT-B",
      label: "Receipt session, HMMWV repair parts set",
      recorder: RECORDER,
      workStanding: "open",
      reviewStanding: "not-standing",
      incompleteReason: null,
      followOnId: null,
      sendBack: null,
      lines: [
        line({ itemId: "MT-00010", itemName: "ARM,CONTROL,VEHICULAR", registerPartNumber: "5584769", nsn: "2530-01-175-7211", expectedQty: 1, countedQty: 0, basisStated: true, duplicateUnresolved: false, inScope: true }),
        line({ itemId: "MT-00044", itemName: "GLOW PLUG", registerPartNumber: "6A843G115", nsn: "2920-01-188-3863", expectedQty: null, countedQty: 2, basisStated: true, duplicateUnresolved: false, inScope: true }),
        line({ itemId: "MT-00001", itemName: "TRUCK, UTILITY: CARGO/TROOP CARRIER, 1-1/4 TON, 4X4, M998", registerPartNumber: null, nsn: "2320-01-107-7155", expectedQty: null, countedQty: 1, basisStated: true, duplicateUnresolved: false, inScope: false }),
      ],
    },
  ],
};

export const CLOSEOUT_FIXTURES: Record<CloseoutPopulation, CloseoutFixture> = {
  eaf: EAF_FIXTURE,
  motor_t: MT_FIXTURE,
};

// ------------------------------------------------------------------
// State and acts. Every act is a pure transition; the surface
// persists the resulting state through persistCloseout below.
// ------------------------------------------------------------------

export function initialCloseoutState(fixture: CloseoutFixture): CloseoutState {
  return {
    fixture,
    sessions: fixture.sessions.map((s) => ({ ...s, lines: s.lines.map((l) => ({ ...l })) })),
  };
}

export interface ActResult {
  state: CloseoutState;
  /** The refusal ground, when the act was refused and nothing changed. */
  refusal: string | null;
}

function refusal(state: CloseoutState, ground: string): ActResult {
  return { state, refusal: ground };
}

function sessionOf(state: CloseoutState, sessionId: string): CloseoutSession {
  const s = state.sessions.find((x) => x.id === sessionId);
  if (!s) throw new Error(`unknown session ${sessionId}`);
  return s;
}

function replaceSession(state: CloseoutState, next: CloseoutSession): CloseoutState {
  return { ...state, sessions: state.sessions.map((s) => (s.id === next.id ? next : s)) };
}

function replaceLine(
  state: CloseoutState,
  sessionId: string,
  itemId: string,
  patch: Partial<CloseoutLine>,
): CloseoutState {
  const s = sessionOf(state, sessionId);
  return replaceSession(state, {
    ...s,
    lines: s.lines.map((l) => (l.itemId === itemId ? { ...l, ...patch } : l)),
  });
}

// ------------------------------------------------------------------
// The blocker evaluation: the close face's whole content,
// recomputed at every read. A blocker whose ground is a
// standing contract carries the contract's name and no
// clearing act.
// ------------------------------------------------------------------

export type BlockerKind =
  | "custody-line-without-basis"
  | "line-without-count"
  | "duplicate-identity-unresolved"
  | "shortage-without-disposition"
  | "unscoped-line-in-session";

export type ClearingActKind = "record-basis" | "record-count" | "resolve-duplicate";

export interface Blocker {
  id: string;
  sessionId: string;
  itemId: string;
  kind: BlockerKind;
  /** The blocker named, on its own line. */
  name: string;
  /** The ground the blocker stands on. */
  ground: string;
  /** The act that would clear it, where the layer serves
   * one; null where the ground is a standing contract. */
  clearingAct: { kind: ClearingActKind; label: string } | null;
  /** The standing contract the ground rests on, where one
   * stands; named on the blocker's face. */
  contract: "CB-SF2" | "CB-SF5" | null;
}

export function evaluateBlockers(session: CloseoutSession): Blocker[] {
  const blockers: Blocker[] = [];
  for (const l of session.lines) {
    const base = { sessionId: session.id, itemId: l.itemId };
    if (!l.inScope) {
      blockers.push({
        ...base,
        id: `${session.id}:${l.itemId}:unscoped-line-in-session`,
        kind: "unscoped-line-in-session",
        name: `Line ${l.itemId} (${l.itemName}) stands inside this session with no session scope naming its item`,
        ground: SF5_GROUND,
        clearingAct: null,
        contract: "CB-SF5",
      });
      continue;
    }
    if (!l.basisStated) {
      blockers.push({
        ...base,
        id: `${session.id}:${l.itemId}:custody-line-without-basis`,
        kind: "custody-line-without-basis",
        name: `Custody line ${l.itemId} (${l.itemName}) stands without a basis`,
        ground: "The session's custody lines close only with a basis stated for each line; this line states none.",
        clearingAct: { kind: "record-basis", label: "Record the basis" },
        contract: null,
      });
    }
    if (l.countedQty === null) {
      blockers.push({
        ...base,
        id: `${session.id}:${l.itemId}:line-without-count`,
        kind: "line-without-count",
        name: `Line ${l.itemId} (${l.itemName}) stands without a count`,
        ground: "The session's lines close only with a count standing for each line; this line carries none, and an uncounted line never stands as zero.",
        clearingAct: { kind: "record-count", label: "Record the count" },
        contract: null,
      });
    }
    if (l.duplicateUnresolved) {
      blockers.push({
        ...base,
        id: `${session.id}:${l.itemId}:duplicate-identity-unresolved`,
        kind: "duplicate-identity-unresolved",
        name: `Line ${l.itemId} (${l.itemName}) carries an unresolved duplicate identity`,
        ground: "A duplicate identity standing unresolved on a line blocks its closeout until the identity stands resolved on the register's own terms.",
        clearingAct: { kind: "resolve-duplicate", label: "Resolve the duplicate identity" },
        contract: null,
      });
    }
    if (
      l.expectedQty !== null &&
      l.countedQty !== null &&
      l.countedQty < l.expectedQty
    ) {
      blockers.push({
        ...base,
        id: `${session.id}:${l.itemId}:shortage-without-disposition`,
        kind: "shortage-without-disposition",
        name: `Line ${l.itemId} (${l.itemName}) stands short: counted ${l.countedQty} against the register's stated ${l.expectedQty}, with no disposition standing`,
        ground: SF2_GROUND,
        clearingAct: null,
        contract: "CB-SF2",
      });
    }
  }
  return blockers;
}

// ------------------------------------------------------------------
// Weighted interaction 1: a blocker cleared from the close
// face. The clearing act is taken in place, the blocker
// leaves the list in the same act, and the list stands
// re-evaluated at the next read. Clearing acts stand for
// the session's recorder, on an open session only.
// ------------------------------------------------------------------

function clearingGuard(
  state: CloseoutState,
  sessionId: string,
  itemId: string,
  kind: ClearingActKind,
  actor: string,
): { session: CloseoutSession } | { refusal: string } {
  const session = sessionOf(state, sessionId);
  if (session.workStanding !== "open") {
    return { refusal: `Session ${sessionId} stands ${session.workStanding}; its blockers take no clearing act` };
  }
  if (actor !== session.recorder) {
    return {
      refusal: `Clearing acts on ${sessionId} stand for its recorder, ${session.recorder}; ${actor} holds no clearing act on it`,
    };
  }
  const blocker = evaluateBlockers(session).find(
    (b) => b.itemId === itemId && b.clearingAct?.kind === kind,
  );
  if (!blocker) {
    return { refusal: `No blocker cleared by ${kind} stands on line ${itemId} of ${sessionId}` };
  }
  return { session };
}

export function recordBasis(
  state: CloseoutState,
  sessionId: string,
  itemId: string,
  actor: string,
): ActResult {
  const g = clearingGuard(state, sessionId, itemId, "record-basis", actor);
  if ("refusal" in g) return refusal(state, g.refusal);
  return { state: replaceLine(state, sessionId, itemId, { basisStated: true }), refusal: null };
}

export function recordCount(
  state: CloseoutState,
  sessionId: string,
  itemId: string,
  value: number,
  actor: string,
): ActResult {
  if (!Number.isInteger(value) || value < 0) {
    return refusal(state, "A count is a whole number, zero or more");
  }
  const g = clearingGuard(state, sessionId, itemId, "record-count", actor);
  if ("refusal" in g) return refusal(state, g.refusal);
  return { state: replaceLine(state, sessionId, itemId, { countedQty: value }), refusal: null };
}

export function resolveDuplicate(
  state: CloseoutState,
  sessionId: string,
  itemId: string,
  actor: string,
): ActResult {
  const g = clearingGuard(state, sessionId, itemId, "resolve-duplicate", actor);
  if ("refusal" in g) return refusal(state, g.refusal);
  return {
    state: replaceLine(state, sessionId, itemId, { duplicateUnresolved: false }),
    refusal: null,
  };
}

// ------------------------------------------------------------------
// The close acts.
// ------------------------------------------------------------------

/** The complete close. Available only when no blocker
 * stands; a blocked attempt is refused with every blocker
 * named, never with a generic failure. */
export function closeComplete(
  state: CloseoutState,
  sessionId: string,
  actor: string,
): ActResult {
  const session = sessionOf(state, sessionId);
  if (session.workStanding !== "open") {
    return refusal(state, `Session ${sessionId} already stands ${session.workStanding}`);
  }
  if (actor !== session.recorder) {
    return refusal(
      state,
      `The close act on ${sessionId} stands for its recorder, ${session.recorder}; ${actor} holds no close act on it`,
    );
  }
  const blockers = evaluateBlockers(session);
  if (blockers.length > 0) {
    return refusal(
      state,
      `Close refused on ${sessionId}; ${blockers.length} blocker(s) stand: ` +
        blockers.map((b) => b.name).join("; "),
    );
  }
  return {
    state: replaceSession(state, { ...session, workStanding: "closed", reviewStanding: "awaiting" }),
    refusal: null,
  };
}

/** Weighted interaction 2: the incomplete close. The act
 * is unavailable without its mandatory reason; taken with
 * its reason, the remainder (the lines carrying blockers)
 * converts in the same act into a follow-on standing as a
 * new owned session in this surface's record form, with
 * the reason attached. The session stands
 * closed-incomplete, never closed. */
export function closeIncomplete(
  state: CloseoutState,
  sessionId: string,
  reason: string,
  actor: string,
): ActResult {
  const session = sessionOf(state, sessionId);
  if (session.workStanding !== "open") {
    return refusal(state, `Session ${sessionId} already stands ${session.workStanding}`);
  }
  if (actor !== session.recorder) {
    return refusal(
      state,
      `The incomplete close on ${sessionId} stands for its recorder, ${session.recorder}; ${actor} holds no close act on it`,
    );
  }
  if (reason.trim() === "") {
    return refusal(
      state,
      "The incomplete close is unavailable without its reason; the reason is mandatory",
    );
  }
  if (session.followOnId) {
    return refusal(
      state,
      `The remainder of ${sessionId} already stands as its follow-on, ${session.followOnId}; a second spawn takes no act`,
    );
  }
  const blockers = evaluateBlockers(session);
  if (blockers.length === 0) {
    return refusal(
      state,
      `No remainder stands on ${sessionId}; with no blocker standing, the complete close act is the session's exit`,
    );
  }
  const blockedIds = new Set(blockers.map((b) => b.itemId));
  const followOn: CloseoutSession = {
    id: `${sessionId}-F1`,
    label: `Follow-on of ${sessionId}: ${session.label}`,
    recorder: session.recorder,
    spawnedFrom: sessionId,
    spawnReason: reason,
    workStanding: "open",
    reviewStanding: "not-standing",
    incompleteReason: null,
    followOnId: null,
    sendBack: null,
    lines: session.lines
      .filter((l) => blockedIds.has(l.itemId))
      .map((l) => ({ ...l })),
  };
  const closed: CloseoutSession = {
    ...session,
    workStanding: "closed-incomplete",
    reviewStanding: "awaiting",
    incompleteReason: reason,
    followOnId: followOn.id,
  };
  const replaced = replaceSession(state, closed);
  return {
    state: { ...replaced, sessions: [...replaced.sessions, followOn] },
    refusal: null,
  };
}

// ------------------------------------------------------------------
// Weighted interaction 3: the review loop. Acceptance is
// the reviewer's verification standing; a send-back names
// the missing information and reopens the same closeout
// for the same recorder, creating no new record.
// ------------------------------------------------------------------

function reviewGuard(
  state: CloseoutState,
  sessionId: string,
  actor: string,
): { session: CloseoutSession } | { refusal: string } {
  const session = sessionOf(state, sessionId);
  if (actor !== REVIEWER) {
    return {
      refusal: `The review standing on ${sessionId} stands for the reviewer, ${REVIEWER}; ${actor} holds no review act on it`,
    };
  }
  if (session.reviewStanding !== "awaiting") {
    return { refusal: `Session ${sessionId} does not stand awaiting review` };
  }
  return { session };
}

export function reviewAccept(
  state: CloseoutState,
  sessionId: string,
  actor: string,
): ActResult {
  const g = reviewGuard(state, sessionId, actor);
  if ("refusal" in g) return refusal(state, g.refusal);
  return {
    state: replaceSession(state, { ...g.session, reviewStanding: "accepted" }),
    refusal: null,
  };
}

export function reviewSendBack(
  state: CloseoutState,
  sessionId: string,
  missingInfo: string,
  actor: string,
): ActResult {
  const g = reviewGuard(state, sessionId, actor);
  if ("refusal" in g) return refusal(state, g.refusal);
  if (missingInfo.trim() === "") {
    return refusal(
      state,
      "A send-back names the missing information on its face; an unnamed return takes no act",
    );
  }
  return {
    state: replaceSession(state, {
      ...g.session,
      workStanding: "open",
      reviewStanding: "sent-back",
      incompleteReason: null,
      followOnId: g.session.followOnId,
      sendBack: { by: actor, missingInfo },
    }),
    refusal: null,
  };
}

// ------------------------------------------------------------------
// Standings, read fresh at every read. The parent's
// standing is computed from its children here and nowhere
// else; it is never stored on any record, and no parent
// close act exists on the build.
// ------------------------------------------------------------------

/** A child stands closed for the parent's computation when
 * its closeout stands accepted: the work closed (complete
 * or incomplete) and the reviewer accepted it. */
export function childStandsClosed(session: CloseoutSession): boolean {
  return session.workStanding !== "open" && session.reviewStanding === "accepted";
}

export type ParentStanding = "open" | "closed";

/** The parent's standing, computed from its children at
 * every read: a parent with an open child stands open;
 * when every child stands closed, the parent stands
 * closed in the same act that closed the last child. */
export function parentStanding(state: CloseoutState): ParentStanding {
  return state.sessions.every((s) => childStandsClosed(s)) ? "closed" : "open";
}

/** The session's standing as the face renders it. The
 * incomplete close never renders as closed. */
export function sessionStandingLabel(session: CloseoutSession): string {
  if (session.reviewStanding === "accepted") {
    return session.workStanding === "closed-incomplete"
      ? "Closed incomplete, accepted"
      : "Closed, accepted";
  }
  if (session.reviewStanding === "sent-back") return "Sent back, reopened";
  if (session.workStanding === "closed") return "Closed, awaiting review";
  if (session.workStanding === "closed-incomplete") return "Closed incomplete, awaiting review";
  return "Open";
}

// ------------------------------------------------------------------
// Persistence: the sanctioned write path only.
// ------------------------------------------------------------------

/** The closeout's write descriptor, for the contract
 * check: every closeout record write targets the storage
 * adapter under its own database name, carrying a record. */
export function closeoutWriteDescriptor(): RecordWrite {
  return {
    act: "blocked closeout record",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export interface CloseoutSnapshotState {
  parent: CloseoutParent;
  sessions: CloseoutSession[];
}

export function closeoutSnapshotOf(state: CloseoutState): CloseoutSnapshotState {
  return { parent: state.fixture.parent, sessions: state.sessions };
}

/** Restore a state from a persisted snapshot over the
 * parent's fixture, so standings persist across the
 * save/read-back with no silent reset — the load-on-mount
 * leg of the port form reads this record on a fresh load. */
export function closeoutStateFromSnapshot(fixture: CloseoutFixture, snap: CloseoutSnapshotState): CloseoutState {
  return {
    fixture,
    sessions: snap.sessions ?? [],
  };
}

/**
 * The closeout's only write: the parent's record (its
 * sessions, their standings, their follow-ons and
 * send-backs) saved as a snapshot through the persistence
 * contract's sanctioned path, in the parent's MOS
 * namespace. A snapshot from another namespace is refused
 * by the contract, as the trace harness proves at adapter
 * level.
 */
export async function persistCloseout(
  adapter: StorageAdapter,
  state: CloseoutState,
): Promise<StorageSaveResult> {
  const verdict = checkRecordWrite(closeoutWriteDescriptor());
  if (!verdict.ok) {
    return {
      ok: false,
      baseHash: `closeout-parent:${state.fixture.parent.id}`,
      message: verdict.violations.join("; "),
    };
  }
  return saveThroughAdapter<CloseoutSnapshotState>(
    adapter,
    {
      mosId: state.fixture.parent.mosId,
      baseHash: `closeout-parent:${state.fixture.parent.id}`,
      updatedAt: new Date().toISOString(),
      state: closeoutSnapshotOf(state),
    },
    `closeout-${state.fixture.parent.id}`,
  );
}
