import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Badge,
  Button,
  EmptyStrip,
  Field,
  FileTrigger,
  Input,
  KeyValueTable,
  MapView,
  MediaViewer,
  Modal,
  ModelViewer,
  SectionTabs,
  Select,
  ZoomStage,
  useEmbeddedMeshes,
  type MapTile,
  type MediaViewerPage,
} from "../../ui";
import {
  useCountSession,
  useDocuments,
  useItemCustodyEvents,
  useItemEvidence,
  useItemMovements,
  useKitSplits,
  useLifecycleActs,
  useLocationTree,
  useItemModel,
  useMediaMappings,
  useModelIdentity,
  useRegister,
  type AnchoredProcedure,
  type LifecycleActKind,
  type Row,
  type ViewKey,
} from "../../core/ports";
import {
  CONDITION_CODE_OPTIONS,
  cleanText,
  formatConditionCode,
  humanLabel,
} from "../../core/ports/facades/labels";
import { formatDisplayDateTime } from "../../core/ports/facades/dates";
import {
  buildPartsRequestPacket,
  partsRequestPacketFilename,
  renderPartsRequestPacket,
} from "../../core/ports/facades/partsRequest";
import { downloadBlob } from "../../core/ports/facades/ioUtils";
import { custodyParties, label } from "./registerDisplay";

export type DetailSegment = "record" | "plates" | "model" | "place" | "history";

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

interface RegisterInspectorProps {
  inspectedRow: Row;
  reg: ReturnType<typeof useRegister>;
  counts: ReturnType<typeof useCountSession>;
  operator?: string;
  onNavigate?: (view: ViewKey, param?: string | null) => void;
  segment: DetailSegment;
  onSegmentChange: (segment: DetailSegment) => void;
  inspectedId: string | null;
  polarity?: "light" | "dark" | "nvg";
  /** A model group's record act: stand on that item's record. */
  onInspectItem?: (itemId: string) => void;
}

/** The Register Inspector: the singular record's own surface. Its
 * standings are the record in full (Record, carrying containment
 * and the lifecycle forms as its sections) and the item's
 * material standings (Plates, Model, Place) arming per material
 * that stands, with History closing the set. The item-to-model
 * binding stands here: the item, its model, the model's embedded
 * mesh, the model resolved through the served join the item's
 * port supplies (RP-397), never by id identity. Its own form
 * state (condition record, lifecycle acts, parts request) stands
 * beside the standings it serves. */
