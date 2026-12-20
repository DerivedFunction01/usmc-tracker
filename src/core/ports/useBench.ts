/** Headless port for the T20 Bench surface. State transitions
 * are the core bench acts; every act persists the population's
 * snapshot through the persistence contract's sanctioned path
 * (saveThroughAdapter, via core/bench's persistBench) on an
 * adapter created for the population's own MOS namespace. On
 * mount the port loads each population's persisted snapshot
 * through the same adapter (loadThroughAdapter, via the
 * shared useSnapshotRestore leg), so a fresh load renders
 * the persisted standings where a snapshot stands and the
 * fixture standings where none stands. No write touches a
 * side store. */
import { useCallback, useMemo, useRef, useState } from "react";
import { createAdapters } from "../../adapters/index";
import { loadThroughAdapter } from "../contracts/persistence";
import {
  BENCH_FIXTURES,
  CUSTODIAN,
  benchStateFromSnapshot,
  exitBench,
  initialBenchState,
  persistBench,
  proposeDisposition,
  returnItem,
  type ActResult,
  type BenchPopulation,
  type BenchSnapshotState,
  type BenchState,
} from "../bench/bench";
import { useSnapshotRestore } from "./useSnapshotRestore";

export interface BenchPort {
  population: BenchPopulation;
  setPopulation: (p: BenchPopulation) => void;
  state: BenchState;
  actor: string;
  notice: string;
  returnItem: (itemId: string, condition: string) => void;
  exitBench: (itemId: string, exitBasis: string) => void;
  proposeDisposition: (itemId: string, disposition: string) => void;
}

export function useBench(): BenchPort {
  const [population, setPopulationState] = useState<BenchPopulation>("eaf");
  const states = useRef<Record<BenchPopulation, BenchState>>({
    eaf: initialBenchState(BENCH_FIXTURES.eaf),
    motor_t: initialBenchState(BENCH_FIXTURES.motor_t),
  });
  const [version, setVersion] = useState(0);
  const [notice, setNotice] = useState("");

  // The load-on-mount leg: a population's persisted snapshot,
  // where one stands, restores over its fixture standings.
  useSnapshotRestore(
    states,
    () => setVersion((v) => v + 1),
    async (pop) => {
      const fixture = BENCH_FIXTURES[pop];
      const adapter = createAdapters(fixture.mosId).storage;
      const envelope = await loadThroughAdapter<BenchSnapshotState>(adapter, `bench-${pop}`);
      return envelope ? benchStateFromSnapshot(fixture, envelope.state) : null;
    },
    ["eaf", "motor_t"],
  );

  const state = states.current[population];

  const setPopulation = useCallback((p: BenchPopulation) => {
    setPopulationState(p);
    setNotice("");
  }, []);

  const apply = useCallback(
    async (result: ActResult, okText: string) => {
      if (result.refusal) {
        setNotice(result.refusal);
        return;
      }
      states.current[population] = result.state;
      const adapter = createAdapters(result.state.fixture.mosId).storage;
      const saved = await persistBench(adapter, result.state);
      setNotice(saved.ok ? okText : `Standing moved in the surface state; persist refused: ${saved.message}`);
      setVersion((v) => v + 1);
    },
    [population],
  );

  const doReturn = useCallback(
    (itemId: string, condition: string) => {
      void apply(
        returnItem(states.current[population], itemId, condition, CUSTODIAN),
        `${itemId} returned by ${CUSTODIAN} in condition "${condition}"; both axes re-stated, and the record persisted through the adapter`,
      );
    },
    [apply, population],
  );

  const doExit = useCallback(
    (itemId: string, exitBasis: string) => {
      void apply(
        exitBench(states.current[population], itemId, exitBasis, CUSTODIAN),
        `${itemId} exited the bench on basis ${exitBasis} by ${CUSTODIAN}; dwell closed into its history, and the record persisted through the adapter`,
      );
    },
    [apply, population],
  );

  const doPropose = useCallback(
    (itemId: string, disposition: string) => {
      void apply(
        proposeDisposition(states.current[population], itemId, disposition, CUSTODIAN),
        `Disposition proposal (${disposition}) recorded on ${itemId} by ${CUSTODIAN}; no lifecycle act performed, and the record persisted through the adapter`,
      );
    },
    [apply, population],
  );

  return useMemo(
    () => ({
      population,
      setPopulation,
      state,
      actor: CUSTODIAN,
      notice,
      returnItem: doReturn,
      exitBench: doExit,
      proposeDisposition: doPropose,
    }),
    // version rides the memo so act results re-render the surface
    [population, setPopulation, state, notice, doReturn, doExit, doPropose, version],
  );
}
