/** Headless port for the T10 Task Card (Events) surface.
 * State transitions are the core events acts; every staging
 * act persists the population's snapshot through the
 * persistence contract's sanctioned path (saveThroughAdapter,
 * via core/events' persistEvents) on an adapter created for
 * the population's own MOS namespace. On mount the port
 * loads each population's persisted snapshot through the
 * same adapter (loadThroughAdapter, via the shared
 * useSnapshotRestore leg), so a fresh load renders the
 * persisted standings where a snapshot stands and the
 * fixture standings where none stands. No write touches a
 * side store. */
import { useCallback, useMemo, useRef, useState } from "react";
import { createAdapters } from "../../adapters/index";
import { loadThroughAdapter } from "../contracts/persistence";
import {
  EVENTS_FIXTURES,
  MAINTAINER,
  countRequirement,
  eventsStateFromSnapshot,
  initialEventsState,
  persistEvents,
  type ActResult,
  type EventsPopulation,
  type EventsSnapshotState,
  type EventsState,
} from "../events/events";
import { useSnapshotRestore } from "./useSnapshotRestore";

export interface EventsPort {
  population: EventsPopulation;
  setPopulation: (p: EventsPopulation) => void;
  state: EventsState;
  actor: string;
  notice: string;
  count: (eventId: string, itemId: string, value: number) => void;
}

export function useEvents(): EventsPort {
  const [population, setPopulationState] = useState<EventsPopulation>("eaf");
  const states = useRef<Record<EventsPopulation, EventsState>>({
    eaf: initialEventsState(EVENTS_FIXTURES.eaf),
    motor_t: initialEventsState(EVENTS_FIXTURES.motor_t),
  });
  const [version, setVersion] = useState(0);
  const [notice, setNotice] = useState("");

  // The load-on-mount leg: a population's persisted snapshot,
  // where one stands, restores over its fixture standings.
  useSnapshotRestore(
    states,
    () => setVersion((v) => v + 1),
    async (pop) => {
      const fixture = EVENTS_FIXTURES[pop];
      const adapter = createAdapters(fixture.mosId).storage;
      const envelope = await loadThroughAdapter<EventsSnapshotState>(adapter, `events-${pop}`);
      return envelope ? eventsStateFromSnapshot(fixture, envelope.state) : null;
    },
    ["eaf", "motor_t"],
  );

  const state = states.current[population];

  const setPopulation = useCallback((p: EventsPopulation) => {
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
      const saved = await persistEvents(adapter, result.state);
      setNotice(saved.ok ? okText : `Standing moved in the surface state; persist refused: ${saved.message}`);
      setVersion((v) => v + 1);
    },
    [population],
  );

  const count = useCallback(
    (eventId: string, itemId: string, value: number) => {
      void apply(
        countRequirement(states.current[population], eventId, itemId, value, MAINTAINER),
        `${itemId} counted ${value} on the event's staging session by ${MAINTAINER}; the requirement and the event's standing re-stated, and the record persisted through the adapter`,
      );
    },
    [apply, population],
  );

  return useMemo(
    () => ({ population, setPopulation, state, actor: MAINTAINER, notice, count }),
    // version rides the memo so act results re-render the surface
    [population, setPopulation, state, notice, count, version],
  );
}
