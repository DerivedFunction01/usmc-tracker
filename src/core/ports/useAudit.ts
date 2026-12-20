/** Headless port for the T11 Audit Programme surface.
 * The audit records nothing: this port carries read state
 * only (population, the programme left marked, the drilled
 * class, the provenance record open in place, the rows
 * standing shown, and the hand-off export where one stands
 * taken). No act here writes a record, so no persistence
 * call stands in this port; the surface's read-only standing
 * is a build fact, measured by the trace harness's no-entry
 * census. */
import { useCallback, useMemo, useState } from "react";
import {
  AUDIT_FIXTURES,
  buildHandoff,
  exposureClasses,
  type AuditFixture,
  type AuditPopulation,
  type AuditRecord,
  type ExposureClass,
  type HandoffExport,
} from "../audit/audit";
import { AUDIT_RECORDS } from "../audit/auditRecords";

export const PAGE_ROWS = 100;

export interface AuditPort {
  population: AuditPopulation;
  setPopulation: (p: AuditPopulation) => void;
  fixture: AuditFixture;
  records: readonly AuditRecord[];
  classes: readonly ExposureClass[];
  programmeId: string | null;
  openProgramme: (id: string) => void;
  closeProgramme: () => void;
  classLeft: string | null;
  drilled: ExposureClass | null;
  drill: (classId: string) => void;
  closeDrill: () => void;
  shownRows: number;
  showMore: () => void;
  provenanceId: string | null;
  openProvenance: (id: string | null) => void;
  handoff: HandoffExport | null;
  handoffUrl: string | null;
  takeHandoff: () => void;
}

export function useAudit(): AuditPort {
  const [population, setPopulationState] = useState<AuditPopulation>("eaf");
  const [programmeId, setProgrammeId] = useState<string | null>(null);
  const [drilledId, setDrilledId] = useState<string | null>(null);
  const [classLeft, setClassLeft] = useState<string | null>(null);
  const [shownRows, setShownRows] = useState(PAGE_ROWS);
  const [provenanceId, setProvenanceId] = useState<string | null>(null);
  const [handoff, setHandoff] = useState<HandoffExport | null>(null);
  const [handoffUrl, setHandoffUrl] = useState<string | null>(null);

  const fixture = AUDIT_FIXTURES[population];
  const records = AUDIT_RECORDS[population];
  const classes = useMemo(() => exposureClasses(records), [records]);
  const drilled = drilledId ? classes.find((c) => c.id === drilledId) ?? null : null;

  const setPopulation = useCallback((p: AuditPopulation) => {
    setPopulationState(p);
    setProgrammeId(null);
    setDrilledId(null);
    setClassLeft(null);
    setShownRows(PAGE_ROWS);
    setProvenanceId(null);
    setHandoff(null);
    setHandoffUrl(null);
  }, []);

  const openProgramme = useCallback((id: string) => {
    setProgrammeId(id);
    setDrilledId(null);
    setProvenanceId(null);
    setHandoff(null);
    setHandoffUrl(null);
  }, []);

  const closeProgramme = useCallback(() => {
    setProgrammeId(null);
    setDrilledId(null);
    setProvenanceId(null);
  }, []);

  const drill = useCallback((classId: string) => {
    setDrilledId(classId);
    setShownRows(PAGE_ROWS);
    setProvenanceId(null);
    setHandoff(null);
    setHandoffUrl(null);
  }, []);

  const closeDrill = useCallback(() => {
    if (drilled) setClassLeft(drilled.label);
    setDrilledId(null);
    setProvenanceId(null);
    setHandoff(null);
    setHandoffUrl(null);
  }, [drilled]);

  const showMore = useCallback(() => setShownRows((n) => n + PAGE_ROWS), []);
  const openProvenance = useCallback((id: string | null) => setProvenanceId(id), []);

  const takeHandoff = useCallback(() => {
    if (!drilled || !programmeId) return;
    const exp = buildHandoff(fixture, programmeId, drilled);
    setHandoff(exp);
    const blob = new Blob([JSON.stringify(exp, null, 2)], { type: "application/json" });
    setHandoffUrl(URL.createObjectURL(blob));
  }, [drilled, programmeId, fixture]);

  return useMemo(
    () => ({
      population,
      setPopulation,
      fixture,
      records,
      classes,
      programmeId,
      openProgramme,
      closeProgramme,
      classLeft,
      drilled,
      drill,
      closeDrill,
      shownRows,
      showMore,
      provenanceId,
      openProvenance,
      handoff,
      handoffUrl,
      takeHandoff,
    }),
    [population, setPopulation, fixture, records, classes, programmeId, openProgramme, closeProgramme, classLeft, drilled, drill, closeDrill, shownRows, showMore, provenanceId, openProvenance, handoff, handoffUrl, takeHandoff],
  );
}
