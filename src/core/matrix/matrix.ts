/**
 * T17 Priority Matrix (rebase plan step 6, wave 5, lane A5):
 * the matrix is the surface — rows are the served work
 * centres and sections, columns are the five work types
 * (issue support, counts, shortage chase, AWP follow-up,
 * cannibalisation processing); every cell carries its
 * standing number 1 to 4 or its Never standing and its
 * capability standing, and incapable cells are hard-blocked
 * — re-landed on GC4's layer in the round 12 lane L12.5
 * form, as graded at C12 (CONTINUES; all six priced checks
 * PASS; divergences D1 to D3 accepted as declared).
 *
 * The discipline, from the theme record and the C12 verdicts:
 *
 * - Policy replaces dispatch. Standing priorities, authored
 *   once and changed rarely, do the work that per-task
 *   assignment does elsewhere. The matrix's only entry act
 *   is the priced authorship change: one cell re-numbered
 *   (or set to Never) with author and date standing on the
 *   cell and in the version record.
 * - Capability is in the cell. A centre that cannot hold a
 *   work type (no served scope evidence supports it) cannot
 *   be numbered for it: blocked cells carry no number and no
 *   editor, and an attempted change states the ground.
 * - Never is a stated standing, never a blank; a blocked
 *   cell carries no value at all.
 * - The exception read is the matrix in reverse, computed
 *   from served open work only: a column whose high-priority
 *   (priority 1 or 2) work stands open with no capable
 *   numbered centre stands marked as an exception; a column
 *   no centre can hold stands Unstaffable on its head. A
 *   cell change re-states the exception read in the same act
 *   (the act result carries the recomputed read).
 * - The version record is the matrix's history and the
 *   shift hand-off artefact: each cell change standing in
 *   order with author, date, cell, and old and new values.
 *   Nobody records individual assignments — there are none.
 * - The matrix never claims work was done: it states policy
 *   and exceptions, and the work's own surfaces state the
 *   work.
 *
 * Bounds standing on the surface's face, in the contract
 * backlog's terms:
 *
 * - CB-SF2: no assignment, dispatch, or decision act stands
 *   offered anywhere on this surface — no act assigns a
 *   person or a centre to a specific item, and no order,
 *   transfer, accept, proceed, waive, or dispatch act stands
 *   among the matrix's acts. The matrix's only entry act is
 *   the priced authorship change.
 * - D1, carried in C12's accepted form rather than resolved:
 *   capability is computed from served scope evidence, stated
 *   per work type in the fixture composition, not from a
 *   served capability record — no capability record stands
 *   served in either population, so the ground is carried
 *   per blocked cell.
 * - D2, carried in C12's accepted form with its bound stated
 *   here: the matrix's rows and authored cells are a fixture
 *   extract over served scopes — EAF rows GM-1, GM-2,
 *   DCP-F83, VIPIR-L204 kits and the Tool room location
 *   section; Motor Transport rows the HMMWV BII/COEI kit,
 *   the repair parts kit, Maintenance bay 1, and Vehicle
 *   stowage — because the populations serve no work-centre
 *   table and no priority record. The authored records
 *   retire when the programme serves priority records.
 * - D3, carried in C12's accepted form with its caution
 *   stated here: work priority is composed as fixture where
 *   the schema shape carries none — shortfall classes
 *   shipped_zero 1, awaiting_order 2, other classes 3;
 *   count-session and cannibalisation rows composed;
 *   requisitions and AWP holds carry the schema's own
 *   priority field. The exception read consumes only the
 *   unified per-work-type list, and the priority source per
 *   work type stands named on the surface's face.
 *
 * Writes: every write (cell changes, version record
 * appends) lands only through the persistence contract's
 * sanctioned path, saveThroughAdapter
 * (src/core/contracts/persistence.ts), as a snapshot in the
 * population's own MOS namespace. No record write touches a
 * browser-local side store beside the records pack.
 *
 * The data leg is the L12.5 fixture composition over real
 * register rows (src/core/matrix/fixtures.ts): identifiers,
 * names, kit memberships, location scopes, and shortfall
 * standings are taken from the registers of record and
 * asserted by the trace harness (tools/test-matrix-t17.mjs).
 * The Motor Transport register serves no shortfall row (0
 * served): its shortage chase column stands Unstaffable, as
 * does its cannibalisation processing column (no Motor
 * Transport register population stands cannibalised); nothing
 * is manufactured.
 */
import {
  checkRecordWrite,
  saveThroughAdapter,
  type RecordWrite,
} from "../contracts/persistence";
import type { StorageAdapter, StorageSaveResult } from "../../adapters/types";
import { MATRIX_FIXTURES } from "./fixtures";

export { MATRIX_FIXTURES };

