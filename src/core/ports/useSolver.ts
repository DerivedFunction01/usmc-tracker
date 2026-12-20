/** Headless port for the T19 Loadout Solver surface. State
 * transitions are the core solver acts; steering re-solves in
 * the same act (candidates derive from the standing
 * constraints at read), and the decision act persists the
 * population's snapshot through the persistence contract's
 * sanctioned path (saveThroughAdapter, via core/solver's
 * persistSolver) on an adapter created for the population's
 * own MOS namespace. On mount the port loads each
 * population's persisted snapshot through the same adapter
 * (loadThroughAdapter, via the shared useSnapshotRestore
 * leg), so a fresh load renders the persisted decision
 * record where a snapshot stands and the fixture standings
 * where none stands. No write touches a side store. */
import { useCallback, useMemo, useRef, useState } from "react";
import { createAdapters } from "../../adapters/index";
import { loadThroughAdapter } from "../contracts/persistence";
import {
  MAINTENANCE_CONTROL,
  SOLVER_FIXTURES,
  SUPERVISOR,
  applyCandidate,
  initialSolverState,
  lockHolder,
  persistSolver,
  setHolderExcluded,
  setSourceExcluded,
  solve,
  solverStateFromSnapshot,
  unlockLine,
  type ActResult,
  type CandidateSet,
  type SolverPopulation,
  type SolverSnapshotState,
  type SolverState,
} from "../solver/solver";
import { useSnapshotRestore } from "./useSnapshotRestore";

export interface SolverPort {
  population: SolverPopulation;
  setPopulation: (p: SolverPopulation) => void;
  state: SolverState;
  candidates: CandidateSet[];
  actor: string;
  decisionAuthor: string;
  notice: string;
  lock: (lineId: string, sourceId: string) => void;
  unlock: (lineId: string) => void;
  excludeSource: (sourceId: string, excluded: boolean) => void;
  excludeHolder: (holder: string, excluded: boolean) => void;
  apply: (candidateId: string) => void;
}

export function useSolver(): SolverPort {
  const [population, setPopulationState] = useState<SolverPopulation>("eaf");
  const states = useRef<Record<SolverPopulation, SolverState>>({
    eaf: initialSolverState(SOLVER_FIXTURES.eaf),
    motor_t: initialSolverState(SOLVER_FIXTURES.motor_t),
  });
  const [version, setVersion] = useState(0);
  const [notice, setNotice] = useState("");

  // The load-on-mount leg: a population's persisted snapshot,
  // where one stands, restores over its fixture standings.
  useSnapshotRestore(
    states,
    () => setVersion((v) => v + 1),
    async (pop) => {
      const fixture = SOLVER_FIXTURES[pop];
      const adapter = createAdapters(fixture.mosId).storage;
      const envelope = await loadThroughAdapter<SolverSnapshotState>(adapter, `solver-${pop}`);
      return envelope ? solverStateFromSnapshot(fixture, envelope.state) : null;
    },
    ["eaf", "motor_t"],
  );

  const state = states.current[population];
  const candidates = useMemo(
    () => solve(state.fixture.goal, state.constraints),
    [state],
  );

  const setPopulation = useCallback((p: SolverPopulation) => {
    setPopulationState(p);
    setNotice("");
  }, []);

  const steer = useCallback(
    (result: ActResult, okText: string) => {
      if (result.refusal) {
        setNotice(result.refusal);
        return;
      }
      states.current[population] = result.state;
      setNotice(okText);
      setVersion((v) => v + 1);
    },
    [population],
  );

  const lock = useCallback(
    (lineId: string, sourceId: string) => {
      steer(
        lockHolder(states.current[population], lineId, sourceId, SUPERVISOR),
        `${sourceId} locked as the holder for line ${lineId}; the candidate space regenerated against the standing constraints`,
      );
    },
    [steer, population],
  );

  const unlock = useCallback(
    (lineId: string) => {
      steer(
        unlockLine(states.current[population], lineId, SUPERVISOR),
        `Line ${lineId} unlocked; the candidate space regenerated against the standing constraints`,
      );
    },
    [steer, population],
  );

  const excludeSource = useCallback(
    (sourceId: string, excluded: boolean) => {
      steer(
        setSourceExcluded(states.current[population], sourceId, excluded, SUPERVISOR),
        excluded
          ? `${sourceId} excluded; the candidate space regenerated against the standing constraints`
          : `${sourceId} readmitted; the candidate space regenerated against the standing constraints`,
      );
    },
    [steer, population],
  );

  const excludeHolder = useCallback(
    (holder: string, excluded: boolean) => {
      steer(
        setHolderExcluded(states.current[population], holder, excluded, SUPERVISOR),
        excluded
          ? `Holder ${holder} excluded; the candidate space regenerated against the standing constraints`
          : `Holder ${holder} readmitted; the candidate space regenerated against the standing constraints`,
      );
    },
    [steer, population],
  );

  const apply = useCallback(
    async (candidateId: string) => {
      const date = new Date().toISOString().slice(0, 10);
      const result = applyCandidate(states.current[population], candidateId, MAINTENANCE_CONTROL, date);
      if (result.refusal) {
        setNotice(result.refusal);
        return;
      }
      states.current[population] = result.state;
      const adapter = createAdapters(result.state.fixture.mosId).storage;
      const saved = await persistSolver(adapter, result.state);
      setNotice(
        saved.ok
          ? `${candidateId} applied: ${MAINTENANCE_CONTROL}'s decision dated ${date} recorded in the surface's record form and persisted through the adapter; no stock moved`
          : `Decision recorded in the surface state; persist refused: ${saved.message}`,
      );
      setVersion((v) => v + 1);
    },
    [population],
  );

  return useMemo(
    () => ({
      population,
      setPopulation,
      state,
      candidates,
      actor: SUPERVISOR,
      decisionAuthor: MAINTENANCE_CONTROL,
      notice,
      lock,
      unlock,
      excludeSource,
      excludeHolder,
      apply: (id: string) => void apply(id),
    }),
    // version rides the memo so act results re-render the surface
    [population, setPopulation, state, candidates, notice, lock, unlock, excludeSource, excludeHolder, apply, version],
  );
}
