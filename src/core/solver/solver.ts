/**
 * T19 Loadout Solver (round 14, lane L14.1): the priced goal
 * as the surface — one procedure's kit stated as constraints
 * (must-include lines, acceptable substitutes, locked
 * holders), with ranked candidate sets standing beside the
 * constraint entry. The solver searches served on-hand
 * standings across both populations; the register itself is
 * never browsed here, it exists only as the space searched.
 *
 * The discipline, from the theme record:
 *
 * - Candidates are whole sets only. Nothing is proposed item
 *   by item; a set stands or falls as a set, with its totals
 *   and its gaps on its face.
 * - An item whose count the register does not state stands
 *   excluded from proposals and listed as unverifiable,
 *   never treated as zero and never as available.
 * - Locking a line or excluding a source regenerates the
 *   candidate space in the same act; the regeneration is the
 *   feedback, and it visibly answers the standing constraints.
 * - Where no complete kit exists under the standing
 *   constraints, the solver stands a least-broken set with
 *   its exact gaps named on its face (the lines and
 *   quantities the served standings cannot supply).
 * - A whole-set trade is shown whole: a proposal drawing an
 *   item from another kit names the cost on that kit on its
 *   face, as a property of the set.
 * - Applying a chosen set records Maintenance Control's
 *   dated, authored decision in this surface's record form
 *   (the cannibalisation form) and moves no stock: no act in
 *   this module changes a served standing, and the candidate
 *   space after a decision is the candidate space before it.
 *
 * Bounds standing on the surface's face, in the contract
 * backlog's terms:
 *
 * - CB-SF2: the decision recorded here is this surface's
 *   record, not a served decision act. Decide is scored
 *   against CB-SF2 in the amended form (the decision standing
 *   as a dated, authored record on this surface) and in the
 *   as-stated form (a decision act served through the
 *   StorageAdapter into the records pack) separately: the
 *   as-stated form stands NOT MET on this base, no served
 *   decision act stands or is implied, and no as-stated act
 *   is invented. The record written here lands through the
 *   persistence contract's sanctioned path
 *   (checkRecordWrite, then saveThroughAdapter, under this
 *   surface's own namespace) as the surface's snapshot
 *   record, in the amended form's terms.
 *
 * The priced goal stands in fixture form like T10's: a
 * fixture composition over real register rows, stated on the
 * face. The EAF goal is the DCP-F83 soil testing procedure's
 * kit: its lines' required quantities stand as the register's
 * KIT-DCP-F83 rows state them where the register states them,
 * and its sources are the register's counted DCP kit cases
 * (5301 and 5103) whose rows state on-hand counts, beside the
 * KIT-DCP-F83 rows themselves, whose counts the register does
 * not state (unverifiable). The Motor Transport goal is a
 * fixture composition over the step-3 pack register's
 * HMMWV M998 series rows in this tree: that register states
 * required quantities and no on-hand count for any row, so
 * every Motor Transport source stands unverifiable and no
 * candidate stands on that population — the solver states
 * the least-broken set with its full gaps rather than
 * manufacturing standings the register does not serve.
 *
 * Writes: the decision record lands only through the
 * persistence contract's sanctioned path, saveThroughAdapter
 * (src/core/contracts/persistence.ts), as a snapshot in the
 * population's own MOS namespace. No record write touches a
 * browser-local side store beside the records pack.
 */
import {
  checkRecordWrite,
  saveThroughAdapter,
  type RecordWrite,
} from "../contracts/persistence";
import type { StorageAdapter, StorageSaveResult } from "../../adapters/types";

export type SolverPopulation = "eaf" | "motor_t";

/** The persona who states the goal and steers it: the Work
 * Center Supervisor states constraints and judges sets. */
export const SUPERVISOR = "Work Center Supervisor";
/** The persona whose decision applying a set records:
 * Maintenance Control (theme record, commitment 5). */
export const MAINTENANCE_CONTROL = "Maintenance Control";

