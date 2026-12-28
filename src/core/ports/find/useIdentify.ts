/** Headless port for Identify (fragment lookup) view. */
import { useCallback, useState } from "react";
import { store } from "../../instance";
import type { Row } from "../../db";
import {
  findOpenSessionForLocation,
  getLocationName,
  listPlatesForItem,
  searchIdentifyCandidates,
} from "../../queries";
import { humanLabel } from "../../domain/labels/humanLabels";
import { useStoreVersion } from "../store/useStoreSubscription";

export interface IdentifyPort {
  ready: boolean;
  fragment: string;
  setFragment: (value: string) => void;
  candidates: Row[] | null;
  chosen: Row | null;
  chosenLocationName: string | null;
  chosenLocationId: string | null;
  chosenOpenSessionId: string | null;
  /** The first plate the chosen item stands on, with its callout
   * there: the identify act's plate landing. */
  chosenPlateId: string | null;
  chosenPlateCallout: string | null;
  search: () => void;
  /** Resolve an explicit code (a scan capture, or the code-entry
   * fallback's typed code) through the same candidate search the
   * fragment entry runs: the code stands as the fragment and the
   * search runs on its value in the same act, so a scan never
   * waits on a state round-trip (SN-10). */
  searchCode: (code: string) => void;
  selectCandidate: (candidate: Row) => void;
}

export function useIdentify(): IdentifyPort {
  useStoreVersion();
  const [fragment, setFragment] = useState("");
  const [candidates, setCandidates] = useState<Row[] | null>(null);
  const [chosen, setChosen] = useState<Row | null>(null);

  const runSearch = useCallback((value: string) => {
    const db = store.db;
    if (!db) return;
    const f = value.trim();
    if (!f) {
      setCandidates(null);
      return;
    }
    setChosen(null);
    setCandidates(
      searchIdentifyCandidates(db, f, 50).map((c) => ({
        ...c,
        basis_label: humanLabel(c.basis_class) || null,
      })),
    );
  }, []);

  const search = useCallback(() => runSearch(fragment), [fragment, runSearch]);

  const searchCode = useCallback(
    (code: string) => {
      setFragment(code);
      runSearch(code);
    },
    [runSearch],
  );

  const selectCandidate = useCallback((candidate: Row) => {
    setChosen(candidate);
  }, []);

  const db = store.db;
  const chosenLocationName =
    db && chosen && chosen.location_id
      ? getLocationName(db, String(chosen.location_id))
      : null;
  const chosenLocationId = chosen && chosen.location_id ? String(chosen.location_id) : null;
  const chosenOpenSession =
    db && chosenLocationId ? findOpenSessionForLocation(db, chosenLocationId) : null;
  const chosenPlates = db && chosen ? listPlatesForItem(db, String(chosen.id)) : [];
  const chosenPlate = chosenPlates[0] ?? null;

  return {
    ready: Boolean(db),
    fragment,
    setFragment,
    candidates,
    chosen,
    chosenLocationName,
    chosenLocationId,
    chosenOpenSessionId: chosenOpenSession ? String(chosenOpenSession.id) : null,
    chosenPlateId: chosenPlate ? String(chosenPlate.plate_id) : null,
    chosenPlateCallout: chosenPlate ? String(chosenPlate.callout_no ?? "") || null : null,
    search,
    searchCode,
    selectCandidate,
  };
}
