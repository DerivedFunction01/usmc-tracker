import { useEffect, useMemo, useRef, useState } from "react";
import {
  Badge,
  Button,
  DataTable,
  Drawer,
  EmptyStrip,
  Field,
  FileTrigger,
  FilterBar,
  Input,
  KeyValueTable,
  Modal,
  SectionTabs,
  Select,
  SplitPane,
  StatusDot,
  ZoomStage,
  type DataTableColumn,
  type StatusTone,
} from "../../ui";
import {
  itemMatchesSearch,
  useCountSession,
  useDocuments,
  useItemCustodyEvents,
  useItemMovements,
  useKitSplits,
  useLifecycleActs,
  useRegister,
  type AnchoredProcedure,
  type CustodyEventRecord,
  type LifecycleActKind,
  type RegisterOptions,
  type Row,
  type ViewKey,
} from "../../core/ports";
import {
  CONDITION_CODE_OPTIONS,
  cleanText,
  formatConditionCode,
  formatProvenance,
  hasDisplayValue,
  humanLabel,
} from "../../core/ports/facades/labels";
import { fscOfNsn } from "../../core/ports/facades/identifiers";
import { formatDisplayDateTime } from "../../core/ports/facades/dates";
import {
  buildPartsRequestPacket,
  partsRequestPacketFilename,
  renderPartsRequestPacket,
} from "../../core/ports/facades/partsRequest";
import { downloadBlob } from "../../core/ports/facades/ioUtils";

function label(item: Row): string {
  return String(item.canonical_name || item.name_as_written || item.id);
}

function custodyParties(e: CustodyEventRecord): string {
  if (e.fromPerson && e.toPerson) return `${e.fromPerson} to ${e.toPerson}`;
  if (e.toPerson) return `to ${e.toPerson}`;
  if (e.fromPerson) return `from ${e.fromPerson}`;
  return "";
}

function statusTone(raw: unknown): StatusTone {
  const s = String(raw ?? "").toLowerCase();
  if (!s) return "muted";
  if (s.includes("verified") || s.includes("ok") || s.includes("nominal") || s === "settled") return "ok";
  if (s.includes("missing") || s.includes("short") || s.includes("zero") || s.includes("damaged")) return "bad";
  if (s.includes("await") || s.includes("pending") || s.includes("unverif") || s.includes("discrep")) return "warn";
  return "muted";
}

function buildIdentityLine(item: Row): string {
  const parts: string[] = [];
  if (hasDisplayValue(item.part_number)) parts.push(`Part ${cleanText(item.part_number)}`);
  if (hasDisplayValue(item.nsn)) parts.push(`NSN ${cleanText(item.nsn)}`);
  if (hasDisplayValue(item.cage)) parts.push(`CAGE ${cleanText(item.cage)}`);
  if (hasDisplayValue(item.commercial_equivalent)) {
    const equivFor = cleanText(item.commercial_equivalent_for);
    parts.push(
      equivFor
        ? `Equivalent ${cleanText(item.commercial_equivalent)} (for ${equivFor})`
        : `Equivalent ${cleanText(item.commercial_equivalent)}`,
    );
  }
  if (hasDisplayValue(item.local_control_number)) {
    parts.push(`Local control ${cleanText(item.local_control_number)}`);
  }
  return parts.join(", ");
}

function qtyDisplay(item: Row): string {
  const oh = cleanText(item.qty_on_hand_raw) || cleanText(item.qty_on_hand_num);
  const req = cleanText(item.qty_required_raw);
  if (oh && req) return `${oh} / ${req}`;
  if (oh) return `${oh} OH`;
  if (req) return `Not recorded / ${req}`;
  return "Not recorded";
}

function partNsnDisplay(item: Row): { primary: string; secondary: string } {
  const pn = cleanText(item.part_number);
  const nsn = cleanText(item.nsn);
  if (pn && nsn) return { primary: pn, secondary: nsn };
  if (pn) return { primary: pn, secondary: "" };
  if (nsn) return { primary: nsn, secondary: "" };
  return { primary: "-", secondary: "" };
}