export const SF2_BOUND =
  "CB-SF2 bound: the decision recorded on this surface is the surface's record, not a served decision act — no served decision act (order, transfer, accept) stands or is implied on this build. Decide scores against CB-SF2 in the amended form (a dated, authored decision record on this surface) and in the as-stated form (a served decision act) separately; the as-stated form stands NOT MET, and no as-stated act is invented.";

export const NO_MOVEMENT_BOUND =
  "Applying a set records the decision and moves no stock: the items move on the surfaces that serve movement, and this surface moves nothing.";

export interface ItemProvenance {
  basisClass: string;
  verificationStatus: string;
  settledBy: string;
  sourceRef: string;
}

/** One register row standing as a possible source for a goal
 * line: the item as another holder holds it. */
export interface SolverSource {
  /** The register row's own identifier. */
  sourceId: string;
  itemName: string;
  partNumber: string | null;
  /** The holder the register states for the row: the kit or
   * place the item stands in. */
  holder: string;
  /** The register's stated on-hand count; null where the
   * register states none — not stated, never zero, and the
   * source stands unverifiable. */
  onHand: number | null;
  provenance: ItemProvenance;
}

export interface GoalLine {
  lineId: string;
  itemName: string;
  partNumber: string | null;
  /** The goal's stated required quantity for the line: the
   * constraint the Supervisor states. */
  required: number;
  /** Every register row that can supply this line, the named
   * item and its acceptable substitutes standing together:
   * rows sharing the line's part number are the same item in
   * another holder; a row standing as a named substitute
   * carries its own part number and is marked as one. */
  sources: readonly SolverSource[];
}

export interface OtherKitLine {
  partNumber: string | null;
  itemName: string;
  /** The kit's own stated requirement for the line. */
  required: number;
  /** The register rows of this kit that supply the line. */
  sourceIds: readonly string[];
}

export interface OtherKit {
  kitId: string;
  title: string;
  lines: readonly OtherKitLine[];
}

export interface SolverGoal {
  id: string;
  population: SolverPopulation;
  mosId: string;
  title: string;
  procedureRef: string | null;
  /** The fixture composition, stated on the goal's face. */
  composition: string;
  lines: readonly GoalLine[];
  otherKits: readonly OtherKit[];
}

export interface SolverFixture {
  population: SolverPopulation;
  mosId: string;
  goal: SolverGoal;
}

// ------------------------------------------------------------------
// Fixture composition over real register rows, in the T10 form.
// ------------------------------------------------------------------

const DCP_SETTLED = "Unit inventory sheets and AESR 4790/27A records (§1B)";
const DCP_SOURCE = "Lane F batch 2 §7; DCP_Inventory_Sheet.docx";
const KIT_SETTLED = "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)";
const KIT_SOURCE = "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json";

function counted(
  sourceId: string,
  itemName: string,
  partNumber: string,
  holder: string,
  onHand: number,
): SolverSource {
  return {
    sourceId,
    itemName,
    partNumber,
    holder,
    onHand,
    provenance: {
      basisClass: "held",
      verificationStatus: "provisional",
      settledBy: DCP_SETTLED,
      sourceRef: DCP_SOURCE,
    },
  };
}

function unstated(
  sourceId: string,
  itemName: string,
  partNumber: string,
  holder: string,
): SolverSource {
  return {
    sourceId,
    itemName,
    partNumber,
    holder,
    onHand: null,
    provenance: {
      basisClass: "held",
      verificationStatus: "provisional",
      settledBy: KIT_SETTLED,
      sourceRef: KIT_SOURCE,
    },
  };
}

const CASE_5301 = "DCP kit case 5301";
const CASE_5103 = "DCP kit case 5103";
const KIT_HOLDER = "DCP-F83 kit (Pelican 1720 case)";

