/** Headless port for the T23 Blocked Closeout surface.
 * State transitions are the core closeout acts; every act
 * persists the parent's snapshot through the persistence
 * contract's sanctioned path (saveThroughAdapter, via
 * core/closeout's persistCloseout) on an adapter created
 * for the parent's own MOS namespace. On mount the port
 * loads each parent's persisted snapshot through the same
 * adapter (loadThroughAdapter, via the shared
 * useSnapshotRestore leg), so a fresh load renders the
 * persisted standings where a snapshot stands and the
 * fixture standings where none stands. No write touches a
 * side store. */
import { useCallback, useMemo, useRef, useState } from "react";
import { createAdapters } from "../../adapters/index";
import { loadThroughAdapter } from "../contracts/persistence";
import {
  CLOSEOUT_FIXTURES,
  closeComplete,
  closeIncomplete,
  closeoutStateFromSnapshot,
  initialCloseoutState,
  persistCloseout,
  recordBasis,
  recordCount,
  resolveDuplicate,
  reviewAccept,
  reviewSendBack,
  type ActResult,
  type CloseoutPopulation,
  type CloseoutSnapshotState,
  type CloseoutState,
} from "../closeout/closeout";
import { useSnapshotRestore } from "./useSnapshotRestore";

export interface CloseoutPort {
  population: CloseoutPopulation;
  setPopulation: (p: CloseoutPopulation) => void;
  state: CloseoutState;
  actor: string;
  setActor: (name: string) => void;
  notice: string;
  recordBasis: (sessionId: string, itemId: string) => void;
  recordCount: (sessionId: string, itemId: string, value: number) => void;
  resolveDuplicate: (sessionId: string, itemId: string) => void;
  closeComplete: (sessionId: string) => void;
  closeIncomplete: (sessionId: string, reason: string) => void;
  reviewAccept: (sessionId: string) => void;
  reviewSendBack: (sessionId: string, missingInfo: string) => void;
}

export function useCloseout(): CloseoutPort {
  const [population, setPopulationState] = useState<CloseoutPopulation>("eaf");
  const states = useRef<Record<CloseoutPopulation, CloseoutState>>({
    eaf: initialCloseoutState(CLOSEOUT_FIXTURES.eaf),
    motor_t: initialCloseoutState(CLOSEOUT_FIXTURES.motor_t),
  });
  const [version, setVersion] = useState(0);
  const [actor, setActor] = useState("Custodian");
  const [notice, setNotice] = useState("");

  // The load-on-mount leg: a parent's persisted snapshot,
  // where one stands, restores over its fixture standings.
  useSnapshotRestore(
    states,
    () => setVersion((v) => v + 1),
    async (pop) => {
      const fixture = CLOSEOUT_FIXTURES[pop];
      const adapter = createAdapters(fixture.parent.mosId).storage;
      const envelope = await loadThroughAdapter<CloseoutSnapshotState>(adapter, `closeout-${fixture.parent.id}`);
      return envelope ? closeoutStateFromSnapshot(fixture, envelope.state) : null;
    },
    ["eaf", "motor_t"],
  );

  const state = states.current[population];

  const setPopulation = useCallback((p: CloseoutPopulation) => {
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
      const adapter = createAdapters(result.state.fixture.parent.mosId).storage;
      const saved = await persistCloseout(adapter, result.state);
      setNotice(saved.ok ? okText : `Standing moved in the surface state; persist refused: ${saved.message}`);
      setVersion((v) => v + 1);
    },
    [population],
  );

  const recordBasisAct = useCallback(
    (sessionId: string, itemId: string) => {
      void apply(
        recordBasis(states.current[population], sessionId, itemId, actor),
        `Basis recorded for ${itemId} on ${sessionId} by ${actor}; the blocker leaves the list and the record persisted through the adapter`,
      );
    },
    [apply, population, actor],
  );

  const recordCountAct = useCallback(
    (sessionId: string, itemId: string, value: number) => {
      void apply(
        recordCount(states.current[population], sessionId, itemId, value, actor),
        `Count ${value} recorded for ${itemId} on ${sessionId} by ${actor}; the blocker leaves the list and the record persisted through the adapter`,
      );
    },
    [apply, population, actor],
  );

  const resolveDuplicateAct = useCallback(
    (sessionId: string, itemId: string) => {
      void apply(
        resolveDuplicate(states.current[population], sessionId, itemId, actor),
        `Duplicate identity on ${itemId} of ${sessionId} resolved by ${actor}; the blocker leaves the list and the record persisted through the adapter`,
      );
    },
    [apply, population, actor],
  );

  const closeCompleteAct = useCallback(
    (sessionId: string) => {
      void apply(
        closeComplete(states.current[population], sessionId, actor),
        `Session ${sessionId} closed by ${actor} and stands awaiting review; the record persisted through the adapter`,
      );
    },
    [apply, population, actor],
  );

  const closeIncompleteAct = useCallback(
    (sessionId: string, reason: string) => {
      void apply(
        closeIncomplete(states.current[population], sessionId, reason, actor),
        `Session ${sessionId} closed incomplete by ${actor} with its reason; its remainder stands as a new owned follow-on session`,
      );
    },
    [apply, population, actor],
  );

  const reviewAcceptAct = useCallback(
    (sessionId: string) => {
      void apply(
        reviewAccept(states.current[population], sessionId, actor),
        `Closeout of ${sessionId} accepted by ${actor}; the record's completeness stands certified`,
      );
    },
    [apply, population, actor],
  );

  const reviewSendBackAct = useCallback(
    (sessionId: string, missingInfo: string) => {
      void apply(
        reviewSendBack(states.current[population], sessionId, missingInfo, actor),
        `Closeout of ${sessionId} sent back by ${actor}; the same closeout stands reopened for its recorder with the missing information named`,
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
      recordBasis: recordBasisAct,
      recordCount: recordCountAct,
      resolveDuplicate: resolveDuplicateAct,
      closeComplete: closeCompleteAct,
      closeIncomplete: closeIncompleteAct,
      reviewAccept: reviewAcceptAct,
      reviewSendBack: reviewSendBackAct,
    }),
    // version rides the memo so act results re-render the surface
    [population, setPopulation, state, actor, notice, recordBasisAct, recordCountAct, resolveDuplicateAct, closeCompleteAct, closeIncompleteAct, reviewAcceptAct, reviewSendBackAct, version],
  );
}
