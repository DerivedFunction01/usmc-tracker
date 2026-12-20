/** Headless port for the T12 Count Tribunal surface.
 * State transitions are the core tribunal acts; every act
 * persists the session's snapshot through the persistence
 * contract's sanctioned path (saveThroughAdapter, via
 * core/tribunal's persistTribunal) on an adapter created for
 * the session's own MOS namespace. On mount the port loads
 * each session's persisted snapshot through the same
 * adapter (loadThroughAdapter, via the shared
 * useSnapshotRestore leg), so a fresh load renders the
 * persisted standings where a snapshot stands and the
 * fixture standings where none stands. No write touches a
 * side store. */
import { useCallback, useMemo, useRef, useState } from "react";
import { createAdapters } from "../../adapters/index";
import { loadThroughAdapter } from "../contracts/persistence";
import {
  TRIBUNAL_FIXTURES,
  enterCount,
  initialTribunalState,
  orderRecount,
  persistTribunal,
  postDisposition,
  recountEnterCount,
  recountSubmit,
  recountZeroCount,
  submitSession,
  tribunalStateFromSnapshot,
  zeroCount,
  type ActResult,
  type DispositionKind,
  type TribunalPopulation,
  type TribunalSnapshotState,
  type TribunalState,
} from "../tribunal/tribunal";
import { useSnapshotRestore } from "./useSnapshotRestore";

export interface TribunalPort {
  population: TribunalPopulation;
  setPopulation: (p: TribunalPopulation) => void;
  state: TribunalState;
  actor: string;
  setActor: (name: string) => void;
  notice: string;
  enter: (itemId: string, value: number) => void;
  zero: (itemId: string) => void;
  submit: () => void;
  orderRecount: (itemId: string) => void;
  recountEnter: (value: number) => void;
  recountZero: () => void;
  recountSubmit: () => void;
  disposition: (itemId: string, kind: DispositionKind) => void;
}

export function useTribunal(): TribunalPort {
  const [population, setPopulationState] = useState<TribunalPopulation>("eaf");
  const states = useRef<Record<TribunalPopulation, TribunalState>>({
    eaf: initialTribunalState(TRIBUNAL_FIXTURES.eaf),
    motor_t: initialTribunalState(TRIBUNAL_FIXTURES.motor_t),
  });
  const [version, setVersion] = useState(0);
  const [actor, setActor] = useState("Custodian");
  const [notice, setNotice] = useState("");

  // The load-on-mount leg: a session's persisted snapshot,
  // where one stands, restores over its fixture standings.
  useSnapshotRestore(
    states,
    () => setVersion((v) => v + 1),
    async (pop) => {
      const fixture = TRIBUNAL_FIXTURES[pop];
      const adapter = createAdapters(fixture.session.mosId).storage;
      const envelope = await loadThroughAdapter<TribunalSnapshotState>(adapter, `tribunal-${fixture.session.id}`);
      return envelope ? tribunalStateFromSnapshot(fixture, envelope.state) : null;
    },
    ["eaf", "motor_t"],
  );

  const state = states.current[population];

  const setPopulation = useCallback((p: TribunalPopulation) => {
    setPopulationState(p);
    setActor("Custodian");
    setNotice("");
  }, []);

  const apply = useCallback(
    async (result: ActResult, okText: string) => {
      if (result.refusal) {
        setNotice(result.refusal);
        return;
      }
      states.current[population] = result.state;
      const adapter = createAdapters(result.state.fixture.session.mosId).storage;
      const saved = await persistTribunal(adapter, result.state);
      setNotice(saved.ok ? okText : `Standing moved in the surface state; persist refused: ${saved.message}`);
      setVersion((v) => v + 1);
    },
    [population],
  );

  const enter = useCallback(
    (itemId: string, value: number) => {
      void apply(
        enterCount(states.current[population], itemId, value, actor),
        `${itemId} counted ${value} by ${actor}; the session record persisted through the adapter`,
      );
    },
    [apply, population, actor],
  );

  const zero = useCallback(
    (itemId: string) => {
      void apply(
        zeroCount(states.current[population], itemId, actor),
        `${itemId} zero-counted by the deliberate act of ${actor}; the session record persisted through the adapter`,
      );
    },
    [apply, population, actor],
  );

  const submit = useCallback(() => {
    void apply(
      submitSession(states.current[population], actor),
      `Session submitted by ${actor}; the comparison standing is posted and the record persisted through the adapter`,
    );
  }, [apply, population, actor]);

  const orderRecountAct = useCallback(
    (itemId: string) => {
      void apply(
        orderRecount(states.current[population], itemId, actor),
        `Recount of ${itemId} ordered by ${actor} as a linked session under a different counter`,
      );
    },
    [apply, population, actor],
  );

  const recountEnter = useCallback(
    (value: number) => {
      const rc = states.current[population].recount;
      if (!rc) return;
      void apply(
        recountEnterCount(states.current[population], value, actor),
        `${rc.session.recountOfItemId} recounted ${value} by ${actor}; the session record persisted through the adapter`,
      );
    },
    [apply, population, actor],
  );

  const recountZero = useCallback(() => {
    const rc = states.current[population].recount;
    if (!rc) return;
    void apply(
      recountZeroCount(states.current[population], actor),
      `${rc.session.recountOfItemId} zero-counted on the recount by the deliberate act of ${actor}`,
    );
  }, [apply, population, actor]);

  const recountSubmitAct = useCallback(() => {
    void apply(
      recountSubmit(states.current[population], actor),
      `Recount submitted by ${actor}; both counts stand on the adjudication face`,
    );
  }, [apply, population, actor]);

  const disposition = useCallback(
    (itemId: string, kind: DispositionKind) => {
      void apply(
        postDisposition(states.current[population], itemId, kind, actor),
        `Disposition on ${itemId} posted by ${actor}: ${kind === "accept-count" ? "accept count" : "post adjustment"}`,
      );
    },
    [apply, population, actor],
  );

  return useMemo(
    () => ({
      population,
      setPopulation,
      state,
      actor,
      setActor,
      notice,
      enter,
      zero,
      submit,
      orderRecount: orderRecountAct,
      recountEnter,
      recountZero,
      recountSubmit: recountSubmitAct,
      disposition,
    }),
    // version rides the memo so act results re-render the surface
    [population, setPopulation, state, actor, notice, enter, zero, submit, orderRecountAct, recountEnter, recountZero, recountSubmitAct, disposition, version],
  );
}
