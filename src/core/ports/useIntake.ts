/** Headless port for the T25 Transcription Intake surface.
 * State transitions are the core intake acts; every act that
 * lands a record persists the period's snapshot through the
 * persistence contract's sanctioned path (saveThroughAdapter,
 * via core/intake's persistIntake) on an adapter created for
 * the period's own MOS namespace. On mount the port loads
 * each period's persisted snapshot through the same adapter
 * (loadThroughAdapter, via the shared useSnapshotRestore
 * leg), so a fresh load renders the persisted standings
 * where a snapshot stands and the fixture standings where
 * none stands. No write touches a side store. */
import { useCallback, useMemo, useRef, useState } from "react";
import { createAdapters } from "../../adapters/index";
import { loadThroughAdapter } from "../contracts/persistence";
import {
  INTAKE_FIXTURES,
  closeIntake,
  confirmProposal,
  dispositionDisagreement,
  initialIntakeState,
  intakeStateFromSnapshot,
  persistIntake,
  rejectProposal,
  type ActResult,
  type IntakePopulation,
  type IntakeSnapshotState,
  type IntakeState,
  type LegSide,
} from "../intake/intake";
import { useSnapshotRestore } from "./useSnapshotRestore";

export interface IntakePort {
  population: IntakePopulation;
  setPopulation: (p: IntakePopulation) => void;
  state: IntakeState;
  confirmer: string;
  setConfirmer: (name: string) => void;
  confirmerSide: LegSide;
  setConfirmerSide: (side: LegSide) => void;
  notice: string;
  confirm: (proposalId: string) => void;
  reject: (proposalId: string) => void;
  disposition: (proposalId: string, reading: "first" | "second") => void;
  close: () => void;
}

const DEFAULT_CONFIRMER: Record<IntakePopulation, string> = {
  eaf: "Maintenance QA",
  motor_t: "Motor Transport QA",
};

export function useIntake(): IntakePort {
  const [population, setPopulationState] = useState<IntakePopulation>("eaf");
  const states = useRef<Record<IntakePopulation, IntakeState>>({
    eaf: initialIntakeState(INTAKE_FIXTURES.eaf),
    motor_t: initialIntakeState(INTAKE_FIXTURES.motor_t),
  });
  const [version, setVersion] = useState(0);
  const [confirmer, setConfirmer] = useState(DEFAULT_CONFIRMER.eaf);
  const [confirmerSide, setConfirmerSide] = useState<LegSide>("maintenance");
  const [notice, setNotice] = useState("");

  // The load-on-mount leg: a period's persisted snapshot,
  // where one stands, restores over its fixture standings.
  useSnapshotRestore(
    states,
    () => setVersion((v) => v + 1),
    async (pop) => {
      const fixture = INTAKE_FIXTURES[pop];
      const adapter = createAdapters(fixture.period.mosId).storage;
      const envelope = await loadThroughAdapter<IntakeSnapshotState>(adapter, `intake-${fixture.period.id}`);
      return envelope ? intakeStateFromSnapshot(fixture, envelope.state) : null;
    },
    ["eaf", "motor_t"],
  );

  const state = states.current[population];

  const setPopulation = useCallback((p: IntakePopulation) => {
    setPopulationState(p);
    setConfirmer(DEFAULT_CONFIRMER[p]);
    setNotice("");
  }, []);

  const apply = useCallback(
    async (result: ActResult, okText: string) => {
      if (result.refusal) {
        // A twin-record conflict still moves the proposal's
        // standing; persist it so the conflict stands on the
        // period record, and say so.
        if (result.state !== states.current[population]) {
          states.current[population] = result.state;
          const adapter = createAdapters(result.state.period.mosId).storage;
          const saved = await persistIntake(adapter, result.state);
          setNotice(saved.ok ? result.refusal : `${result.refusal} (persist refused: ${saved.message})`);
          setVersion((v) => v + 1);
          return;
        }
        setNotice(result.refusal);
        return;
      }
      states.current[population] = result.state;
      const adapter = createAdapters(result.state.period.mosId).storage;
      const saved = await persistIntake(adapter, result.state);
      setNotice(saved.ok ? okText : `Landed in the surface state; persist refused: ${saved.message}`);
      setVersion((v) => v + 1);
    },
    [population],
  );

  const confirm = useCallback(
    (proposalId: string) => {
      void apply(
        confirmProposal(states.current[population], proposalId, confirmer, confirmerSide),
        `${proposalId} confirmed by ${confirmer}; landed through the adapter`,
      );
    },
    [apply, population, confirmer, confirmerSide],
  );

  const reject = useCallback(
    (proposalId: string) => {
      void apply(
        rejectProposal(states.current[population], proposalId, confirmer, confirmerSide),
        `${proposalId} rejected verbatim by ${confirmer}; its ground stands on the period record`,
      );
    },
    [apply, population, confirmer, confirmerSide],
  );

  const disposition = useCallback(
    (proposalId: string, reading: "first" | "second") => {
      void apply(
        dispositionDisagreement(states.current[population], proposalId, reading, confirmer, confirmerSide),
        `${proposalId} dispositioned by ${confirmer}; the named reading landed`,
      );
    },
    [apply, population, confirmer, confirmerSide],
  );

  const close = useCallback(() => {
    try {
      const { state: next, reconciliation } = closeIntake(states.current[population], confirmer);
      states.current[population] = next;
      const adapter = createAdapters(next.period.mosId).storage;
      void persistIntake(adapter, next).then((saved) => {
        setNotice(
          saved.ok
            ? `Period closed on its reconciliation: ${reconciliation.landed} landed, ${reconciliation.unworked.length} unworked (${reconciliation.unworked.join(", ") || "none"})`
            : `Period closed in the surface state; persist refused: ${saved.message}`,
        );
        setVersion((v) => v + 1);
      });
    } catch (err) {
      setNotice(err instanceof Error ? err.message : String(err));
    }
  }, [population, confirmer]);

  return useMemo(
    () => ({
      population,
      setPopulation,
      state,
      confirmer,
      setConfirmer,
      confirmerSide,
      setConfirmerSide,
      notice,
      confirm,
      reject,
      disposition,
      close,
    }),
    // version rides the memo so act results re-render the surface
    [population, setPopulation, state, confirmer, confirmerSide, notice, confirm, reject, disposition, close, version],
  );
}