function useBelowDesktop(): boolean {
  const [below, setBelow] = useState<boolean>(
    () => typeof window !== "undefined" && window.innerWidth < 1280,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1279px)");
    const onChange = () => setBelow(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return below;
}

interface Props {
  initialOptions?: RegisterOptions | null;
  initialItemId?: string | null;
  onClearExternalFilter?: () => void;
  onNavigate?: (view: ViewKey, param?: string | null) => void;
  operator?: string;
}

type DetailSegment = "record" | "containment" | "lifecycle" | "history";

const LIFECYCLE_ACT_KINDS: LifecycleActKind[] = [
  "turn_in",
  "cannibalization",
  "installation",
  "consumption",
  "survey",
  "disposition",
  "calibration_open",
  "calibration_close",
  "fod_walkdown",
  "service",
];

interface RegisterJournal {
  search: string;
  statusFilter: string;
  system: { v: string | null } | null;
  inspectedId: string | null;
  segment: DetailSegment;
  scrollTop: number;
}

/** The surface's standing state, journaled per population: leaving
 * the surface (for the inspect route above all) and returning
 * restores it field for field. */
const journalByPopulation = new Map<string, RegisterJournal>();

/** Register: FilterBar over the one DataTable, the Inspector beside
 * it on desktop and over it as a drawer below desktop width. The
 * Inspector is the only detail form: the singular record stands in
 * it segmented (Record, Containment, Lifecycle, History). */
export function Register({ initialOptions, initialItemId, onClearExternalFilter, onNavigate, operator }: Props) {
  const counts = useCountSession(null);
  const [system, setSystem] = useState<{ v: string | null } | null>(null);
  const [localSearch, setLocalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [note, setNote] = useState("");
  const [condCode, setCondCode] = useState("");
  const [condNote, setCondNote] = useState("");
  const [condMsg, setCondMsg] = useState("");
  const [inspectedId, setInspectedId] = useState<string | null>(initialItemId ?? null);
  const [openPhotoId, setOpenPhotoId] = useState<string | null>(null);
  const [segment, setSegment] = useState<DetailSegment>("record");
  const [lcKind, setLcKind] = useState<LifecycleActKind>("turn_in");
  const [lcNote, setLcNote] = useState("");
  const [lcTarget, setLcTarget] = useState("");
  const [lcCalDue, setLcCalDue] = useState("");
  const [lcMeter, setLcMeter] = useState("");
  const [lcMsg, setLcMsg] = useState("");
  const [prQty, setPrQty] = useState("");
  const [prDisc, setPrDisc] = useState("");
  const [prMsg, setPrMsg] = useState("");
  const [openProc, setOpenProc] = useState<AnchoredProcedure | null>(null);
  const lifecycleActs = useLifecycleActs(inspectedId);
  const itemMovements = useItemMovements(inspectedId);
  const itemCustodyEvents = useItemCustodyEvents(inspectedId);
  const kitSplits = useKitSplits();
  const belowDesktop = useBelowDesktop();
  const fileRef = useRef<HTMLInputElement>(null);
  const restoredForRef = useRef<string | null>(null);

  useEffect(() => {
    if (initialItemId) setInspectedId(initialItemId);
  }, [initialItemId]);

  const activeOptions = initialOptions ?? undefined;
  const reg = useRegister(system, inspectedId, activeOptions);
  const population = reg.population;

  // Restore the journaled state for this population, once it stands.
  useEffect(() => {
    if (!reg.ready || !population || restoredForRef.current === population) return;
    restoredForRef.current = population;
    const saved = journalByPopulation.get(population);
    if (!saved) return;
    setLocalSearch(saved.search);
    setStatusFilter(saved.statusFilter);
    setSystem(saved.system);
    setSegment(saved.segment);
    if (!initialItemId) setInspectedId(saved.inspectedId);
    const main = document.querySelector(".ui-app-main");
    if (main && saved.scrollTop > 0) {
      requestAnimationFrame(() => {
        main.scrollTop = saved.scrollTop;
      });
    }
  }, [reg.ready, population, initialItemId]);

  // Journal the standing state as it changes, and at unmount.
  useEffect(() => {
    if (!population) return;
    const main = document.querySelector(".ui-app-main");
    journalByPopulation.set(population, {
      search: localSearch,
      statusFilter,
      system,
      inspectedId,
      segment,
      scrollTop: main?.scrollTop ?? journalByPopulation.get(population)?.scrollTop ?? 0,
    });
  }, [population, localSearch, statusFilter, system, inspectedId, segment]);

  useEffect(() => {
    return () => {
      if (!population) return;
      const main = document.querySelector(".ui-app-main");
      const prev = journalByPopulation.get(population);
      if (prev && main) journalByPopulation.set(population, { ...prev, scrollTop: main.scrollTop });
    };
  }, [population]);

  const statusOptions = useMemo(() => {
    const seen = new Map<string, number>();
    for (const r of reg.items) {
      const k = String(r.verification_status ?? "").trim() || "__unset__";
      seen.set(k, (seen.get(k) ?? 0) + 1);
    }
    return [...seen.entries()]
      .map(([value, count]) => ({
        value,
        label: value === "__unset__" ? "Unverified" : humanLabel(value) || value,
        count,
      }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  }, [reg.items]);

  const filteredItems = useMemo(() => {
    return reg.items.filter((row) => {
      if (statusFilter) {
        const st = String(row.verification_status ?? "").trim() || "__unset__";
        if (st !== statusFilter) return false;
      }
      if (!itemMatchesSearch(row, localSearch)) return false;
      return true;
    });
  }, [reg.items, localSearch, statusFilter]);

  useEffect(() => {
    setCondMsg("");
  }, [inspectedId]);

  useEffect(() => {
    setCondCode(reg.itemCondition.conditionCode);
    setCondNote(reg.itemCondition.conditionNote);
  }, [inspectedId, reg.itemCondition.conditionCode, reg.itemCondition.conditionNote]);

  if (!reg.ready) return <p>Import a records pack to open the register.</p>;

  const hasExtFilter = Boolean(
    activeOptions &&
      (activeOptions.shortfallClass ||
        activeOptions.fscGroup ||
        activeOptions.locationId ||
        activeOptions.conditionStatus ||
        activeOptions.unlocatedOnly ||
        activeOptions.search),
  );

  const hasLocalFilter = Boolean(localSearch.trim() || statusFilter || system);
  const activeFilterLabels = [
    localSearch.trim() ? `"${localSearch.trim()}"` : null,
    system ? (system.v === null ? "Unassigned" : system.v) : null,
    statusFilter
      ? (statusOptions.find((o) => o.value === statusFilter)?.label ?? statusFilter)
      : null,
  ].filter((label): label is string => label !== null);
  const inspectedRow = inspectedId
    ? filteredItems.find((r) => String(r.id) === inspectedId) ?? reg.item
    : null;

  const docs = useDocuments(population);
  const itemProcedures: AnchoredProcedure[] = useMemo(() => {
    if (!inspectedId) return [];
    const byKey = new Map<string, AnchoredProcedure>();
    for (const proc of docs.proceduresForItem(inspectedId)) byKey.set(`${proc.tm}:${proc.para}`, proc);
    const plateId = inspectedRow ? cleanText(inspectedRow.plate_id) : "";
    if (plateId) {
      for (const proc of docs.proceduresForFigure(plateId)) byKey.set(`${proc.tm}:${proc.para}`, proc);
    }
    return [...byKey.values()];
  }, [docs, inspectedId, inspectedRow]);

  const columns: DataTableColumn<Row>[] = [
    { key: "id", header: "ID", priority: true, cell: (r) => <span className="ui-mono">{String(r.id)}</span> },
    {
      key: "name",
      header: "Name / Title",
      priority: true,
      cell: (r) => {
        const sysName = cleanText(r.system_or_kit) || "Unassigned";
        const text =
          label(r).trim() !== String(r.id).trim()
            ? label(r)
            : sysName !== "Unassigned"
              ? `${sysName} item`
              : "Open item details";
        return <span>{text}</span>;
      },
    },
    {
      key: "part",
      header: "Part / NSN",
      cell: (r) => {
        const ids = partNsnDisplay(r);
        return (
          <span>
            <div>{ids.primary}</div>
            {ids.secondary && <div className="ui-muted">{ids.secondary}</div>}
          </span>
        );
      },
    },
    {
      key: "system",
      header: "System / Location",
      cell: (r) => {
        const sysName = cleanText(r.system_or_kit) || "Unassigned";
        const fsc = fscOfNsn(r.nsn, "");
        return (
          <span>
            <div>{sysName}</div>
            {fsc && <div className="ui-muted">FSC {fsc}</div>}
          </span>
        );
      },
    },
    {
      key: "status",
      header: "Status",
      priority: true,
      cell: (r) => (
        <span>
          <StatusDot tone={statusTone(r.verification_status)} />{" "}
          {humanLabel(r.verification_status) || "Unverified"}
        </span>
      ),
    },
    { key: "qty", header: "Qty (OH / REQ)", numeric: true, cell: (r) => qtyDisplay(r) },
  ];

  const inspector = inspectedRow && (
    <div className="ui-inspector" aria-label="Item detail inspector">
      <div className="ui-inspector-head">
        <h3 className="ui-inspector-title">
          {label(inspectedRow).trim() !== String(inspectedRow.id).trim()
            ? label(inspectedRow)
            : cleanText(inspectedRow.system_or_kit) || "Record details"}
        </h3>
        <Badge tone="neutral" mono>
          {String(inspectedRow.id)}
        </Badge>
        {onNavigate && (
          <Button
            size="compact"
            onClick={() => {
              const id = counts.openSession(
                { itemId: String(inspectedRow.id) },
                operator || "operator",
                counts.policy.blindDefault ? "blind" : "sighted"
              );
              onNavigate("sessions", id);
            }}
          >
            Count this item
          </Button>
        )}
      </div>
      <SectionTabs
        ariaLabel="Record segments"
        tabs={[
          { id: "record", label: "Record" },
          { id: "containment", label: "Containment" },
          { id: "lifecycle", label: "Lifecycle" },
          { id: "history", label: "History" },
        ]}
        activeId={segment}
        onSelect={(id) => setSegment(id as DetailSegment)}
      />
      {segment === "record" && (
        <>
          <KeyValueTable
            rows={[
              ...(buildIdentityLine(inspectedRow)
                ? [{ label: "Identity", value: buildIdentityLine(inspectedRow) }]
                : []),
              ...(fscOfNsn(inspectedRow.nsn, "")
                ? [{ label: "FSC", value: fscOfNsn(inspectedRow.nsn, "") }]
                : []),
              ...(cleanText(inspectedRow.system_or_kit)
                ? [{ label: "System", value: cleanText(inspectedRow.system_or_kit) }]
                : []),
              ...(cleanText(inspectedRow.part_number)
                ? [{ label: "Part No.", value: cleanText(inspectedRow.part_number) }]
                : []),
              ...(cleanText(inspectedRow.nsn)
                ? [{ label: "NSN", value: cleanText(inspectedRow.nsn) }]
                : []),
              ...(cleanText(inspectedRow.qty_required_raw)
                ? [{ label: "Required", value: cleanText(inspectedRow.qty_required_raw) }]
                : []),
              {
                label: "On hand",
                value:
                  cleanText(inspectedRow.qty_on_hand_raw) ||
                  cleanText(inspectedRow.qty_on_hand_num) ||
                  "Not recorded",
              },
              {
                label: "Status",
                value: humanLabel(inspectedRow.verification_status) || "Unverified",
              },
            ]}
          />
          <section aria-label="Item media">
            <h4 className="ui-section-title">Media ({reg.photos.length})</h4>
            <div role="list" className="ui-reg-photos">
              {reg.photos.map((p) => {
                const url = reg.photoUrls[String(p.id)];
                const caption = String(p.caption ?? "");
                return url ? (
                  <button
                    type="button"
                    role="listitem"
                    key={String(p.id)}
                    className="ui-reg-photo"
                    onClick={() => setOpenPhotoId(String(p.id))}
                    aria-label={caption ? `Open photograph: ${caption}` : "Open photograph"}
                  >
                    <img src={url} alt={caption} />
                    {caption ? <span>{caption}</span> : null}
                  </button>
                ) : (
                  <div role="listitem" key={String(p.id)} className="ui-reg-photo-static">
                    {caption ? <span>{caption}</span> : null}
                    <span>No rendition held for this photograph.</span>
                  </div>
                );
              })}
              {reg.photos.length === 0 && <EmptyStrip message="No photographs held against this item." />}
            </div>
            {(() => {
              const openPhoto = reg.photos.find((p) => String(p.id) === openPhotoId) ?? null;
              const openUrl = openPhoto ? reg.photoUrls[String(openPhoto.id)] : undefined;
              if (!openPhoto || !openUrl) return null;
              return (
                <Modal
                  open={openPhotoId !== null}
                  title={String(openPhoto.caption ?? "") || "Photograph"}
                  onClose={() => setOpenPhotoId(null)}
                >
                  <ZoomStage ariaLabel="Photograph">
                    <img
                      src={openUrl}
                      alt={String(openPhoto.caption ?? "")}
                      style={{ maxWidth: "100%", height: "auto", display: "block" }}
                    />
                  </ZoomStage>
                </Modal>
              );
            })()}
            <div className="ui-form-row">
              <FileTrigger
                ref={fileRef}
                accept="image/*"
                size="compact"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (!file || !inspectedId) return;
                  try {
                    const id = await reg.attachPhoto(inspectedId, file, "");
                    setNote(`Photograph attached as ${id}; export the asset-delta pack to move it`);
                  } catch (err) {
                    setNote(`Attach refused: ${err instanceof Error ? err.message : String(err)}`);
                  }
                }}
              >
                Attach a photograph
              </FileTrigger>
              {note && <span className="ui-muted">{note}</span>}
            </div>
          </section>
          {itemProcedures.length > 0 && (
            <section aria-label="Item procedures">
              <h4 className="ui-section-title">Procedures ({itemProcedures.length})</h4>
              <div className="ui-form-row">
                {itemProcedures.map((proc) => (
                  <Button
                    key={`${proc.tm}:${proc.para}`}
                    size="compact"
                    onClick={() => setOpenProc(proc)}
                  >
                    {`${proc.tm}, para ${proc.para}: ${proc.title}`}
                  </Button>
                ))}
              </div>
              <Modal
                open={openProc !== null}
                title={openProc ? `${openProc.tm}, para ${openProc.para}` : ""}
                onClose={() => setOpenProc(null)}
              >
                {openProc && (
                  <>
                    <p className="ui-muted">
                      {openProc.manualTitle}: {openProc.title}
                    </p>
                    {openProc.text ? (
                      <div
                        style={{
                          whiteSpace: "pre-wrap",
                          overflowY: "auto",
                          maxHeight: "60vh",
                          fontFamily: "inherit",
                        }}
                      >
                        {openProc.text}
                      </div>
                    ) : (
                      <p>The catalogue anchors this task; its text does not stand in the carried corpus.</p>
                    )}
                  </>
                )}
              </Modal>
            </section>
          )}
        </>
      )}
      {segment === "containment" && (
        <KeyValueTable
          rows={[
            {
              label: "Location",
              value: reg.containment.locationName
                ? `${reg.containment.locationName} (${cleanText(inspectedRow.location_id)})`
                : "Unlocated",
            },
            ...(cleanText(inspectedRow.plate_id)
              ? [
                  {
                    label: "Plate",
                    value: cleanText(inspectedRow.callout_no)
                      ? `${cleanText(inspectedRow.plate_id)}, callout ${cleanText(inspectedRow.callout_no)}`
                      : cleanText(inspectedRow.plate_id),
                  },
                ]
              : []),
            ...(cleanText(inspectedRow.system_or_kit)
              ? [{ label: "System or kit", value: cleanText(inspectedRow.system_or_kit) }]
              : []),
            ...(reg.containment.kits.length > 0
              ? [{ label: "Kit membership", value: reg.containment.kits.join(", ") }]
              : []),
            ...reg.containment.kits.flatMap((kitId) => {
              const split = kitSplits.find((s) => s.kitId === kitId);
              if (!split) return [];
              const standing =
                split.splitStanding === "intact"
                  ? `intact, ${split.memberCount} members at one location`
                  : split.splitStanding === "unlocated"
                    ? `unlocated, ${split.memberCount} members standing nowhere`
                    : `split across ${split.distinctLocations} locations, ${split.memberCount} members`;
              return [{ label: `Kit split (${kitId})`, value: standing }];
            }),
          ]}
        />
      )}
      {segment === "lifecycle" && (
        <>
          <KeyValueTable
            rows={[
              {
                label: "Condition code",
                value: formatConditionCode(reg.itemCondition.conditionCode) || "Not recorded",
              },
              ...(reg.itemCondition.conditionNote
                ? [{ label: "Condition note", value: reg.itemCondition.conditionNote }]
                : []),
              {
                label: "Verification",
                value: humanLabel(inspectedRow.verification_status) || "Unverified",
              },
              ...(formatProvenance(inspectedRow.basis_class, inspectedRow.verification_status, inspectedRow.settled_by)
                ? [
                    {
                      label: "Provenance",
                      value: formatProvenance(
                        inspectedRow.basis_class,
                        inspectedRow.verification_status,
                        inspectedRow.settled_by,
                      ),
                    },
                  ]
                : []),
              ...(cleanText(inspectedRow.source_ref)
                ? [{ label: "Source", value: cleanText(inspectedRow.source_ref) }]
                : []),
            ]}
          />
          <section aria-label="Condition record">
            <div className="ui-form-grid">
              <Field label="Code">
                <Select
                  label="Condition code"
                  compact
                  value={condCode}
                  onChange={(val) => setCondCode(val)}
                  options={CONDITION_CODE_OPTIONS}
                />
              </Field>
              <Field label="Note">
                <Input
                  value={condNote}
                  onChange={(e) => setCondNote(e.target.value)}
                  placeholder="Inspection observation or deficiency note"
                />
              </Field>
              <div>
                <Button
                  size="compact"
                  variant="primary"
                  onClick={() => {
                    if (!inspectedId) return;
                    try {
                      reg.updateCondition(inspectedId, condCode, condNote);
                      setCondMsg("Condition saved.");
                    } catch (err) {
                      setCondMsg(`Save failed: ${err instanceof Error ? err.message : String(err)}`);
                    }
                  }}
                >
                  Save condition
                </Button>
              </div>
              {condMsg && <p className="ui-muted">{condMsg}</p>}
            </div>
          </section>
          <section aria-label="Lifecycle acts">
            <h3 className="ui-section-title">Lifecycle Acts</h3>
            <div className="ui-form-grid">
              <Field label="Act kind">
                <Select
                  label="Lifecycle act kind"
                  compact
                  value={lcKind}
                  onChange={(val) => setLcKind(val as LifecycleActKind)}
                  options={LIFECYCLE_ACT_KINDS.map((k) => ({
                    value: k,
                    label: humanLabel(k) || k,
                  }))}
                />
              </Field>
              <Field label="Note">
                <Input
                  value={lcNote}
                  onChange={(e) => setLcNote(e.target.value)}
                  placeholder="Act note (required)"
                />
              </Field>
              {(lcKind === "cannibalization" || lcKind === "installation") && (
                <Field label="Target item">
                  <Input
                    value={lcTarget}
                    onChange={(e) => setLcTarget(e.target.value)}
                    placeholder="Receiving item ID (required)"
                  />
                </Field>
              )}
              {lcKind === "calibration_close" && (
                <Field label="Calibration due">
                  <Input
                    value={lcCalDue}
                    onChange={(e) => setLcCalDue(e.target.value)}
                    placeholder="ISO date (required)"
                  />
                </Field>
              )}
              {lcKind === "service" && (
                <Field label="Meter reading">
                  <Input
                    value={lcMeter}
                    onChange={(e) => setLcMeter(e.target.value)}
                    placeholder="Meter reading at service (required)"
                  />
                </Field>
              )}
              <div>
                <Button
                  size="compact"
                  variant="primary"
                  onClick={async () => {
                    if (!inspectedId) return;
                    try {
                      await lifecycleActs.perform(lcKind, lcNote, {
                        targetItemId: lcTarget.trim() || null,
                        calibrationDueIso: lcCalDue.trim() || null,
                        meterReading: lcMeter.trim() ? Number(lcMeter) : null,
                      });
                      setLcMsg("Act recorded.");
                      setLcNote("");
                      setLcTarget("");
                      setLcCalDue("");
                      setLcMeter("");
                    } catch (err) {
                      setLcMsg(`Act failed: ${err instanceof Error ? err.message : String(err)}`);
                    }
                  }}
                >
                  Record Act
                </Button>
              </div>
              {lcMsg && <p className="ui-muted">{lcMsg}</p>}
            </div>
            <div role="list" aria-label="Performed lifecycle acts">
              {lifecycleActs.acts.map((a) => (
                <div role="listitem" key={a.actId}>
                  {humanLabel(a.kind) || a.kind} {formatDisplayDateTime(a.recordedAtIso)}: {a.note} ({a.author})
                  {a.meterReading !== null && a.meterReading !== undefined
                    ? `, meter reading ${a.meterReading}`
                    : ""}
                </div>
              ))}
              {lifecycleActs.acts.length === 0 && (
                <EmptyStrip message="No lifecycle acts stand performed on this record." />
              )}
            </div>
          </section>
          <section aria-label="Parts request packet">
            <h3 className="ui-section-title">Parts Request</h3>
            <div className="ui-form-grid">
              <Field label="Quantity">
                <Input
                  value={prQty}
                  onChange={(event) => setPrQty(event.target.value)}
                  placeholder="Quantity requested (required)"
                />
              </Field>
              <Field label="Discrepancy">
                <Input
                  value={prDisc}
                  onChange={(event) => setPrDisc(event.target.value)}
                  placeholder="Discrepancy the request answers (required)"
                />
              </Field>
              <div>
                <Button
                  size="compact"
                  variant="primary"
                  onClick={() => {
                    const result = buildPartsRequestPacket({
                      itemId: String(inspectedRow.id ?? ""),
                      nomenclature: label(inspectedRow),
                      nsn: cleanText(inspectedRow.nsn),
                      partNumber: cleanText(inspectedRow.part_number),
                      cage: cleanText(inspectedRow.cage),
                      plateId: cleanText(inspectedRow.plate_id),
                      calloutNo: cleanText(inspectedRow.callout_no),
                      quantity: Number(prQty),
                      discrepancy: prDisc,
                    });
                    if (!result.ok) {
                      setPrMsg(`Packet refused: missing ${result.missing.join(", ")}`);
                      return;
                    }
                    downloadBlob(
                      renderPartsRequestPacket(result.packet),
                      partsRequestPacketFilename(result.packet),
                      "text/plain",
                    );
                    setPrMsg(`Packet produced: ${partsRequestPacketFilename(result.packet)}`);
                  }}
                >
                  Produce packet
                </Button>
              </div>
              {prMsg && <p className="ui-muted">{prMsg}</p>}
            </div>
          </section>
        </>
      )}
      {segment === "history" && (
        <div role="list" aria-label="Record history">
          {reg.history.adjustments.map((a) => (
            <div role="listitem" key={String(a.id)}>
              Count adjustment {String(a.adjusted_on ?? "")}: recount {String(a.recount_qty ?? "")}
              {a.reason ? `, ${String(a.reason)}` : ""} ({String(a.author ?? "")})
            </div>
          ))}
          {reg.history.shortfalls.map((s) => (
            <div role="listitem" key={String(s.id)}>
              Shortfall {humanLabel(s.shortfall_class ?? s.class) || String(s.shortfall_class ?? s.class ?? "")}
              {s.note ? `: ${String(s.note)}` : ""}
            </div>
          ))}
          {itemMovements.movements.map((m) => (
            <div role="listitem" key={m.movementId}>
              Moved {formatDisplayDateTime(m.recordedAtIso)}: {m.fromLocationId ?? "unlocated"} to{" "}
              {m.toLocationId} ({m.reason}, {m.author})
            </div>
          ))}
          {lifecycleActs.acts.map((a) => (
            <div role="listitem" key={a.actId}>
              {humanLabel(a.kind) || a.kind} {formatDisplayDateTime(a.recordedAtIso)}: {a.note} ({a.author})
              {a.meterReading !== null && a.meterReading !== undefined
                ? `, meter reading ${a.meterReading}`
                : ""}
            </div>
          ))}
          {itemCustodyEvents.events.map((e) => (
            <div role="listitem" key={e.eventId}>
              Custody {humanLabel(e.kind) || e.kind} {formatDisplayDateTime(e.recordedAtIso)}
              {custodyParties(e) ? `: ${custodyParties(e)}` : ""}
              {e.note ? `, ${e.note}` : ""}
            </div>
          ))}
          {reg.history.adjustments.length === 0 &&
            reg.history.shortfalls.length === 0 &&
            itemMovements.movements.length === 0 &&
            lifecycleActs.acts.length === 0 &&
            itemCustodyEvents.events.length === 0 && (
              <EmptyStrip message="No adjustments, shortfalls, or movements stand on this record." />
            )}
        </div>
      )}
      {onNavigate && (
        <Button
          variant="ghost"
          size="compact"
          onClick={() => onNavigate("inspect", String(inspectedRow.id))}
        >
          Inspect model
        </Button>
      )}
    </div>
  );

  const table = (
    <DataTable
      columns={columns}
      rows={filteredItems}
      rowKey={(r) => String(r.id)}
      selectedKey={inspectedId}
      onSelect={(r) => setInspectedId(String(r.id))}
      emptyMessage="No register items match the active search or filter criteria."
      ariaLabel="Register items"
    />
  );

  return (
    <section className="ui-view" aria-label="Operator equipment register">
      <div className="ui-view-head">
        <h2 className="ui-view-title">Register</h2>
        <span className="ui-view-sub">
          {filteredItems.length.toLocaleString()} item{filteredItems.length === 1 ? "" : "s"} across{" "}
          {reg.systems.length} system{reg.systems.length === 1 ? "" : "s"}
        </span>
      </div>

      {hasExtFilter && (
        <div className="ui-form-row">
          <Badge tone="accent">
            Filter active:{" "}
            {[
              activeOptions?.shortfallClass && humanLabel(activeOptions.shortfallClass),
              activeOptions?.fscGroup && `FSC ${activeOptions.fscGroup}`,
              activeOptions?.locationId &&
                `Location ${activeOptions.locationId === "__unlocated__" ? "Unlocated" : activeOptions.locationId}`,
              activeOptions?.conditionStatus && humanLabel(activeOptions.conditionStatus),
              activeOptions?.unlocatedOnly && "Unlocated only",
              activeOptions?.search && `"${activeOptions.search}"`,
            ]
              .filter(Boolean)
              .join(", ")}{" "}
            ({reg.items.length} matching rows)
          </Badge>
          {onClearExternalFilter && (
            <Button variant="ghost" size="compact" onClick={onClearExternalFilter}>
              Clear drill-through filter
            </Button>
          )}
        </div>
      )}

      <FilterBar
        activeFilterLabels={activeFilterLabels}
        search={{
          value: localSearch,
          onChange: setLocalSearch,
          placeholder: "Search name, ID, part number, or NSN",
          label: "Search register",
        }}
        actions={
          hasLocalFilter ? (
            <Button
              variant="ghost"
              size="compact"
              onClick={() => {
                setLocalSearch("");
                setStatusFilter("");
                setSystem(null);
              }}
            >
              Reset
            </Button>
          ) : undefined
        }
      >
        <Select
          compact
          label="System"
          value={system === null ? "__all__" : system.v === null ? "__unassigned__" : system.v}
          onChange={(val) => {
            if (val === "__all__") setSystem(null);
            else if (val === "__unassigned__") setSystem({ v: null });
            else setSystem({ v: val });
          }}
          options={[
            { value: "__all__", label: `All systems (${reg.systems.reduce((n, s) => n + (Number(s.n) || 0), 0).toLocaleString()})` },
            ...reg.systems.map((s) => {
              const val = (s.system as string | null) ?? null;
              return {
                value: val === null ? "__unassigned__" : val,
                label: `${String(s.system || "Unassigned")} (${String(s.n)})`,
              };
            }),
          ]}
        />
        <Select
          compact
          label="Status"
          value={statusFilter}
          onChange={(val) => setStatusFilter(val)}
          options={[
            { value: "", label: "All statuses" },
            ...statusOptions.map((o) => ({ value: o.value, label: `${o.label} (${o.count})` })),
          ]}
        />
      </FilterBar>

      {belowDesktop ? (
        <>
          {table}
          <Drawer
            open={Boolean(inspectedRow)}
            onClose={() => setInspectedId(null)}
            title="Item Detail"
          >
            {inspector}
          </Drawer>
        </>
      ) : inspectedRow ? (
        <SplitPane primary={table} secondary={inspector} />
      ) : (
        table
      )}
    </section>
  );
}