export type MatrixPopulation = "eaf" | "motor_t";

export type WorkTypeId = "issue" | "counts" | "shortage" | "awp" | "cannibalisation";

export const WORK_TYPES: readonly { id: WorkTypeId; label: string }[] = [
  { id: "issue", label: "Issue support" },
  { id: "counts", label: "Counts" },
  { id: "shortage", label: "Shortage chase" },
  { id: "awp", label: "AWP follow-up" },
  { id: "cannibalisation", label: "Cannibalisation processing" },
];

export function workTypeLabel(id: WorkTypeId): string {
  return WORK_TYPES.find((t) => t.id === id)?.label ?? id;
}

/** The session author and date standing on every session
 * change, as the round 12 extract carries them: the
 * Maintenance Control persona authors the standing
 * priorities as dated, authored data. */
export const SESSION_AUTHOR = "J. Okafor, Maintenance Control";
export const SESSION_ROLE = "Maintenance Control";
export const SESSION_DATE = "2026-12-20";

export const SF2_BOUND =
  "No assignment, dispatch, or decision act stands offered anywhere on this surface (CB-SF2): no act assigns a person or a centre to a specific item, and no order, transfer, accept, proceed, waive, or dispatch act stands among the matrix's acts. The matrix's only entry act is the priority-authorship cell change.";

export const D1_BOUND =
  "D1 (accepted at C12): capability is computed from served scope evidence per work type, the ground carried per blocked cell; no served capability record exists in either population.";

export const D2_BOUND =
  "D2 (accepted at C12, bound stated): rows and authored cells are a fixture extract over served scopes (EAF: GM-1, GM-2, DCP-F83, VIPIR-L204 kits and the Tool room location section; Motor Transport: HMMWV BII/COEI kit, repair parts kit, Maintenance bay 1, Vehicle stowage); the authored records retire when the programme serves priority records.";

export const D3_BOUND =
  "D3 (accepted at C12, caution stated): work priority is composed as fixture where the schema shape carries none; the exception read consumes only the unified per-work-type list, and the priority source per work type stands named on this surface.";

/** The priority source per work type, named on the face
 * under D3: which shapes carry the schema's own priority
 * field and which carry a composed priority. */
export const PRIORITY_SOURCES: Record<WorkTypeId, string> = {
  issue: "Priority source: requisitions carry the schema's own priority field.",
  counts: "Priority source: count-session priority composed as fixture; the shape carries none (D3).",
  shortage:
    "Priority source: shortfall priority composed as fixture by class: shipped_zero 1, awaiting_order 2, other classes 3 (D3).",
  awp: "Priority source: AWP holds carry the schema's own priority field.",
  cannibalisation:
    "Priority source: cannibalisation priority composed as fixture; the shape carries none (D3).",
};

/** A served work centre or section standing as a matrix row. */
export interface MatrixRow {
  id: string;
  name: string;
  kind: "kit" | "location";
  /** Items standing in the row's served scope, computed from
   * the register by the fixture composition. */
  scopeItems: number;
  /** The register's exact system_or_kit string, for kit rows. */
  kitString: string | null;
  /** The register's location id, for location section rows. */
  locationId: string | null;
}

/** One authored cell: a centre against a work type. A capable
 * cell carries its standing number (1 to 4) or its Never
 * standing (value null, stated as Never, never a blank) with
 * author and date. A blocked cell carries no number and no
 * editor; its ground stands in its place. */
export interface MatrixCell {
  rowId: string;
  workType: WorkTypeId;
  capable: boolean;
  /** The served ground for a blocked cell; null when capable. */
  ground: string | null;
  /** Served open work standing in this cell's scope. */
  openWork: number;
  /** The standing number 1 to 4, or null for the Never standing. */
  value: number | null;
  author: string | null;
  date: string | null;
}

/** One row of served open work: the exception read's input.
 * Shortage rows are the register's real shortfall rows, each
 * scoped to the row its item stands in; the other types'
 * rows stand in schema shapes in the fixture composition. A
 * row naming no centre scope (rowId null) stands unscoped:
 * its item stands in no row's served scope. */
export interface WorkRow {
  id: string;
  workType: WorkTypeId;
  rowId: string | null;
  /** Priority 1 to 4 as the unified list carries it; null
   * where no priority stands stated — rendered not stated,
   * never zero, and never high-priority. */
  priority: number | null;
  state: "open";
  label: string;
  /** The source shape the row stands in, on its face. */
  shape: string;
  itemId: string | null;
}

/** One change standing in the version record: the shift
 * hand-off artefact's row. */
export interface VersionChange {
  seq: number;
  author: string;
  date: string;
  rowId: string;
  workType: WorkTypeId;
  /** The standing before the change: a number, or null for Never. */
  old: number | null;
  new: number | null;
}