const EAF_GOAL: SolverGoal = {
  id: "GOAL-FIX-EAF-1",
  population: "eaf",
  mosId: "EAF-7011",
  title: "DCP-F83 soil testing kit for the procedure",
  procedureRef: "DCP-F83 soil testing procedure",
  composition:
    "Fixture composition over real register rows: the goal's lines are the DCP-F83 kit's members, their required quantities stated as the register's KIT-DCP-F83 rows state them (hammer 1, handle 2, hex key 1, pin 4) and, for the two lines the kit rows state no quantity for, as the goal states them (hardened point 2, vertical scale 1). The sources are the register's counted rows for DCP kit cases 5301 and 5103, whose on-hand counts the register states, beside the KIT-DCP-F83 rows themselves, whose counts the register does not state.",
  lines: [
    {
      lineId: "L1",
      itemName: "Dual-Mass Hammer, 17.6-pound",
      partNumber: "K200",
      required: 1,
      sources: [
        counted("ITM-01639", "Dual-Mass Hammer, 17.6-pound", "K200", CASE_5301, 1),
        counted("ITM-01654", "Dual-Mass Hammer, 17.6-pound", "K200", CASE_5103, 1),
        unstated("ITM-00747", "Dual-Mass Hammer, 17.6-pound", "K200", KIT_HOLDER),
      ],
    },
    {
      lineId: "L2",
      itemName: "Handle",
      partNumber: "K102",
      required: 2,
      sources: [
        counted("ITM-01644", "Handle", "K102", CASE_5301, 2),
        counted("ITM-01659", "Handle", "K102", CASE_5103, 2),
        unstated("ITM-00748", "Handle", "K102", KIT_HOLDER),
      ],
    },
    {
      lineId: "L3",
      itemName: "Quick-Connect Pin with Clip",
      partNumber: "K450",
      required: 4,
      sources: [
        counted("ITM-01648", "Quick-Connect Pin with Clip", "K450", CASE_5301, 3),
        counted("ITM-01662", "Quick-Connect Pin with Clip", "K450", CASE_5103, 3),
        unstated("ITM-00755", "Quick-Connect Pin with Clip", "K450", KIT_HOLDER),
      ],
    },
    {
      lineId: "L4",
      itemName: "Ball Ended Hex Key 4-inch",
      partNumber: "4218.420",
      required: 1,
      sources: [
        counted("ITM-01646", "Ball Ended Hex Key 4-inch", "4218.420", CASE_5301, 1),
        counted("ITM-01661", "Ball Ended Hex Key 4-inch", "4218.420", CASE_5103, 1),
        unstated("ITM-00751", "Ball Ended Hex Key 4-inch", "4218.420", KIT_HOLDER),
      ],
    },
    {
      lineId: "L5",
      itemName: "Hardened Point with Flats",
      partNumber: "K700",
      required: 2,
      sources: [
        counted("ITM-01649", "Hardened Point with Flats", "K700", CASE_5301, 2),
        counted("ITM-01663", "Hardened Point with Flats", "K700", CASE_5103, 2),
      ],
    },
    {
      lineId: "L6",
      itemName: "Vertical Scale, 40-inch",
      partNumber: "K500",
      required: 1,
      sources: [
        counted("ITM-01640", "Vertical Scale, 40-inch", "K500", CASE_5301, 1),
        counted("ITM-01655", "Vertical Scale, 40-inch", "K500", CASE_5103, 1),
      ],
    },
  ],
  otherKits: [
    {
      kitId: "KIT-CASE-5301",
      title: "DCP kit case 5301",
      lines: [
        { partNumber: "K200", itemName: "Dual-Mass Hammer, 17.6-pound", required: 1, sourceIds: ["ITM-01639"] },
        { partNumber: "K102", itemName: "Handle", required: 2, sourceIds: ["ITM-01644"] },
        { partNumber: "K450", itemName: "Quick-Connect Pin with Clip", required: 4, sourceIds: ["ITM-01648"] },
        { partNumber: "4218.420", itemName: "Ball Ended Hex Key 4-inch", required: 1, sourceIds: ["ITM-01646"] },
        { partNumber: "K700", itemName: "Hardened Point with Flats", required: 2, sourceIds: ["ITM-01649"] },
        { partNumber: "K500", itemName: "Vertical Scale, 40-inch", required: 1, sourceIds: ["ITM-01640"] },
      ],
    },
    {
      kitId: "KIT-CASE-5103",
      title: "DCP kit case 5103",
      lines: [
        { partNumber: "K200", itemName: "Dual-Mass Hammer, 17.6-pound", required: 1, sourceIds: ["ITM-01654"] },
        { partNumber: "K102", itemName: "Handle", required: 2, sourceIds: ["ITM-01659"] },
        { partNumber: "K450", itemName: "Quick-Connect Pin with Clip", required: 4, sourceIds: ["ITM-01662"] },
        { partNumber: "4218.420", itemName: "Ball Ended Hex Key 4-inch", required: 1, sourceIds: ["ITM-01661"] },
        { partNumber: "K700", itemName: "Hardened Point with Flats", required: 2, sourceIds: ["ITM-01663"] },
        { partNumber: "K500", itemName: "Vertical Scale, 40-inch", required: 1, sourceIds: ["ITM-01655"] },
      ],
    },
  ],
};

