/** Headless port for the T24 Logic Form surface.
 * State transitions are the core logic-form acts; every
 * accepted answer and the submission persist the record
 * through the persistence contract's sanctioned path
 * (saveThroughAdapter, via core/logic-form's
 * persistLogicForm) on an adapter created for the
 * population's own MOS namespace, under the surface's own
 * namespace (`logic-form-<population>`). On mount the port
 * loads each population's persisted snapshot through the
 * same adapter (loadThroughAdapter, via the shared
 * useSnapshotRestore leg), so a fresh load renders the
 * persisted record where a snapshot stands and the fixture
 * standings where none stands. No write touches a side
 * store. */
import { useCallback, useMemo, useRef, useState } from "react";
import { createAdapters } from "../../adapters/index";
import { loadThroughAdapter } from "../contracts/persistence";
import {
  LOGIC_FIXTURES,
  MAINTAINER,
  answerQuestion,
  currentQuestion,
  logicStateFromSnapshot,
  persistLogicForm,
  initialLogicState,
  submitRecord,
  type ActResult,
  type GateResult,
  type LogicPopulation,
  type LogicSnapshotState,
  type LogicState,
} from "../logic-form/logicForm";
import { useSnapshotRestore } from "./useSnapshotRestore";

export interface LogicFormPort {
  population: LogicPopulation;
  setPopulation: (p: LogicPopulation) => void;
  state: LogicState;
  actor: string;
  notice: string;
  current: string | null;
  /** The questions the submission gate last named, where a
   * submission stands refused; the operator is returned to
   * the first of them. */
  offending: readonly string[];
  answer: (questionId: string, value: string) => void;
  submit: () => void;
}

export function useLogicForm(): LogicFormPort {
  const [population, setPopulationState] = useState<LogicPopulation>("eaf");
  const states = useRef<Record<LogicPopulation, LogicState>>({
    eaf: initialLogicState(LOGIC_FIXTURES.eaf),
    motor_t: initialLogicState(LOGIC_FIXTURES.motor_t),
  });
  const [version, setVersion] = useState(0);
  const [notice, setNotice] = useState("");
  const [offending, setOffending] = useState<readonly string[]>([]);

  // The load-on-mount leg: a population's persisted snapshot,
  // where one stands, restores over its fixture standings.
  useSnapshotRestore(
    states,
    () => setVersion((v) => v + 1),
    async (pop) => {
      const fixture = LOGIC_FIXTURES[pop];
      const adapter = createAdapters(fixture.mosId).storage;
      const envelope = await loadThroughAdapter<LogicSnapshotState>(adapter, `logic-form-${pop}`);
      return envelope ? logicStateFromSnapshot(fixture, envelope.state) : null;
    },
    ["eaf", "motor_t"],
  );

  const state = states.current[population];
  const current = currentQuestion(state);

  const setPopulation = useCallback((p: LogicPopulation) => {
    setPopulationState(p);
    setNotice("");
    setOffending([]);
  }, []);

  const persist = useCallback(async (next: LogicState, okText: string) => {
    const adapter = createAdapters(next.fixture.mosId).storage;
    const saved = await persistLogicForm(adapter, next);
    setNotice(saved.ok ? okText : `Standing moved in the surface state; persist refused: ${saved.message}`);
    setVersion((v) => v + 1);
  }, []);

  const applyAnswer = useCallback(
    async (result: ActResult, okText: string) => {
      if (result.refusal) {
        setNotice(result.refusal);
        return;
      }
      states.current[population] = result.state;
      setOffending([]);
      await persist(result.state, okText);
    },
    [population, persist],
  );

  const answer = useCallback(
    (questionId: string, value: string) => {
      void applyAnswer(
        answerQuestion(states.current[population], questionId, value, MAINTAINER),
        `${questionId} answered by ${MAINTAINER}; the form re-stated from the answer, and the record persisted through the adapter`,
      );
    },
    [applyAnswer, population],
  );

  const submit = useCallback(() => {
    const result: GateResult = submitRecord(states.current[population], MAINTAINER);
    if (result.refusal) {
      setNotice(result.refusal);
      setOffending(result.offending);
      return;
    }
    states.current[population] = result.state;
    setOffending([]);
    void persist(
      result.state,
      `Submitted by ${MAINTAINER}; the record stands as submitted, distinct from its draft standing. Sections stood: ${result.state.record.sectionsStood.join(", ")}`,
    );
  }, [population, persist]);

  return useMemo(
    () => ({ population, setPopulation, state, actor: MAINTAINER, notice, current, offending, answer, submit }),
    // version rides the memo so act results re-render the surface
    [population, setPopulation, state, notice, current, offending, answer, submit, version],
  );
}
