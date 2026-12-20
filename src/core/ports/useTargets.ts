/** Headless port for the T15 Pin Propagation (Targets) surface.
 * State transitions are the core targets acts; every act
 * (declarations, count acts, target closes) persists the
 * population's snapshot through the persistence contract's
 * sanctioned path (saveThroughAdapter, via core/targets'
 * persistTargets) on an adapter created for the population's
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
  COUNTER,
  SUPERVISOR,
  TARGETS_FIXTURES,
  closeTarget,
  countLine,
  declareTarget,
  initialTargetsState,
  persistTargets,
  targetsStateFromSnapshot,
  type ActResult,
  type RestatedStanding,
  type TargetsPopulation,
  type TargetsSnapshotState,
  type TargetsState,
} from "../targets/targets";
import { useSnapshotRestore } from "./useSnapshotRestore";

export interface TargetsPort {
  population: TargetsPopulation;
  setPopulation: (p: TargetsPopulation) => void;
  state: TargetsState;
  actor: string;
  notice: string;
  /** The standing re-stated in passing by the last count act,
   * standing in the act panel; no separate report act exists. */
  restated: RestatedStanding | null;
  declare: (targetId: string) => void;
  count: (sessionId: string, itemId: string, value: number) => void;
  close: (targetId: string) => void;
}

export function useTargets(): TargetsPort {
  const [population, setPopulationState] = useState<TargetsPopulation>("eaf");
  const states = useRef<Record<TargetsPopulation, TargetsState>>({
    eaf: initialTargetsState(TARGETS_FIXTURES.eaf),
    motor_t: initialTargetsState(TARGETS_FIXTURES.motor_t),
  });
  const [version, setVersion] = useState(0);
  const [notice, setNotice] = useState("");
  const [restated, setRestated] = useState<RestatedStanding | null>(null);

  // The load-on-mount leg: a population's persisted snapshot,
  // where one stands, restores over its fixture standings.
  useSnapshotRestore(
    states,
    () => setVersion((v) => v + 1),
    async (pop) => {
      const fixture = TARGETS_FIXTURES[pop];
      const adapter = createAdapters(fixture.mosId).storage;
      const envelope = await loadThroughAdapter<TargetsSnapshotState>(adapter, `targets-${pop}`);
      return envelope ? targetsStateFromSnapshot(fixture, envelope.state) : null;
    },
    ["eaf", "motor_t"],
  );

  const state = states.current[population];

  const setPopulation = useCallback((p: TargetsPopulation) => {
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
      const saved = await persistTargets(adapter, result.state);
      setNotice(saved.ok ? okText : `Standing moved in the surface state; persist refused: ${saved.message}`);
      setVersion((v) => v + 1);
    },
    [population],
  );

  const declareAct = useCallback(
    (targetId: string) => {
      void apply(
        declareTarget(states.current[population], targetId, SUPERVISOR),
        `${targetId} declared by ${SUPERVISOR}; its chain stands derived from the register's stated links, and the record persisted through the adapter. Declaring a target orders nothing`,
      );
    },
    [apply, population],
  );

  const count = useCallback(
    (sessionId: string, itemId: string, value: number) => {
      const result = countLine(states.current[population], sessionId, itemId, value, COUNTER);
      const r = result.restated;
      const restatedText = r
        ? `; in the same act the target ${r.targetName} re-states: Closed ${r.counts.closed} · Short ${r.counts.short} · Not stated ${r.counts["not-stated"]} · Blocked ${r.counts.blocked}${r.completable ? " — stands completable" : ""}`
        : "";
      void apply(result, `${itemId} counted ${value} through ${sessionId} by ${COUNTER}${restatedText}; the record persisted through the adapter`);
    },
    [apply, population],
  );

  const close = useCallback(
    (targetId: string) => {
      void apply(
        closeTarget(states.current[population], targetId, SUPERVISOR),
        `${targetId} closed by ${SUPERVISOR}; its name stands on the set's closed line, and the record persisted through the adapter`,
      );
    },
    [apply, population],
  );

  return useMemo(
    () => ({ population, setPopulation, state, actor: SUPERVISOR, notice, restated, declare: declareAct, count, close }),
    // version rides the memo so act results re-render the surface
    [population, setPopulation, state, notice, restated, declareAct, count, close, version],
  );
}