const MT_SETTLED = "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)";
const MT_SOURCE = "TM 9-2320-280-24P (public)";

function mtSource(sourceId: string, itemName: string, partNumber: string): SolverSource {
  return {
    sourceId,
    itemName,
    partNumber,
    holder: "HMMWV M998 series — TM 9-2320-280-24P",
    onHand: null,
    provenance: {
      basisClass: "documented",
      verificationStatus: "provisional",
      settledBy: MT_SETTLED,
      sourceRef: MT_SOURCE,
    },
  };
}

const MT_GOAL: SolverGoal = {
  id: "GOAL-FIX-MT-1",
  population: "motor_t",
  mosId: "MOTOR-T-3521-3531",
  title: "HMMWV M998 front suspension hardware kit for the procedure",
  procedureRef: "TM 9-2320-280-24P, HMMWV M998 series",
  composition:
    "Fixture composition over real register rows in the step-3 Motor Transport pack register in this tree: three HMMWV M998 series repair-parts rows, their required quantities stated as the register states them (cap screw 6, flat washer 16, self-locking nut 8). The register states no on-hand count for any Motor Transport row, so every source stands unverifiable on this population and no candidate is manufactured.",
  lines: [
    {
      lineId: "L1",
      itemName: "SCREW,CAP,HEXAGON HEAD",
      partNumber: "B1821BH075C475N",
      required: 6,
      sources: [mtSource("MT-00003", "SCREW,CAP,HEXAGON HEAD", "B1821BH075C475N")],
    },
    {
      lineId: "L2",
      itemName: "WASHER,FLAT",
      partNumber: "2436168",
      required: 16,
      sources: [mtSource("MT-00004", "WASHER,FLAT", "2436168")],
    },
    {
      lineId: "L3",
      itemName: "NUT,SELF-LOCKING,HEXAGON",
      partNumber: "MS51943-45",
      required: 8,
      sources: [mtSource("MT-00005", "NUT,SELF-LOCKING,HEXAGON", "MS51943-45")],
    },
  ],
  otherKits: [],
};

export const SOLVER_FIXTURES: Record<SolverPopulation, SolverFixture> = {
  eaf: { population: "eaf", mosId: "EAF-7011", goal: EAF_GOAL },
  motor_t: { population: "motor_t", mosId: "MOTOR-T-3521-3531", goal: MT_GOAL },
};

// ------------------------------------------------------------------
// The unverifiable list: every source excluded for an unstated
// count, with its ground, standing beside the candidates.
// ------------------------------------------------------------------

export interface UnverifiableEntry {
  sourceId: string;
  itemName: string;
  partNumber: string | null;
  holder: string;
  lineId: string;
  ground: string;
}

export function unverifiableList(goal: SolverGoal): UnverifiableEntry[] {
  const out: UnverifiableEntry[] = [];
  for (const line of goal.lines) {
    for (const s of line.sources) {
      if (s.onHand === null) {
        out.push({
          sourceId: s.sourceId,
          itemName: s.itemName,
          partNumber: s.partNumber,
          holder: s.holder,
          lineId: line.lineId,
          ground: "count not stated in the register (items.qty_on_hand blank); excluded from proposals, never treated as zero",
        });
      }
    }
  }
  return out;
}

