/** Headless port for the T22 Guardrails surface. State
 * transitions are the core guardrails acts; every act that
 * moves a record persists through the persistence contract's
 * sanctioned path — the operational record and the quality
 * log as separate snapshots (persistGuardrails and
 * persistQualityLog, both via saveThroughAdapter) on an
 * adapter created for the population's own MOS namespace.
 * No write touches a side store. */
import { useCallback, useMemo, useRef, useState } from "react";
import { createAdapters } from "../../adapters/index";
import {
  ENTRY_AUTHORS,
  GUARDRAILS_FIXTURES,
  abandonDraft,
  commitFromReview,
  enterKind,
  enterQuantity,
  enterReview,
  initialGuardrailsState,
  nameOverride,
  persistGuardrails,
  persistQualityLog,
  returnFromReview,
  selectLine,
  type ActResult,
  type EntryKind,
  type GuardrailsPopulation,
  type GuardrailsState,
} from "../guardrails/guardrails";

export interface GuardrailsPort {
  population: GuardrailsPopulation;
  setPopulation: (p: GuardrailsPopulation) => void;
  state: GuardrailsState;
  author: string;
  setAuthor: (a: string) => void;
  notice: string;
  select: (lineId: string) => void;
  abandon: () => void;
  kind: (kind: EntryKind) => void;
  quantity: (value: number) => void;
  override: (reason: string) => void;
  review: () => void;
  backTo: (field: "kind" | "quantity") => void;
  commit: () => void;
}

export function useGuardrails(): GuardrailsPort {
  const [population, setPopulationState] = useState<GuardrailsPopulation>("eaf");
  const states = useRef<Record<GuardrailsPopulation, GuardrailsState>>({
    eaf: initialGuardrailsState(GUARDRAILS_FIXTURES.eaf),
    motor_t: initialGuardrailsState(GUARDRAILS_FIXTURES.motor_t),
  });
  const [version, setVersion] = useState(0);
  const [author, setAuthor] = useState<string>(ENTRY_AUTHORS[0]);
  const [notice, setNotice] = useState("");

  const state = states.current[population];

  const setPopulation = useCallback((p: GuardrailsPopulation) => {
    setPopulationState(p);
    setNotice("");
  }, []);

  const apply = useCallback(
    async (result: ActResult, okText: string) => {
      if (result.state === states.current[population]) {
        if (result.refusal) setNotice(result.refusal);
        return;
      }
      states.current[population] = result.state;
      const adapter = createAdapters(result.state.fixture.mosId).storage;
      const savedOps = await persistGuardrails(adapter, result.state);
      const savedLog = await persistQualityLog(adapter, result.state);
      const saved = savedOps.ok && savedLog.ok;
      setNotice(
        saved
          ? (result.refusal ?? okText)
          : `Standing moved in the surface state; persist refused: ${savedOps.message} ${savedLog.message}`,
      );
      setVersion((v) => v + 1);
    },
    [population],
  );

  const select = useCallback(
    (lineId: string) => {
      void apply(selectLine(states.current[population], lineId, author), `${lineId} selected from the register library by ${author}`);
    },
    [apply, population, author],
  );

  const abandon = useCallback(() => {
    void apply(abandonDraft(states.current[population]), "The entry in programme stands abandoned");
  }, [apply, population]);

  const kind = useCallback(
    (k: EntryKind) => {
      void apply(enterKind(states.current[population], k), `Entry kind ${k} stands entered`);
    },
    [apply, population],
  );

  const quantity = useCallback(
    (value: number) => {
      void apply(
        enterQuantity(states.current[population], value, author),
        `Quantity ${value} stands entered by ${author}; the derived value re-stated`,
      );
    },
    [apply, population, author],
  );

  const override = useCallback(
    (reason: string) => {
      void apply(
        nameOverride(states.current[population], reason, author),
        `Override reason named by ${author} and landed in the quality log with the entry`,
      );
    },
    [apply, population, author],
  );

  const review = useCallback(() => {
    void apply(enterReview(states.current[population]), "The entry stands in review: all fields and derived values together");
  }, [apply, population]);

  const backTo = useCallback(
    (field: "kind" | "quantity") => {
      void apply(returnFromReview(states.current[population], field), `Returned from review to the ${field} field`);
    },
    [apply, population],
  );

  const commit = useCallback(() => {
    void apply(
      commitFromReview(states.current[population], author),
      `Entry committed from review by ${author}; it stands open in the operational record`,
    );
  }, [apply, population, author]);

  return useMemo(
    () => ({
      population, setPopulation, state, author, setAuthor, notice,
      select, abandon, kind, quantity, override, review, backTo, commit,
    }),
    // version rides the memo so act results re-render the surface
    [population, setPopulation, state, author, notice, select, abandon, kind, quantity, override, review, backTo, commit, version],
  );
}
