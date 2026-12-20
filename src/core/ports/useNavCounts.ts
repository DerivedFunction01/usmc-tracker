/** Headless port for the shell's navigation model (home-defect
 * register, Lane B, Class N cure). The grouped destination
 * model carries served counts and exception badges on its
 * rows (Steam P3, P4); the values a row carries are the
 * surface's own standings, read through the same sanctioned
 * path the surface's port restores from: the core's fixture
 * state, with its persisted snapshot restored over it where
 * one stands (loadThroughAdapter, the persistence contract's
 * read path). A surface with no exception standing carries
 * no badge; the badge renders only while its count is
 * positive. Standings are re-read when the shell's view
 * changes, so a badge reflects the last surface the operator
 * left, the same moment the surfaces themselves restore. */
import { useEffect, useState } from "react";
import { createAdapters } from "../../adapters/index";
import { loadThroughAdapter } from "../contracts/persistence";
import {
  INTAKE_FIXTURES,
  initialIntakeState,
  intakeStateFromSnapshot,
  type IntakePopulation,
  type IntakeSnapshotState,
} from "../intake/intake";
import {
  TRIBUNAL_FIXTURES,
  initialTribunalState,
  tribunalStateFromSnapshot,
  type TribunalPopulation,
  type TribunalSnapshotState,
} from "../tribunal/tribunal";
import {
  CLOSEOUT_FIXTURES,
  closeoutStateFromSnapshot,
  initialCloseoutState,
  type CloseoutPopulation,
  type CloseoutSnapshotState,
} from "../closeout/closeout";
import {
  EVENTS_FIXTURES,
  eventStanding,
  eventsStateFromSnapshot,
  initialEventsState,
  type EventsPopulation,
  type EventsSnapshotState,
} from "../events/events";
import {
  GUARDRAILS_FIXTURES,
  guardrailsStateFromSnapshots,
  type GuardrailsPopulation,
  type GuardrailsSnapshotState,
  type QualityLogSnapshotState,
} from "../guardrails/guardrails";
import {
  SCAN_FIXTURES,
  initialScanState,
  scanStateFromSnapshot,
  type ScanPopulation,
  type ScanSnapshotState,
} from "../scan/scan";

export type NavPopulation = "eaf" | "motor_t";

export interface NavExceptionCounts {
  intake: number;
  tribunal: number;
  closeout: number;
  events: number;
  guardrails: number;
  scan: number;
}

const ZERO: NavExceptionCounts = {
  intake: 0,
  tribunal: 0,
  closeout: 0,
  events: 0,
  guardrails: 0,
  scan: 0,
};

async function restoredState<S, Snap>(
  mosId: string,
  key: string,
  initial: () => S,
  fromSnapshot: (snap: Snap) => S,
): Promise<S> {
  const adapter = createAdapters(mosId).storage;
  const envelope = await loadThroughAdapter<Snap>(adapter, key);
  return envelope ? fromSnapshot(envelope.state) : initial();
}

async function computeCounts(pop: NavPopulation): Promise<NavExceptionCounts> {
  const counts = { ...ZERO };

  const intakeFixture = INTAKE_FIXTURES[pop as IntakePopulation];
  const intake = await restoredState(
    intakeFixture.period.mosId,
    `intake-${intakeFixture.period.id}`,
    () => initialIntakeState(intakeFixture),
    (snap: IntakeSnapshotState) => intakeStateFromSnapshot(intakeFixture, snap),
  );
  counts.intake = intake.proposals.filter(
    (p) => (intake.standings[p.id] ?? "proposed") === "proposed",
  ).length;

  const tribunalFixture = TRIBUNAL_FIXTURES[pop as TribunalPopulation];
  const tribunal = await restoredState(
    tribunalFixture.session.mosId,
    `tribunal-${tribunalFixture.session.id}`,
    () => initialTribunalState(tribunalFixture),
    (snap: TribunalSnapshotState) => tribunalStateFromSnapshot(tribunalFixture, snap),
  );
  counts.tribunal =
    tribunal.standing === "submitted"
      ? Object.keys(tribunal.entries).filter(
          (id) => tribunal.entries[id].standing !== "untouched" && !tribunal.dispositions[id],
        ).length
      : 0;

  const closeoutFixture = CLOSEOUT_FIXTURES[pop as CloseoutPopulation];
  const closeout = await restoredState(
    closeoutFixture.parent.mosId,
    `closeout-${closeoutFixture.parent.id}`,
    () => initialCloseoutState(closeoutFixture),
    (snap: CloseoutSnapshotState) => closeoutStateFromSnapshot(closeoutFixture, snap),
  );
  counts.closeout = closeout.sessions.filter(
    (s) => s.workStanding === "closed-incomplete" || s.reviewStanding === "sent-back",
  ).length;

  const eventsFixture = EVENTS_FIXTURES[pop as EventsPopulation];
  const events = await restoredState(
    eventsFixture.mosId,
    `events-${pop}`,
    () => initialEventsState(eventsFixture),
    (snap: EventsSnapshotState) => eventsStateFromSnapshot(eventsFixture, snap),
  );
  counts.events = eventsFixture.events.reduce(
    (acc, e) => acc + eventStanding(events, e).blocked,
    0,
  );

  const guardrailsFixture = GUARDRAILS_FIXTURES[pop as GuardrailsPopulation];
  const gAdapter = createAdapters(guardrailsFixture.mosId).storage;
  const ops = await loadThroughAdapter<GuardrailsSnapshotState>(gAdapter, `guardrails-${pop}`);
  const log = await loadThroughAdapter<QualityLogSnapshotState>(gAdapter, `guardrails-quality-${pop}`);
  const guardrails = guardrailsStateFromSnapshots(
    guardrailsFixture,
    ops?.state ?? null,
    log?.state ?? null,
  );
  counts.guardrails = guardrails.entries.length;

  const scanFixture = SCAN_FIXTURES[pop as ScanPopulation];
  const scan = await restoredState(
    scanFixture.mosId,
    `scan-${pop}`,
    () => initialScanState(scanFixture),
    (snap: ScanSnapshotState) => scanStateFromSnapshot(scanFixture, snap),
  );
  counts.scan = scan.captures.length;

  return counts;
}

/** Exception standings for the shell's navigation rows, for
 * one population, re-read whenever `refreshKey` changes (the
 * shell passes its current view, so leaving a surface
 * refreshes the standings its acts moved). */
export function useNavCounts(population: NavPopulation, refreshKey: string): NavExceptionCounts {
  const [counts, setCounts] = useState<NavExceptionCounts>(ZERO);
  useEffect(() => {
    let live = true;
    void computeCounts(population)
      .then((next) => {
        if (live) setCounts(next);
      })
      .catch(() => {
        if (live) setCounts(ZERO);
      });
    return () => {
      live = false;
    };
  }, [population, refreshKey]);
  return counts;
}