// ------------------------------------------------------------------
// Constraints and the solver. A solve is a pure function of the
// goal and the standing constraints: steering regenerates by
// re-solving, in the same act.
// ------------------------------------------------------------------

export interface SolverConstraints {
  /** lineId to the sourceId locked as that line's holder. */
  locked: Readonly<Record<string, string>>;
  /** Source ids excluded from the candidate space. */
  excludedSources: readonly string[];
  /** Holders excluded from the candidate space. */
  excludedHolders: readonly string[];
}

export const EMPTY_CONSTRAINTS: SolverConstraints = {
  locked: {},
  excludedSources: [],
  excludedHolders: [],
};

export interface CandidateDraw {
  sourceId: string;
  holder: string;
  qty: number;
}

export interface CandidateLine {
  lineId: string;
  draws: readonly CandidateDraw[];
  drawn: number;
  /** Quantity the served standings cannot supply for this
   * line under the standing constraints; 0 on a complete
   * line. */
  missing: number;
}

export interface TradeCost {
  kitId: string;
  kitTitle: string;
  itemName: string;
  partNumber: string | null;
  /** The kit's missing quantity on the line before the draw. */
  missingBefore: number;
  /** The kit's missing quantity on the line after the draw:
   * the cost, in the kit's own terms ("drops to missing-N"). */
  missingAfter: number;
  drawn: number;
}

export interface CandidateSet {
  id: string;
  lines: readonly CandidateLine[];
  complete: boolean;
  /** Totals on the set's face. */
  totals: {
    linesComplete: number;
    linesTotal: number;
    unitsDrawn: number;
    unitsRequired: number;
    unitsMissing: number;
    distinctHolders: number;
  };
  gaps: readonly { lineId: string; itemName: string; missing: number }[];
  trades: readonly TradeCost[];
}

function eligibleSources(line: GoalLine, c: SolverConstraints): SolverSource[] {
  const lockedId = c.locked[line.lineId];
  return line.sources.filter((s) => {
    if (s.onHand === null) return false;
    if (lockedId && s.sourceId !== lockedId) return false;
    if (c.excludedSources.includes(s.sourceId)) return false;
    if (c.excludedHolders.includes(s.holder)) return false;
    return true;
  });
}

/** Per-line allocation options: distinct mixes of eligible
 * sources supplying the line, best incarnation first (fewest
 * sources, then register order). Where the eligible standings
 * cannot supply the line whole, the single option is the
 * maximal draw, and the line's gap stands on it. */
function lineOptions(line: GoalLine, c: SolverConstraints): CandidateDraw[][] {
  const eligible = eligibleSources(line, c);
  const total = eligible.reduce((n, s) => n + (s.onHand ?? 0), 0);
  if (total < line.required) {
    return [
      eligible
        .filter((s) => (s.onHand ?? 0) > 0)
        .map((s) => ({ sourceId: s.sourceId, holder: s.holder, qty: s.onHand ?? 0 })),
    ];
  }
  const options: CandidateDraw[][] = [];
  const seen = new Set<string>();
  // Rotations: start the fill at each eligible source in turn,
  // then fill in register order. Each rotation yields one
  // distinct mix; duplicates collapse.
  for (let start = 0; start < eligible.length; start++) {
    const order = [...eligible.slice(start), ...eligible.slice(0, start)];
    let remaining = line.required;
    const draws: CandidateDraw[] = [];
    for (const s of order) {
      if (remaining <= 0) break;
      const take = Math.min(remaining, s.onHand ?? 0);
      if (take > 0) {
        draws.push({ sourceId: s.sourceId, holder: s.holder, qty: take });
        remaining -= take;
      }
    }
    if (remaining === 0) {
      const key = draws.map((d) => `${d.sourceId}:${d.qty}`).join(",");
      if (!seen.has(key)) {
        seen.add(key);
        options.push(draws);
      }
    }
  }
  return options;
}

