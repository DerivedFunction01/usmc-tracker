import { useMemo, useState } from "react";
import {
  Button,
  DataTable,
  EmptyStrip,
  Field,
  Input,
  KeyValueTable,
  Select,
  StatusBanner,
  type DataTableColumn,
} from "../../ui";
import {
  DOWNTIME_SEVERITY_LABELS,
  useCountSession,
  useDowntime,
  type DowntimePeriodRecord,
  type DowntimeReservedRange,
  type DowntimeSeverity,
} from "../../core/ports";

interface Props {
  operator: string;
}

const DEFAULT_RETENTION =
  "Conditional-inspection paper 6 months; special-inspection paper until the next like inspection stands";

/** Downtime: the period arc whole (CP-44, downtime plan D-1 to D-5).
 * Open the period as a declared act, mint register lines from its
 * reserved block, generate its packet from served records, back-fit its
 * paper in propose-and-confirm form, and close it on its reconciliation
 * standing. */
export function DowntimePanel({ operator }: Props) {
  const dt = useDowntime();
  const cs = useCountSession(null);
  const [note, setNote] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [scopeKind, setScopeKind] = useState<"location" | "kit" | "population">("location");
  const [scopeRef, setScopeRef] = useState("");
  const [severity, setSeverity] = useState<DowntimeSeverity>("under_threshold");
  const [reason, setReason] = useState("");
  const [prefix, setPrefix] = useState("DT");
  const [retention, setRetention] = useState(DEFAULT_RETENTION);
  const [ranges, setRanges] = useState<DowntimeReservedRange[]>([]);
  const [wc, setWc] = useState("");
  const [wcFrom, setWcFrom] = useState("");
  const [wcTo, setWcTo] = useState("");

  const [lineWc, setLineWc] = useState("");
  const [lineSeq, setLineSeq] = useState("");
  const [lineSubject, setLineSubject] = useState("");
  const [lineAction, setLineAction] = useState("");

  const [propLine, setPropLine] = useState("");
  const [propItem, setPropItem] = useState("");
  const [propQty, setPropQty] = useState("");
  const [propIllegible, setPropIllegible] = useState(false);
  const [propProvenance, setPropProvenance] = useState("");
  const [confirmer, setConfirmer] = useState("");
  const [heldReason, setHeldReason] = useState("");
  const [attestation, setAttestation] = useState("");

  const period: DowntimePeriodRecord | null = useMemo(
    () => dt.periods.find((p) => p.periodId === selectedId) ?? dt.periods[0] ?? null,
    [dt.periods, selectedId]
  );
  const packet = useMemo(() => (period ? dt.packetFor(period) : null), [dt, period]);

  if (!dt.ready) {
    return <EmptyStrip message="No records pack stands loaded." />;
  }

  const fail = (e: unknown) => setNote(e instanceof Error ? e.message : String(e));

  const openPeriod = async () => {
    try {
      const ref = scopeKind === "population" ? "population" : scopeRef;
      if (!ref) {
        setNote("Choose the period's scope first");
        return;
      }
      if (ranges.length === 0) {
        setNote("Reserve at least one identifier range for the period");
        return;
      }
      const rec = await dt.openPeriod({
        scopeKind,
        scopeRef: ref,
        severity,
        reason,
        identifierPrefix: prefix,
        reservedRanges: ranges,
        retention,
      });
      setSelectedId(rec.periodId);
      setNote(`Period ${rec.periodId} opened`);
    } catch (e) {
      fail(e);
    }
  };

  const periodColumns: DataTableColumn<DowntimePeriodRecord>[] = [
    { key: "id", header: "Period", priority: true, cell: (p) => <span className="ui-mono">{p.periodId}</span> },
    { key: "state", header: "State", priority: true, cell: (p) => p.state },
    { key: "scope", header: "Scope", cell: (p) => `${p.scopeKind}: ${p.scopeRef}` },
    { key: "opened", header: "Opened", cell: (p) => p.openedAtIso.slice(0, 10) },
    { key: "lines", header: "Register Lines", numeric: true, cell: (p) => String(p.registerLines.length) },
    { key: "props", header: "Proposals", numeric: true, cell: (p) => String(p.proposals.length) },
  ];

  return (
    <div>
      {note && <StatusBanner tone="neutral">{note}</StatusBanner>}

      <section aria-label="Open a downtime period">
        <h3 className="ui-section-title">Open a downtime period</h3>
        <div className="ui-form-row">
          <Field label="Scope kind">
            <Select
              label="Downtime scope kind"
              value={scopeKind}
              onChange={(v) => setScopeKind(v as typeof scopeKind)}
              options={[
                { value: "location", label: "Location scope" },
                { value: "kit", label: "Kit scope" },
                { value: "population", label: "Whole population" },
              ]}
            />
          </Field>
          {scopeKind !== "population" && (
            <Field label="Scope">
              <Select
                label="Downtime scope target"
                value={scopeRef}
                onChange={setScopeRef}
                options={[
                  { value: "", label: "Choose scope" },
                  ...(scopeKind === "location" ? cs.locations : cs.kits).map((r) => ({
                    value: String(r.id),
                    label: scopeKind === "location" ? `${String(r.name)} (${String(r.id)})` : String(r.id),
                  })),
                ]}
              />
            </Field>
          )}
          <Field label="Severity">
            <Select
              label="Downtime severity class"
              value={severity}
              onChange={(v) => setSeverity(v as DowntimeSeverity)}
              options={Object.entries(DOWNTIME_SEVERITY_LABELS).map(([value, label]) => ({ value, label }))}
            />
          </Field>
          <Field label="Reason as stated">
            <Input value={reason} onChange={(e) => setReason(e.target.value)} />
          </Field>
          <Field label="Identifier prefix">
            <Input value={prefix} onChange={(e) => setPrefix(e.target.value)} size={8} />
          </Field>
          <Field label="Retention standing">
            <Input value={retention} onChange={(e) => setRetention(e.target.value)} size={40} />
          </Field>
        </div>
        <div className="ui-form-row">
          <Field label="Work center">
            <Input value={wc} onChange={(e) => setWc(e.target.value)} />
          </Field>
          <Field label="From sequence">
            <Input value={wcFrom} onChange={(e) => setWcFrom(e.target.value)} size={6} inputMode="numeric" />
          </Field>
          <Field label="To sequence">
            <Input value={wcTo} onChange={(e) => setWcTo(e.target.value)} size={6} inputMode="numeric" />
          </Field>
          <Button
            onClick={() => {
              const from = Number(wcFrom);
              const to = Number(wcTo);
              if (!wc.trim() || !(from >= 1) || !(to >= from)) {
                setNote("A reserved range names its work center and an ascending sequence span");
                return;
              }
              setRanges((prev) => [...prev, { workCenter: wc.trim(), fromSeq: from, toSeq: to }]);
              setWc("");
              setWcFrom("");
              setWcTo("");
            }}
          >
            Reserve range
          </Button>
          <Button variant="primary" onClick={() => void openPeriod()}>
            Open period
          </Button>
        </div>
        {ranges.length > 0 && (
          <p className="ui-muted">
            Reserved: {ranges.map((r) => `${r.workCenter} ${prefix}-${r.fromSeq} to ${prefix}-${r.toSeq}`).join("; ")}
          </p>
        )}
      </section>

      <DataTable
        columns={periodColumns}
        rows={dt.periods}
        rowKey={(p) => p.periodId}
        selectedKey={period?.periodId ?? null}
        onSelect={(p) => setSelectedId(p.periodId)}
        emptyMessage="No downtime periods stand on record."
        ariaLabel="Downtime periods on record"
      />

      {period && (
        <>
          <section aria-label={`Period ${period.periodId}`}>
            <h3 className="ui-section-title">
              Period {period.periodId}: {period.state}
            </h3>
            <KeyValueTable
              rows={[
                { label: "Opened by", value: period.openedBy },
                { label: "Scope", value: `${period.scopeKind}: ${period.scopeRef}` },
                { label: "Severity", value: DOWNTIME_SEVERITY_LABELS[period.severity] },
                { label: "Reason", value: period.reason },
                { label: "Retention", value: period.retention },
                {
                  label: "Reserved block",
                  value: period.reservedRanges
                    .map((r) => `${r.workCenter}: ${period.identifierPrefix}-${r.fromSeq} to ${period.identifierPrefix}-${r.toSeq}`)
                    .join("; "),
                },
              ]}
            />
          </section>

          {period.state === "open" && (
            <section aria-label="Period register">
              <h3 className="ui-section-title">Period register</h3>
              <div className="ui-form-row">
                <Field label="Work center">
                  <Select
                    label="Register line work center"
                    value={lineWc}
                    onChange={setLineWc}
                    options={[
                      { value: "", label: "Choose work center" },
                      ...period.reservedRanges.map((r) => ({ value: r.workCenter, label: r.workCenter })),
                    ]}
                  />
                </Field>
                <Field label="Sequence">
                  <Input value={lineSeq} onChange={(e) => setLineSeq(e.target.value)} size={6} inputMode="numeric" />
                </Field>
                <Field label="Subject">
                  <Input value={lineSubject} onChange={(e) => setLineSubject(e.target.value)} />
                </Field>
                <Field label="Action">
                  <Input value={lineAction} onChange={(e) => setLineAction(e.target.value)} />
                </Field>
                <Button
                  onClick={() => {
                    void dt
                      .appendRegisterLine(period, {
                        workCenter: lineWc,
                        seq: Number(lineSeq),
                        subjectRef: lineSubject,
                        action: lineAction,
                      })
                      .then(() => {
                        setLineSeq("");
                        setLineSubject("");
                        setLineAction("");
                        setNote("Register line minted from the reserved block");
                      })
                      .catch(fail);
                  }}
                >
                  Mint register line
                </Button>
              </div>
              <DataTable
                columns={[
                  { key: "id", header: "Identifier", priority: true, cell: (l) => <span className="ui-mono">{l.lineId}</span> },
                  { key: "subject", header: "Subject", priority: true, cell: (l) => l.subjectRef },
                  { key: "action", header: "Action", cell: (l) => l.action },
                  { key: "by", header: "Initiator", cell: (l) => l.initiator },
                ]}
                rows={[...period.registerLines].sort((a, b) => a.seq - b.seq)}
                rowKey={(l) => l.lineId}
                emptyMessage="The register stands empty; an action not in the register is not an action of the period."
                ariaLabel="Period register lines"
              />
            </section>
          )}

          {packet && (
            <section aria-label="Period packet">
              <div className="ui-form-row">
                <h3 className="ui-section-title">Period packet</h3>
                <Button size="compact" variant="primary" onClick={() => window.print()}>
                  Print packet
                </Button>
              </div>
              <KeyValueTable
                rows={[
                  { label: "Period", value: packet.periodId },
                  { label: "Opened", value: `${packet.openedBy}, ${packet.openedAtLabel}` },
                  { label: "Reserved block", value: packet.reservedBlock.join("; ") },
                  { label: "Retention", value: packet.retention },
                ]}
              />
              <DataTable
                columns={[
                  { key: "id", header: "Item", priority: true, cell: (r) => <span className="ui-mono">{r.itemId}</span> },
                  { key: "name", header: "Nomenclature", priority: true, cell: (r) => r.nomenclature },
                  {
                    key: "expected",
                    header: "Book",
                    numeric: true,
                    cell: (r) => (r.expectedQty === null ? "" : String(r.expectedQty)),
                  },
                  { key: "count", header: "Count", cell: () => "" },
                ]}
                rows={packet.countItems}
                rowKey={(r) => r.itemId}
                emptyMessage="No items stand in the period's scope."
                ariaLabel="Period count sheet"
              />
            </section>
          )}

          {period.state === "open" && (
            <section aria-label="Back-fit intake">
              <h3 className="ui-section-title">Back-fit intake</h3>
              <div className="ui-form-row">
                <Field label="Register line">
                  <Select
                    label="Back-fit register line"
                    value={propLine}
                    onChange={setPropLine}
                    options={[
                      { value: "", label: "Choose register line" },
                      ...period.registerLines.map((l) => ({ value: l.lineId, label: l.lineId })),
                    ]}
                  />
                </Field>
                <Field label="Item">
                  <Input value={propItem} onChange={(e) => setPropItem(e.target.value)} />
                </Field>
                <Field label="Counted quantity">
                  <Input value={propQty} onChange={(e) => setPropQty(e.target.value)} size={6} inputMode="numeric" />
                </Field>
                <Field label="Form copy (provenance)">
                  <Input value={propProvenance} onChange={(e) => setPropProvenance(e.target.value)} />
                </Field>
                <Button
                  onClick={() => {
                    void dt
                      .propose(period, {
                        registerLineId: propLine,
                        itemId: propItem.trim(),
                        countedQty: propIllegible ? null : Number(propQty),
                        illegible: propIllegible,
                        provenance: propProvenance,
                      })
                      .then(() => {
                        setPropItem("");
                        setPropQty("");
                        setPropIllegible(false);
                        setNote("Proposal staged against the period");
                      })
                      .catch(fail);
                  }}
                >
                  Stage proposal
                </Button>
                <Button
                  variant={propIllegible ? "primary" : "secondary"}
                  aria-pressed={propIllegible}
                  onClick={() => setPropIllegible((v) => !v)}
                >
                  Illegible
                </Button>
              </div>
              <div className="ui-form-row">
                <Field label="Confirmer (never the originator)">
                  <Input value={confirmer} onChange={(e) => setConfirmer(e.target.value)} placeholder={operator} />
                </Field>
                <Field label="Held reason or conflict ground">
                  <Input value={heldReason} onChange={(e) => setHeldReason(e.target.value)} size={32} />
                </Field>
              </div>
              <DataTable
                columns={[
                  { key: "line", header: "Register Line", priority: true, cell: (p) => <span className="ui-mono">{p.registerLineId}</span> },
                  { key: "item", header: "Item", priority: true, cell: (p) => <span className="ui-mono">{p.itemId}</span> },
                  { key: "qty", header: "Counted", numeric: true, cell: (p) => (p.illegible ? "Illegible" : String(p.countedQty ?? "")) },
                  { key: "state", header: "State", cell: (p) => p.state },
                  { key: "by", header: "Originator", cell: (p) => p.originator },
                  {
                    key: "decide",
                    header: "Decide",
                    cell: (p) =>
                      p.state === "proposed" ? (
                        <span className="ui-form-row">
                          <Button size="compact" onClick={() => void dt.decide(period, p.proposalId, "confirmed", confirmer || operator).then(() => setNote("Proposal confirmed and landed")).catch(fail)}>
                            Confirm
                          </Button>
                          <Button size="compact" onClick={() => void dt.decide(period, p.proposalId, "held", confirmer || operator, heldReason).then(() => setNote("Proposal held with its filing named")).catch(fail)}>
                            Hold
                          </Button>
                          <Button size="compact" onClick={() => void dt.decide(period, p.proposalId, "conflict", confirmer || operator, heldReason).then(() => setNote("Proposal decided as a conflict")).catch(fail)}>
                            Conflict
                          </Button>
                        </span>
                      ) : (
                        <span>{p.decidedBy ?? ""}</span>
                      ),
                  },
                ]}
                rows={period.proposals}
                rowKey={(p) => p.proposalId}
                emptyMessage="No back-fit proposals stand against this period."
                ariaLabel="Back-fit proposals"
              />
            </section>
          )}

          {period.state === "open" && (
            <section aria-label="Close the period">
              <h3 className="ui-section-title">Close the period</h3>
              <div className="ui-form-row">
                <Field label="Attestation">
                  <Input value={attestation} onChange={(e) => setAttestation(e.target.value)} size={48} />
                </Field>
                <Button
                  variant="primary"
                  armable
                  armLabel="Close period?"
                  onClick={() => {
                    void dt
                      .closePeriod(period, attestation)
                      .then(() => setNote("Period closed on its reconciliation standing"))
                      .catch(fail);
                  }}
                >
                  Close period
                </Button>
              </div>
            </section>
          )}

          {period.state === "closed" && period.closing && (
            <section aria-label="Closing reconciliation">
              <h3 className="ui-section-title">Closing reconciliation</h3>
              <KeyValueTable
                rows={[
                  { label: "Closed by", value: period.closing.closedBy },
                  { label: "Matched (confirmed landings)", value: String(period.closing.matchedCount) },
                  { label: "Conflicts", value: String(period.closing.conflictCount) },
                  {
                    label: "Held proposals",
                    value:
                      period.closing.held.length === 0
                        ? "None"
                        : period.closing.held.map((h) => `${h.proposalId}: ${h.heldReason}`).join("; "),
                  },
                  {
                    label: "Register gaps (no proposal, no disposition)",
                    value: period.closing.orphanLineIds.length === 0 ? "None" : period.closing.orphanLineIds.join(", "),
                  },
                  { label: "Attestation", value: period.closing.attestation },
                  { label: "Retention", value: period.retention },
                ]}
              />
            </section>
          )}
        </>
      )}
    </div>
  );
}
