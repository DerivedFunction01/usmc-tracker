/** The load-on-mount leg of the step-6 port form, shared by
 * every port that persists through the sanctioned path.
 *
 * On mount, each population's persisted snapshot is read
 * through the adapter (the port's `load` callback, composed
 * over the persistence contract's loadThroughAdapter and
 * the core's state-from-snapshot form) and, where a snapshot
 * stands, the restored state stands where the
 * fixture-initialized state stands, so a surface opened
 * fresh renders its persisted standings. Where no snapshot
 * stands, the load returns null and the fixture standings
 * stand exactly as they stood before this leg existed.
 *
 * A population whose state an act has already moved in
 * this session is never overwritten by the restore: the
 * leg replaces a population's state only while it is
 * still the initial object the port opened with. The leg
 * runs once per mount, however often the port re-renders.
 */
import { useEffect, useRef, type MutableRefObject } from "react";

export function useSnapshotRestore<P extends string, S>(
  states: MutableRefObject<Record<P, S>>,
  bump: () => void,
  load: (population: P) => Promise<S | null>,
  populations: readonly P[],
): void {
  const initial = useRef(states.current);
  const started = useRef(false);
  const bumpRef = useRef(bump);
  bumpRef.current = bump;
  const loadRef = useRef(load);
  loadRef.current = load;

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void (async () => {
      let restoredAny = false;
      for (const pop of populations) {
        const loaded = await loadRef.current(pop).catch(() => null);
        if (loaded && states.current[pop] === initial.current[pop]) {
          states.current[pop] = loaded;
          restoredAny = true;
        }
      }
      if (restoredAny) bumpRef.current();
    })();
    // The leg runs once per mount; the refs above carry the
    // port's current callbacks into that single run.
  }, [states, populations]);
}