function tradeCosts(goal: SolverGoal, lines: readonly CandidateLine[]): TradeCost[] {
  const drawnBySource = new Map<string, number>();
  for (const line of lines) {
    for (const d of line.draws) drawnBySource.set(d.sourceId, (drawnBySource.get(d.sourceId) ?? 0) + d.qty);
  }
  const sourceById = new Map<string, SolverSource>();
  for (const line of goal.lines) for (const s of line.sources) sourceById.set(s.sourceId, s);
  const costs: TradeCost[] = [];
  for (const kit of goal.otherKits) {
    for (const kitLine of kit.lines) {
      const drawn = kitLine.sourceIds.reduce((n, id) => n + (drawnBySource.get(id) ?? 0), 0);
      if (drawn === 0) continue;
      const held = kitLine.sourceIds.reduce((n, id) => n + (sourceById.get(id)?.onHand ?? 0), 0);
      const missingBefore = Math.max(0, kitLine.required - held);
      const missingAfter = Math.max(0, kitLine.required - (held - drawn));
      costs.push({
        kitId: kit.kitId,
        kitTitle: kit.title,
        itemName: kitLine.itemName,
        partNumber: kitLine.partNumber,
        missingBefore,
        missingAfter,
        drawn,
      });
    }
  }
  return costs;
}

function buildCandidate(goal: SolverGoal, picked: CandidateDraw[][]): CandidateSet {
  const lines: CandidateLine[] = goal.lines.map((line, i) => {
    const draws = picked[i] ?? [];
    const drawn = draws.reduce((n, d) => n + d.qty, 0);
    return { lineId: line.lineId, draws, drawn, missing: Math.max(0, line.required - drawn) };
  });
  const gaps = lines
    .filter((l) => l.missing > 0)
    .map((l) => ({
      lineId: l.lineId,
      itemName: goal.lines.find((g) => g.lineId === l.lineId)!.itemName,
      missing: l.missing,
    }));
  const holders = new Set<string>();
  for (const l of lines) for (const d of l.draws) holders.add(d.holder);
  return {
    id: "",
    lines,
    complete: gaps.length === 0,
    totals: {
      linesComplete: lines.filter((l) => l.missing === 0).length,
      linesTotal: lines.length,
      unitsDrawn: lines.reduce((n, l) => n + l.drawn, 0),
      unitsRequired: goal.lines.reduce((n, l) => n + l.required, 0),
      unitsMissing: gaps.reduce((n, g) => n + g.missing, 0),
      distinctHolders: holders.size,
    },
    gaps,
    trades: tradeCosts(goal, lines),
  };
}

const MAX_CANDIDATES = 6;

/**
 * The solver run, on demand against the standing constraints.
 * Complete sets rank first (fewest holders, then fewest trade
 * lines, then register order of the mixes); where no complete
 * set exists, the single least-broken set stands — the maximal
 * draw under the constraints, its gaps exact. Whole sets
 * only: the result is a list of sets, never of items.
 */
export function solve(goal: SolverGoal, constraints: SolverConstraints): CandidateSet[] {
  const perLine = goal.lines.map((line) => lineOptions(line, constraints));
  const combos: CandidateDraw[][][] = [];
  const walk = (i: number, acc: CandidateDraw[][]) => {
    if (combos.length >= 512) return;
    if (i === perLine.length) {
      combos.push([...acc]);
      return;
    }
    for (const opt of perLine[i]) {
      acc.push(opt);
      walk(i + 1, acc);
      acc.pop();
    }
  };
  walk(0, []);
  const sets = combos.map((picked) => buildCandidate(goal, picked));
  const complete = sets.filter((s) => s.complete);
  const pool = complete.length > 0 ? complete : sets;
  pool.sort(
    (a, b) =>
      a.totals.unitsMissing - b.totals.unitsMissing ||
      a.totals.distinctHolders - b.totals.distinctHolders ||
      a.trades.length - b.trades.length ||
      a.id.localeCompare(b.id),
  );
  const seen = new Set<string>();
  const ranked: CandidateSet[] = [];
  for (const s of pool) {
    const key = JSON.stringify(s.lines.map((l) => l.draws));
    if (seen.has(key)) continue;
    seen.add(key);
    ranked.push({ ...s, id: `SET-${ranked.length + 1}` });
    if (ranked.length >= MAX_CANDIDATES) break;
  }
  return ranked;
}

