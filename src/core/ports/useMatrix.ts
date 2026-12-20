/** Headless port for the T17 Priority Matrix surface. State
 * transitions are the core matrix acts; the surface's only
 * entry act (the authorship cell change) persists the
 * population's snapshot through the persistence contract's
 * sanctioned path (saveThroughAdapter, via core/matrix's
 * persistMatrix) on an adapter created for the population's
 * own MOS namespace. On mount the port loads each
 * population's persisted snapshot through the same adapter
 * (loadThroughAdapter, via the shared useSnapshotRestore
 * leg), so a fresh load renders the persisted standings
 * where a snapshot stands and the fixture standings where
 * none stands. No write touches a side store. */
import { useCallback, useMemo, useRef, useState } from "react";
import { createAdapters } from "../../adapters/index";
import { loadThroughAdapter } from "../contracts/persistence";
import {
  MATRIX_FIXTURES,
  SESSION_AUTHOR,
  SESSION_DATE,
  changeCell,
  initialMatrixState,
  matrixStateFromSnapshot,
  persistMatrix,
  standingValueLabel,
  workTypeLabel,
  type ActResult,
  type MatrixPopulation,
  type MatrixSnapshotState,
  type MatrixState,
  type RestatedRead,
  type WorkTypeId,
} from "../matrix/matrix";
import { useSnapshotRestore } from "./useSnapshotRestore";

export interface MatrixPort {
  population: MatrixPopulation;
  setPopulation: (p: MatrixPopulation) => void;
  state: MatrixState;
  author: string;
  date: string;
  notice: string;
  /** The exception read re-stated in the same act as the last
   * cell change, standing in the act panel. */
  restated: RestatedRead | null;
  change: (rowId: string, workType: WorkTypeId, value: number | null) => void;
  /** A blocked cell's attempted opening: the act refuses
   * with the cell's served ground, which stands as the notice. */
  attemptBlocked: (rowId: string, workType: WorkTypeId) => void;
}

export function useMatrix(): MatrixPort {
  const [population, setPopulationState] = useState<MatrixPopulation>("eaf");
  const states = useRef<Record<MatrixPopulation, MatrixState>>({
    eaf: initialMatrixState(MATRIX_FIXTURES.eaf),
    motor_t: initialMatrixState(MATRIX_FIXTURES.motor_t),
  });
  const [version, setVersion] = useState(0);
  const [notice, setNotice] = useState("");
  const [restated, setRestated] = useState<RestatedRead | null>(null);

  // The load-on-mount leg: a population's persisted snapshot,
  // where one stands, restores over its fixture standings.
  useSnapshotRestore(
    states,
    () => setVersion((v) => v + 1),
    async (pop) => {
      const fixture = MATRIX_FIXTURES[pop];
      const adapter = createAdapters(fixture.mosId).storage;
      const envelope = await loadThroughAdapter<MatrixSnapshotState>(adapter, `matrix-${pop}`);
      return envelope ? matrixStateFromSnapshot(fixture, envelope.state) : null;
    },
    ["eaf", "motor_t"],
  );

  const state = states.current[population];

  const setPopulation = useCallback((p: MatrixPopulation) => {
    setPopulationState(p);
    setNotice("");
    setRestated(null);
  }, []);

  const apply = useCallback(
    async (result: ActResult, okText: string) => {
      if (result.refusal) {
        setNotice(result.refusal);
        return;
      }
      states.current[population] = result.state;
      setRestated(result.restated);
      const adapter = createAdapters(result.state.fixture.mosId).storage;
      const saved = await persistMatrix(adapter, result.state);
      setNotice(saved.ok ? okText : `Standing moved in the surface state; persist refused: ${saved.message}`);
      setVersion((v) => v + 1);
    },
    [population],
  );

  const change = useCallback(
    (rowId: string, workType: WorkTypeId, value: number | null) => {
      const result = changeCell(states.current[population], rowId, workType, value, SESSION_AUTHOR, SESSION_DATE);
      const r = result.restated;
      const readText = r
        ? `; the exception read re-states in the same act: marked ${r.marked.length ? r.marked.map(workTypeLabel).join(", ") : "none"}${r.unstaffable.length ? `; unstaffable ${r.unstaffable.map(workTypeLabel).join(", ")}` : ""}`
        : "";
      void apply(
        result,
        `${rowId} / ${workTypeLabel(workType)} stands ${standingValueLabel(value)} by ${SESSION_AUTHOR}, ${SESSION_DATE}${readText}; the record persisted through the adapter`,
      );
    },
    [apply, population],
  );

  const attemptBlocked = useCallback(
    (rowId: string, workType: WorkTypeId) => {
      const result = changeCell(states.current[population], rowId, workType, 1, SESSION_AUTHOR, SESSION_DATE);
      setNotice(result.refusal ?? "");
    },
    [population],
  );

  return useMemo(
    () => ({ population, setPopulation, state, author: SESSION_AUTHOR, date: SESSION_DATE, notice, restated, change, attemptBlocked }),
    // version rides the memo so act results re-render the surface
    [population, setPopulation, state, notice, restated, change, attemptBlocked, version],
  );
}