export interface MatrixFixture {
  population: MatrixPopulation;
  mosId: string;
  rows: readonly MatrixRow[];
  cells: readonly MatrixCell[];
  work: readonly WorkRow[];
  history: readonly VersionChange[];
  registerCounts: { items: number; shortfalls: number; brands: number; locations: number };
  coverage: {
    registerItems: number;
    shortfallRowsServed: number;
    rowsInExtract: number;
    cellsInExtract: number;
    workRowsInExtract: number;
  };
}

// ------------------------------------------------------------------
// State and standings. Standings derive per cell and per
// column from the fixture's served facts and the session's
// changes only; nothing is inferred from adjacency or from a
// centre's other work types.
// ------------------------------------------------------------------

export interface MatrixState {
  fixture: MatrixFixture;
  /** Cells as they stand, keyed rowId:workType. Seeded from
   * the fixture's authored cells; the change act moves them. */
  cells: Record<string, MatrixCell>;
  /** The version record as it stands: the seeded changes with
   * session changes appended in order. */
  history: VersionChange[];
}

function cellKey(rowId: string, workType: WorkTypeId): string {
  return `${rowId}:${workType}`;
}

export function initialMatrixState(fixture: MatrixFixture): MatrixState {
  const cells: Record<string, MatrixCell> = {};
  for (const cell of fixture.cells) cells[cellKey(cell.rowId, cell.workType)] = cell;
  return { fixture, cells, history: [...fixture.history] };
}

export function cellOf(state: MatrixState, rowId: string, workType: WorkTypeId): MatrixCell {
  const cell = state.cells[cellKey(rowId, workType)];
  if (!cell) throw new Error(`no cell stands for ${rowId} / ${workType}`);
  return cell;
}

export function rowOf(fixture: MatrixFixture, rowId: string): MatrixRow {
  const row = fixture.rows.find((r) => r.id === rowId);
  if (!row) throw new Error(`unknown row ${rowId}`);
  return row;
}

/** A cell's standing as it renders: its number, its Never
 * standing stated as Never, or Blocked. No blank stands
 * anywhere as a value. */
export function cellStandingLabel(cell: MatrixCell): string {
  if (!cell.capable) return "Blocked";
  return cell.value === null ? "Never" : String(cell.value);
}

/** A standing value as the version record states it. */
export function standingValueLabel(value: number | null): string {
  return value === null ? "Never" : String(value);
}

export type ColumnStanding = "staffed" | "exception" | "unstaffable";

export const COLUMN_STANDING_LABEL: Record<ColumnStanding, string> = {
  staffed: "Staffed",
  exception: "Exception",
  unstaffable: "Unstaffable",
};

/** High-priority served work: priority 1 or 2 standing open.
 * A row whose priority stands unstated is never
 * high-priority. */
export function isHighPriority(work: WorkRow): boolean {
  return work.state === "open" && work.priority !== null && work.priority <= 2;
}

/** The served open work standing in a column, in the
 * fixture's order: the exception read's served work, opened
 * in place from the column head. */
export function columnWork(state: MatrixState, workType: WorkTypeId): WorkRow[] {
  return state.fixture.work.filter((w) => w.workType === workType && w.state === "open");
}

/** The exception read for one column, computed from served
 * open work and the standing cells: Unstaffable where no
 * centre can hold the work type; Exception where
 * high-priority work stands open with no capable numbered
 * centre; Staffed otherwise. */
export function columnStanding(state: MatrixState, workType: WorkTypeId): ColumnStanding {
  const capable = state.fixture.rows
    .map((r) => cellOf(state, r.id, workType))
    .filter((c) => c.capable);
  if (capable.length === 0) return "unstaffable";
  const highOpen = columnWork(state, workType).some(isHighPriority);
  if (highOpen && !capable.some((c) => c.value !== null)) return "exception";
  return "staffed";
}

/** The whole exception read: every column's standing,
 * recomputed from the served state. */
export function exceptionRead(
  state: MatrixState,
): Record<WorkTypeId, ColumnStanding> {
  const read = {} as Record<WorkTypeId, ColumnStanding>;
  for (const t of WORK_TYPES) read[t.id] = columnStanding(state, t.id);
  return read;
}

/** The marked columns: those standing Exception. */
export function markedColumns(state: MatrixState): WorkTypeId[] {
  const read = exceptionRead(state);
  return WORK_TYPES.map((t) => t.id).filter((id) => read[id] === "exception");
}

/** The columns no centre can hold, standing Unstaffable. */
export function unstaffableColumns(state: MatrixState): WorkTypeId[] {
  const read = exceptionRead(state);
  return WORK_TYPES.map((t) => t.id).filter((id) => read[id] === "unstaffable");
}