// ------------------------------------------------------------------
// State and acts. Steering acts move the constraints and the
// candidate space regenerates in the same act (the port
// re-solves on the new constraints). The one record act is
// Maintenance Control's decision on a chosen set.
// ------------------------------------------------------------------

export interface DecisionRecord {
  id: string;
  goalId: string;
  candidateId: string;
  /** The decision's date, stated by the act (ISO date). */
  date: string;
  author: string;
  /** The chosen set whole, as it stood when chosen. */
  lines: readonly { lineId: string; itemName: string; draws: readonly CandidateDraw[] }[];
  trades: readonly TradeCost[];
  complete: boolean;
  gaps: readonly { lineId: string; itemName: string; missing: number }[];
}

export interface SolverState {
  fixture: SolverFixture;
  constraints: SolverConstraints;
  decisions: readonly DecisionRecord[];
}

export function initialSolverState(fixture: SolverFixture): SolverState {
  return { fixture, constraints: EMPTY_CONSTRAINTS, decisions: [] };
}

export interface ActResult {
  state: SolverState;
  refusal: string | null;
}

function refusal(state: SolverState, ground: string): ActResult {
  return { state, refusal: ground };
}

export function lockHolder(
  state: SolverState,
  lineId: string,
  sourceId: string,
  actor: string,
): ActResult {
  if (actor !== SUPERVISOR) {
    return refusal(state, `Steering the solver stands for the ${SUPERVISOR}; ${actor} holds no steering act on it`);
  }
  const line = state.fixture.goal.lines.find((l) => l.lineId === lineId);
  if (!line) return refusal(state, `No goal line ${lineId} stands on this goal`);
  const source = line.sources.find((s) => s.sourceId === sourceId);
  if (!source) return refusal(state, `${sourceId} is not a source for line ${lineId}`);
  if (source.onHand === null) {
    return refusal(state, `${sourceId} stands unverifiable (count not stated); it cannot be locked as a holder`);
  }
  return {
    state: {
      ...state,
      constraints: { ...state.constraints, locked: { ...state.constraints.locked, [lineId]: sourceId } },
    },
    refusal: null,
  };
}

export function unlockLine(state: SolverState, lineId: string, actor: string): ActResult {
  if (actor !== SUPERVISOR) {
    return refusal(state, `Steering the solver stands for the ${SUPERVISOR}; ${actor} holds no steering act on it`);
  }
  const locked = { ...state.constraints.locked };
  delete locked[lineId];
  return { state: { ...state, constraints: { ...state.constraints, locked } }, refusal: null };
}

export function setSourceExcluded(
  state: SolverState,
  sourceId: string,
  excluded: boolean,
  actor: string,
): ActResult {
  if (actor !== SUPERVISOR) {
    return refusal(state, `Steering the solver stands for the ${SUPERVISOR}; ${actor} holds no steering act on it`);
  }
  const known = state.fixture.goal.lines.some((l) => l.sources.some((s) => s.sourceId === sourceId));
  if (!known) return refusal(state, `${sourceId} is not a source on this goal`);
  const set = new Set(state.constraints.excludedSources);
  if (excluded) set.add(sourceId);
  else set.delete(sourceId);
  return {
    state: { ...state, constraints: { ...state.constraints, excludedSources: [...set] } },
    refusal: null,
  };
}