export function RegisterInspector({
  inspectedRow,
  reg,
  counts,
  operator,
  onNavigate,
  segment,
  onSegmentChange,
  inspectedId,
  polarity = "light",
  onInspectItem,
}: RegisterInspectorProps) {
  const [note, setNote] = useState("");
  const [condCode, setCondCode] = useState("");
  const [condNote, setCondNote] = useState("");
  const [condMsg, setCondMsg] = useState("");
  const [openPhotoId, setOpenPhotoId] = useState<string | null>(null);
  const [lcKind, setLcKind] = useState<LifecycleActKind>("turn_in");
  const [lcNote, setLcNote] = useState("");
  const [lcTarget, setLcTarget] = useState("");
  const [lcCalDue, setLcCalDue] = useState("");
  const [lcMeter, setLcMeter] = useState("");
  const [lcMsg, setLcMsg] = useState("");
  const [prQty, setPrQty] = useState("");
  const [prDisc, setPrDisc] = useState("");
  const [prMsg, setPrMsg] = useState("");
  const [editName, setEditName] = useState("");
  const [editPart, setEditPart] = useState("");
  const [editNsn, setEditNsn] = useState("");
  const [editCage, setEditCage] = useState("");
  const [editSystem, setEditSystem] = useState("");
  const [editQty, setEditQty] = useState("");
  const [editMsg, setEditMsg] = useState("");
  const [openProc, setOpenProc] = useState<AnchoredProcedure | null>(null);
  const lifecycleActs = useLifecycleActs(inspectedId);
  const itemEvidence = useItemEvidence(inspectedId);
  const itemMovements = useItemMovements(inspectedId);
  const itemCustodyEvents = useItemCustodyEvents(inspectedId);
  const kitSplits = useKitSplits();
  const fileRef = useRef<HTMLInputElement>(null);

  // The item's material: its plates (the corpus assets mapped to
  // it), its model (the embedded mesh the served join binds to
  // it), and its place (the location it stands in). Each arms its
  // standing only where the material stands.
  const media = useMediaMappings(reg.population);
  const { modelList, secondaryModelList } = useEmbeddedMeshes();
  const itemModel = useItemModel();
  const identity = useModelIdentity();
  const tree = useLocationTree(null);
  const [platePageIdx, setPlatePageIdx] = useState(0);

  useEffect(() => {
    setPlatePageIdx(0);
  }, [inspectedId]);

  const linkedAssets = useMemo(() => {
    if (!inspectedId) return [];
    const ids = new Set(media.mappingsForEntity(inspectedId).map((m) => m.asset_id));
    return media.assets.filter((a) => ids.has(a.asset_id));
  }, [media, inspectedId]);

  const resolveAssetUrl = useCallback(
    async (key: string, mediaType: string): Promise<string | null> => {
      if (key.startsWith("plate:")) return media.resolvePlateImageUrl(key.slice("plate:".length));
      return media.resolveAssetUrl(key, mediaType);
    },
    [media],
  );

  const platePages: MediaViewerPage[] = useMemo(
    () =>
      linkedAssets.map((a, idx) => {
        const links = media.mappingsForAsset(a.asset_id);
        return {
          id: a.asset_id,
          title: a.title,
          sha256: a.sha256,
          pageNum: a.manual?.page_num ?? idx + 1,
          figureRef: a.manual?.figure_ref ?? null,
          sectionRef: a.manual?.section_ref ?? null,
          mimeType: a.mime_type ?? "image/webp",
          docStyle: a.doc_style ?? (a.asset_kind === "photo" ? "photo" : "scan"),
          storageKey: a.view_key ?? (a.plate_id ? `plate:${a.plate_id}` : media.platePageStorageKey(a.sha256)),
          thumbKey: a.thumb_key,
          textLayerKey: a.text_layer_key ?? a.manual?.text_layer_key,
          pdfKey: a.pdf_key ?? a.manual?.pdf_key ?? null,
          renditionGrade: a.rendition_grade,
          sourceGrade: a.source_grade,
          photoStandIn: a.photo_stand_in,
          provisionalProxy: a.provisional_proxy,
          regions: links.map((m) => {
            const reg = m.region ?? { x: 0.05, y: 0.05, w: 0.9, h: 0.9 };
            return {
              id: m.mapping_id,
              label: media.labelForEntity(m.entity_kind, m.entity_id),
              entityKind: m.entity_kind,
              entityId: m.entity_id,
              x: reg.x,
              y: reg.y,
              w: reg.w,
              h: reg.h,
            };
          }),
        };
      }),
    [linkedAssets, media],
  );

  // The item-to-model binding (RP-397): the port resolves the
  // inspected item's model from the served data, the archetype
  // join for end items and the catalogue's binding for modeled
  // assets, and the mesh is the catalogue entry that resolution
  // names, in either mesh pack. No resolution, no Model standing.
  const modelBinding = useMemo(
    () =>
      inspectedId
        ? itemModel.bindingFor({
            id: inspectedId,
            systemOrKit: cleanText(inspectedRow.system_or_kit),
            name: label(inspectedRow),
          })
        : null,
    [inspectedId, inspectedRow, itemModel],
  );
  const mesh = useMemo(() => {
    if (!modelBinding) return null;
    return (
      modelList.find((m) => m.id === modelBinding.modelId) ??
      secondaryModelList.find((m) => m.id === modelBinding.modelId) ??
      null
    );
  }, [modelBinding, modelList, secondaryModelList]);
  const locationId = cleanText(inspectedRow.location_id) || null;
  const tiles: MapTile[] = useMemo(() => {
    const out: MapTile[] = [];
    const walk = (nodes: readonly { id: string; name: string; rollupCount: number | null; children: readonly unknown[] }[]) => {
      for (const n of nodes) {
        out.push({
          id: n.id,
          name: n.name,
          count: n.rollupCount ?? 0,
          shortfalls: 0,
          tier: "t1",
          selected: locationId === n.id,
        });
        walk(n.children as typeof nodes);
      }
    };
    walk(tree.roots as never);
    return out;
  }, [tree.roots, locationId]);

  const tabs = useMemo(() => {
    const list: { id: DetailSegment; label: string }[] = [{ id: "record", label: "Record" }];
    if (platePages.length > 0) list.push({ id: "plates", label: `Plates (${platePages.length})` });
    if (mesh) list.push({ id: "model", label: "Model" });
    if (locationId) list.push({ id: "place", label: "Place" });
    list.push({ id: "history", label: "History" });
    return list;
  }, [platePages.length, mesh, locationId]);
  const activeSegment: DetailSegment = tabs.some((t) => t.id === segment) ? segment : "record";

  const docs = useDocuments(reg.population);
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

  useEffect(() => {
    setCondMsg("");
  }, [inspectedId]);

  useEffect(() => {
    setCondCode(reg.itemCondition.conditionCode);
    setCondNote(reg.itemCondition.conditionNote);
  }, [inspectedId, reg.itemCondition.conditionCode, reg.itemCondition.conditionNote]);

  useEffect(() => {
    setEditMsg("");
    setEditName(label(inspectedRow));
    setEditPart(cleanText(inspectedRow.part_number));
    setEditNsn(cleanText(inspectedRow.nsn));
    setEditCage(cleanText(inspectedRow.cage));
    setEditSystem(cleanText(inspectedRow.system_or_kit));
    setEditQty(cleanText(inspectedRow.qty_on_hand_num));
  }, [inspectedId]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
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
      ariaLabel="Record standings"
      tabs={tabs}
      activeId={activeSegment}
      onSelect={(id) => onSegmentChange(id as DetailSegment)}
    />
    {activeSegment === "record" && (
      <>
        <KeyValueTable
          rows={[
            ...(cleanText(inspectedRow.cage)
              ? [{ label: "CAGE", value: cleanText(inspectedRow.cage) }]
              : []),
            ...(cleanText(inspectedRow.commercial_equivalent)
              ? [
                  {
                    label: "Commercial equivalent",
                    value: cleanText(inspectedRow.commercial_equivalent_for)
                      ? `${cleanText(inspectedRow.commercial_equivalent)} for ${cleanText(inspectedRow.commercial_equivalent_for)}`
                      : cleanText(inspectedRow.commercial_equivalent),
                  },
                ]
              : []),
            ...(cleanText(inspectedRow.local_control_number)
              ? [{ label: "Local control", value: cleanText(inspectedRow.local_control_number) }]
              : []),
            ...(cleanText(inspectedRow.fsc_label)
              ? [{ label: "FSC", value: cleanText(inspectedRow.fsc_label) }]
              : []),
            ...(cleanText(inspectedRow.system_or_kit)
              ? [{ label: "System", value: cleanText(inspectedRow.system_or_kit) }]
              : []),
            ...(cleanText(inspectedRow.part_number)
              ? [{ label: "Part No.", value: cleanText(inspectedRow.part_number) }]
              : []),
            ...(cleanText(inspectedRow.configuration)
              ? [{ label: "Configuration", value: cleanText(inspectedRow.configuration) }]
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
              value: cleanText(inspectedRow.state_label) || "Unverified",
            },
          ]}
        />
        <section aria-label="Item media">
          <h4 className="ui-section-title">
            Photographs
            {reg.photos.length > 0 && (
              <span className="ui-muted ui-tnum"> {reg.photos.length}</span>
            )}
          </h4>
          <div role="list" className="ui-reg-photos">
            {reg.photos.map((p) => {
              const url = reg.photoUrls[String(p.id)];
              const caption = String(p.caption ?? "");
              return url ? (
                <Button
                  role="listitem"
                  key={String(p.id)}
                  className="ui-reg-photo"
                  onClick={() => setOpenPhotoId(String(p.id))}
                  aria-label={caption ? `Open photograph: ${caption}` : "Open photograph"}
                >
                  <img src={url} alt={caption} />
                  {caption ? <span>{caption}</span> : null}
                </Button>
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
                  await reg.attachPhoto(inspectedId, file, "");
                  setNote(`Photograph attached to ${label(inspectedRow)}.`);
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
                    <div className="ui-doc-text">
                      {openProc.text}
                    </div>
                  ) : docs.status === "loading" ? (
                    <p className="ui-muted">The carried publications are loading.</p>
                  ) : null}
                </>
              )}
            </Modal>
          </section>
        )}
      </>
    )}
    {activeSegment === "record" && (
      <>
      <h4 className="ui-section-title">Containment</h4>
      <KeyValueTable
        rows={[
          {
            label: "Location",
            value: reg.containment.locationName
              ? reg.containment.locationName === cleanText(inspectedRow.location_id)
                ? reg.containment.locationName
                : `${reg.containment.locationName} (${cleanText(inspectedRow.location_id)})`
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
      </>
    )}
    {activeSegment === "record" && (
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
              value: cleanText(inspectedRow.state_label) || "Unverified",
            },
            ...(cleanText(inspectedRow.basis_label)
              ? [{ label: "Basis", value: cleanText(inspectedRow.basis_label) }]
              : []),
            ...(cleanText(inspectedRow.settled_by_label)
              ? [{ label: "Settled by", value: cleanText(inspectedRow.settled_by_label) }]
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
        <section aria-label="Edit record">
          <h3 className="ui-section-title">Edit Record</h3>
          <div className="ui-form-grid">
            <Field label="Name">
              <Input value={editName} onChange={(e) => setEditName(e.target.value)} placeholder="Record name (required)" />
            </Field>
            <Field label="Part No.">
              <Input value={editPart} onChange={(e) => setEditPart(e.target.value)} placeholder="Part number" />
            </Field>
            <Field label="NSN">
              <Input value={editNsn} onChange={(e) => setEditNsn(e.target.value)} placeholder="NSN" />
            </Field>
            <Field label="CAGE">
              <Input value={editCage} onChange={(e) => setEditCage(e.target.value)} placeholder="CAGE" />
            </Field>
            <Field label="System">
              <Input value={editSystem} onChange={(e) => setEditSystem(e.target.value)} placeholder="System or kit" />
            </Field>
            <Field label="Qty on hand">
              <Input value={editQty} onChange={(e) => setEditQty(e.target.value)} placeholder="Quantity on hand" />
            </Field>
            <div>
              <Button
                size="compact"
                variant="primary"
                onClick={async () => {
                  if (!inspectedId) return;
                  try {
                    await reg.editItem(inspectedId, {
                      name: editName.trim(),
                      partNumber: editPart.trim() || null,
                      nsn: editNsn.trim() || null,
                      cage: editCage.trim() || null,
                      systemOrKit: editSystem.trim() || null,
                      qtyOnHand: editQty.trim() ? Number(editQty) : null,
                    });
                    setEditMsg("Record saved.");
                  } catch (err) {
                    setEditMsg(`Save refused: ${err instanceof Error ? err.message : String(err)}`);
                  }
                }}
              >
                Save record
              </Button>
            </div>
            {editMsg && <p className="ui-muted">{editMsg}</p>}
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
    {activeSegment === "plates" && platePages.length > 0 && (
      <MediaViewer
        pages={platePages}
        activeIndex={Math.min(platePageIdx, Math.max(0, platePages.length - 1))}
        onPageChange={setPlatePageIdx}
        resolveAssetUrl={resolveAssetUrl}
      />
    )}
    {activeSegment === "model" && mesh && (
      <ModelViewer
        selectedModelId={mesh.id}
        onSelectModel={() => {}}
        polarity={polarity}
        population={reg.population}
        groupIdentity={(groupName) => identity.resolve(groupName)}
        onGroupRecord={(recordItemId) => onInspectItem?.(recordItemId)}
      />
    )}
    {activeSegment === "place" && locationId && (
      <>
        <MapView mode="board" modes={["board"]} tiles={tiles} ariaLabel="Item place" />
        {onNavigate && (
          <div className="ui-form-row">
            <Button size="compact" onClick={() => onNavigate("place", locationId)}>
              Open in Place
            </Button>
          </div>
        )}
      </>
    )}
    {activeSegment === "history" && (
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
            {cleanText(inspectedRow.plate_id)
              ? `, counted against ${cleanText(inspectedRow.plate_id)}${cleanText(inspectedRow.callout_no) ? ` callout ${cleanText(inspectedRow.callout_no)}` : ""}`
              : ""}
          </div>
        ))}
        {itemEvidence.map((a) => (
          <div role="listitem" key={`${a.source}:${a.assetId}:${a.sessionId ?? ""}`}>
            Evidence {a.assetId}
            {a.source === "count_act"
              ? `, attached by count act${a.sessionId ? ` in session ${a.sessionId}` : ""}`
              : `, attached to ${a.entityKind} ${a.entityId}`}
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
          itemCustodyEvents.events.length === 0 &&
          itemEvidence.length === 0 && (
            <EmptyStrip message="No adjustments, shortfalls, or movements stand on this record." />
          )}
      </div>
    )}
  </div>
  );
}
