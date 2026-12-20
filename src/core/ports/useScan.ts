/** Headless port for the T13 Scan-to-Run surface. State
 * transitions are the core scan acts; every act persists the
 * population's snapshot through the persistence contract's
 * sanctioned path (saveThroughAdapter, via core/scan's
 * persistScan) on an adapter created for the population's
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
  MAINTAINER,
  SCAN_FIXTURES,
  actInspection,
  attachCode,
  captureFoundItem,
  completeWork,
  consumePartInline,
  initialScanState,
  openWork,
  persistScan,
  recordFinalCount,
  scanStateFromSnapshot,
  type ActResult,
  type ScanPopulation,
  type ScanSnapshotState,
  type ScanState,
} from "../scan/scan";
import { useSnapshotRestore } from "./useSnapshotRestore";

export interface ScanPort {
  population: ScanPopulation;
  setPopulation: (p: ScanPopulation) => void;
  state: ScanState;
  actor: string;
  notice: string;
  attachCode: (code: string, targetCode: string) => void;
  captureFoundItem: (code: string, name: string, place: string) => void;
  openWork: (itemId: string) => void;
  actInspection: (itemId: string) => void;
  consumePartInline: (itemId: string, quantity: number) => void;
  recordFinalCount: (itemId: string, value: number) => void;
  completeWork: (itemId: string) => void;
}

export function useScan(): ScanPort {
  const [population, setPopulationState] = useState<ScanPopulation>("eaf");
  const states = useRef<Record<ScanPopulation, ScanState>>({
    eaf: initialScanState(SCAN_FIXTURES.eaf),
    motor_t: initialScanState(SCAN_FIXTURES.motor_t),
  });
  const [version, setVersion] = useState(0);
  const [notice, setNotice] = useState("");

  // The load-on-mount leg: a population's persisted snapshot,
  // where one stands, restores over its fixture standings.
  useSnapshotRestore(
    states,
    () => setVersion((v) => v + 1),
    async (pop) => {
      const fixture = SCAN_FIXTURES[pop];
      const adapter = createAdapters(fixture.mosId).storage;
      const envelope = await loadThroughAdapter<ScanSnapshotState>(adapter, `scan-${pop}`);
      return envelope ? scanStateFromSnapshot(fixture, envelope.state) : null;
    },
    ["eaf", "motor_t"],
  );

  const state = states.current[population];

  const setPopulation = useCallback((p: ScanPopulation) => {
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
      const saved = await persistScan(adapter, result.state);
      setNotice(saved.ok ? okText : `Standing moved in the surface state; persist refused: ${saved.message}`);
      setVersion((v) => v + 1);
    },
    [population],
  );

  const doAttach = useCallback(
    (code: string, targetCode: string) => {
      void apply(
        attachCode(states.current[population], code, targetCode, MAINTAINER),
        `Code ${code} attached to the named item by ${MAINTAINER}; a working-state attachment standing in the persisted record (D1), no register record created or altered`,
      );
    },
    [apply, population],
  );

  const doCapture = useCallback(
    (code: string, name: string, place: string) => {
      void apply(
        captureFoundItem(states.current[population], code, name, place, MAINTAINER),
        `Found-item capture recorded for code ${code} by ${MAINTAINER}; it stands as a proposal against the register, no register record minted (IO-21)`,
      );
    },
    [apply, population],
  );

  const doOpenWork = useCallback(
    (itemId: string) => {
      void apply(
        openWork(states.current[population], itemId, MAINTAINER),
        `Work opened on ${itemId} by ${MAINTAINER}, pre-identified by the item and its place; standing Not started, and the record persisted through the adapter`,
      );
    },
    [apply, population],
  );

  const doInspection = useCallback(
    (itemId: string) => {
      void apply(
        actInspection(states.current[population], itemId, MAINTAINER),
        `Step 1 (inspection check) acted on ${itemId} by ${MAINTAINER}; the work stands In progress from this act`,
      );
    },
    [apply, population],
  );

  const doConsume = useCallback(
    (itemId: string, quantity: number) => {
      void apply(
        consumePartInline(states.current[population], itemId, quantity, MAINTAINER),
        `Part consumed inline on ${itemId} at quantity ${quantity} by ${MAINTAINER}, from the part's served place`,
      );
    },
    [apply, population],
  );

  const doFinalCount = useCallback(
    (itemId: string, value: number) => {
      void apply(
        recordFinalCount(states.current[population], itemId, value, MAINTAINER),
        `Final count at the gear recorded as ${value} on ${itemId} by ${MAINTAINER}`,
      );
    },
    [apply, population],
  );

  const doComplete = useCallback(
    (itemId: string) => {
      void apply(
        completeWork(states.current[population], itemId, MAINTAINER),
        `Work on ${itemId} completed and closed by ${MAINTAINER}; the closed work stands in the item's history at its next opening`,
      );
    },
    [apply, population],
  );

  return useMemo(
    () => ({
      population,
      setPopulation,
      state,
      actor: MAINTAINER,
      notice,
      attachCode: doAttach,
      captureFoundItem: doCapture,
      openWork: doOpenWork,
      actInspection: doInspection,
      consumePartInline: doConsume,
      recordFinalCount: doFinalCount,
      completeWork: doComplete,
    }),
    // version rides the memo so act results re-render the surface
    [population, setPopulation, state, notice, doAttach, doCapture, doOpenWork, doInspection, doConsume, doFinalCount, doComplete, version],
  );
}