// ------------------------------------------------------------------
// Acts. The matrix's only entry act is the authorship change;
// every act is a pure transition and the surface persists the
// resulting state through persistMatrix below.
// ------------------------------------------------------------------

export interface RestatedRead {
  standings: Record<WorkTypeId, ColumnStanding>;
  marked: WorkTypeId[];
  unstaffable: WorkTypeId[];
}

export interface ActResult {
  state: MatrixState;
  refusal: string | null;
  /** The exception read re-stated in the same act as a cell
   * change, recomputed from the moved state; null for
   * refusals. */
  restated: RestatedRead | null;
}

function refusal(state: MatrixState, ground: string): ActResult {
  return { state, refusal: ground, restated: null };
}

function restate(state: MatrixState): RestatedRead {
  return {
    standings: exceptionRead(state),
    marked: markedColumns(state),
    unstaffable: unstaffableColumns(state),
  };
}

/** The priced authorship change: one cell re-numbered (1 to
 * 4) or set to its Never standing (value null), by the
 * session author on the session date. The change stands with
 * author and date on the cell and as the version record's
 * last row, and the exception read re-states in the same
 * act. A blocked cell takes no number: the attempt is
 * refused with the cell's served ground. A change to the
 * standing the cell already carries is refused. */
export function changeCell(
  state: MatrixState,
  rowId: string,
  workType: WorkTypeId,
  value: number | null,
  actor: string,
  date: string,
): ActResult {
  if (actor !== SESSION_AUTHOR) {
    return refusal(
      state,
      `A cell change stands for the session author, ${SESSION_AUTHOR}; ${actor} holds no authorship act`,
    );
  }
  const cell = state.cells[cellKey(rowId, workType)];
  if (!cell) return refusal(state, `No cell stands for ${rowId} / ${workType} in this population`);
  if (!cell.capable) {
    return refusal(state, cell.ground ?? `${rowId} cannot hold ${workTypeLabel(workType)}`);
  }
  if (value !== null && (!Number.isInteger(value) || value < 1 || value > 4)) {
    return refusal(state, "A standing is a number 1 to 4, or Never");
  }
  if (value === cell.value) {
    return refusal(
      state,
      `${rowOf(state.fixture, rowId).name} / ${workTypeLabel(workType)} already stands ${standingValueLabel(cell.value)}`,
    );
  }
  const nextCell: MatrixCell = { ...cell, value, author: actor, date };
  const change: VersionChange = {
    seq: state.history.length + 1,
    author: actor,
    date,
    rowId,
    workType,
    old: cell.value,
    new: value,
  };
  const next: MatrixState = {
    ...state,
    cells: { ...state.cells, [cellKey(rowId, workType)]: nextCell },
    history: [...state.history, change],
  };
  return { state: next, refusal: null, restated: restate(next) };
}

// ------------------------------------------------------------------
// Persistence: the sanctioned write path only.
// ------------------------------------------------------------------

export function matrixWriteDescriptor(): RecordWrite {
  return {
    act: "priority matrix cell change record",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export interface MatrixSnapshotState {
  population: MatrixPopulation;
  cells: Record<string, MatrixCell>;
  history: VersionChange[];
}

export function matrixSnapshotOf(state: MatrixState): MatrixSnapshotState {
  return { population: state.fixture.population, cells: state.cells, history: state.history };
}

/** Restore a state from a persisted snapshot over the
 * population's fixture, so standings persist across the
 * save/read-back with no silent reset — the load-on-mount
 * leg of the port form reads this record on a fresh load. */
export function matrixStateFromSnapshot(fixture: MatrixFixture, snap: MatrixSnapshotState): MatrixState {
  return {
    fixture,
    cells: snap.cells ?? {},
    history: snap.history ?? [],
  };
}

/**
 * The matrix surface's only write: the matrix record (the
 * standing cells and the version record) saved as a snapshot
 * through the persistence contract's sanctioned path, in the
 * population's MOS namespace. A snapshot from another
 * namespace is refused by the contract, as the trace harness
 * proves at adapter level.
 */
export async function persistMatrix(
  adapter: StorageAdapter,
  state: MatrixState,
): Promise<StorageSaveResult> {
  const verdict = checkRecordWrite(matrixWriteDescriptor());
  if (!verdict.ok) {
    return {
      ok: false,
      baseHash: `matrix-population:${state.fixture.population}`,
      message: verdict.violations.join("; "),
    };
  }
  return saveThroughAdapter<MatrixSnapshotState>(
    adapter,
    {
      mosId: state.fixture.mosId,
      baseHash: `matrix-population:${state.fixture.population}`,
      updatedAt: new Date().toISOString(),
      state: matrixSnapshotOf(state),
    },
    `matrix-${state.fixture.population}`,
  );
}