export function setHolderExcluded(
  state: SolverState,
  holder: string,
  excluded: boolean,
  actor: string,
): ActResult {
  if (actor !== SUPERVISOR) {
    return refusal(state, `Steering the solver stands for the ${SUPERVISOR}; ${actor} holds no steering act on it`);
  }
  const known = state.fixture.goal.lines.some((l) => l.sources.some((s) => s.holder === holder));
  if (!known) return refusal(state, `${holder} holds no source on this goal`);
  const set = new Set(state.constraints.excludedHolders);
  if (excluded) set.add(holder);
  else set.delete(holder);
  return {
    state: { ...state, constraints: { ...state.constraints, excludedHolders: [...set] } },
    refusal: null,
  };
}

/**
 * Weighted interaction 3's act: applying a chosen set records
 * Maintenance Control's dated, authored decision in this
 * surface's record form (the cannibalisation form: the set
 * whole, its trades standing on the record) and moves no
 * stock. The candidate must stand in the candidate space the
 * standing constraints currently produce. The decision is
 * this surface's record under the CB-SF2 bound stated on the
 * face; no served decision act stands or is implied.
 */
export function applyCandidate(
  state: SolverState,
  candidateId: string,
  author: string,
  date: string,
): ActResult {
  if (author !== MAINTENANCE_CONTROL) {
    return refusal(
      state,
      `Applying a set records ${MAINTENANCE_CONTROL}'s decision; ${author} holds no decision act on this surface`,
    );
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return refusal(state, "A decision stands dated (ISO date); no date was stated");
  }
  const candidate = solve(state.fixture.goal, state.constraints).find((s) => s.id === candidateId);
  if (!candidate) {
    return refusal(state, `No set ${candidateId} stands in the candidate space the standing constraints produce`);
  }
  const record: DecisionRecord = {
    id: `DEC-${state.fixture.population.toUpperCase()}-${state.decisions.length + 1}`,
    goalId: state.fixture.goal.id,
    candidateId,
    date,
    author,
    lines: candidate.lines.map((l) => ({
      lineId: l.lineId,
      itemName: state.fixture.goal.lines.find((g) => g.lineId === l.lineId)!.itemName,
      draws: l.draws,
    })),
    trades: candidate.trades,
    complete: candidate.complete,
    gaps: candidate.gaps,
  };
  return { state: { ...state, decisions: [...state.decisions, record] }, refusal: null };
}

// ------------------------------------------------------------------
// Persistence: the sanctioned write path only.
// ------------------------------------------------------------------

export function solverWriteDescriptor(): RecordWrite {
  return {
    act: "loadout solver decision record",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export interface SolverSnapshotState {
  population: SolverPopulation;
  decisions: readonly DecisionRecord[];
}

export function solverSnapshotOf(state: SolverState): SolverSnapshotState {
  return { population: state.fixture.population, decisions: state.decisions };
}

/** Restore a state from a persisted snapshot over the
 * population's fixture, so the decision record persists
 * across the save/read-back with no silent reset — the
 * load-on-mount leg of the port form reads this record on
 * a fresh load. The steering constraints stand outside
 * the persisted record, as the persist form carries them:
 * a restored state opens with no constraint standing. */
export function solverStateFromSnapshot(fixture: SolverFixture, snap: SolverSnapshotState): SolverState {
  return {
    fixture,
    constraints: EMPTY_CONSTRAINTS,
    decisions: snap.decisions ?? [],
  };
}

/**
 * The solver surface's only write: the decision records saved
 * as a snapshot through the persistence contract's sanctioned
 * path, in the population's MOS namespace. A snapshot from
 * another namespace is refused by the contract, as the trace
 * harness proves at adapter level.
 */
export async function persistSolver(
  adapter: StorageAdapter,
  state: SolverState,
): Promise<StorageSaveResult> {
  const verdict = checkRecordWrite(solverWriteDescriptor());
  if (!verdict.ok) {
    return {
      ok: false,
      baseHash: `solver-population:${state.fixture.population}`,
      message: verdict.violations.join("; "),
    };
  }
  return saveThroughAdapter<SolverSnapshotState>(
    adapter,
    {
      mosId: state.fixture.mosId,
      baseHash: `solver-population:${state.fixture.population}`,
      updatedAt: new Date().toISOString(),
      state: solverSnapshotOf(state),
    },
    `solver-${state.fixture.population}`,
  );
}
