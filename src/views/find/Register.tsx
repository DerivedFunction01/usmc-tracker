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
  SegmentedControl,
  Select,
  SplitPane,
  StatusDot,
  type DataTableColumn,
} from "../../ui";
import { useRegister, type RegisterOptions, type Row, type ViewKey } from "../../core/ports";
import {
  CONDITION_CODE_OPTIONS,
  cleanText,
  formatConditionCode,
  formatProvenance,
  hasDisplayValue,
  humanLabel,
} from "../../core/ports/facades/labels";

function label(item: Row): string {
  return String(item.canonical_name || item.name_as_written || item.id);
}

function fscOf(nsn: unknown): string {
  const digits = String(nsn ?? "").replace(/[^0-9]/g, "");
  return digits.length >= 4 ? digits.slice(0, 4) : "";
}

function statusTone(raw: unknown): "ok" | "warn" | "bad" | "neutral" {
  const s = String(raw ?? "").toLowerCase();
  if (!s) return "neutral";
  if (s.includes("verified") || s.includes("ok") || s.includes("nominal") || s === "settled") return "ok";
  if (s.includes("missing") || s.includes("short") || s.includes("zero") || s.includes("damaged")) return "bad";
  if (s.includes("await") || s.includes("pending") || s.includes("unverif") || s.includes("discrep")) return "warn";
  return "neutral";
}

function buildIdentityLine(item: Row): string {
  const parts: string[] = [];
  if (hasDisplayValue(item.part_number)) parts.push(`Part ${cleanText(item.part_number)}`);
  if (hasDisplayValue(item.nsn)) parts.push(`NSN ${cleanText(item.nsn)}`);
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
  const oh = cleanText(item.qty_on_hand_raw);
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
}

type DetailSegment = "record" | "condition" | "media";

/** Register: FilterBar over the one DataTable, the Inspector beside it
 * on desktop and over it as a drawer below desktop width, and the full
 * record as a segmented surface with the staged condition edit. */
export function Register({ initialOptions, initialItemId, onClearExternalFilter, onNavigate }: Props) {
  const [system, setSystem] = useState<{ v: string | null } | null>(null);
  const [itemId, setItemId] = useState<string | null>(initialItemId ?? null);
  const [localSearch, setLocalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [note, setNote] = useState("");
  const [condCode, setCondCode] = useState("");
  const [condNote, setCondNote] = useState("");
  const [condMsg, setCondMsg] = useState("");
  const [inspectedId, setInspectedId] = useState<string | null>(null);
  const [segment, setSegment] = useState<DetailSegment>("record");
  const belowDesktop = useBelowDesktop();
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialItemId) setItemId(initialItemId);
  }, [initialItemId]);

  const activeOptions = initialOptions ?? undefined;
  const reg = useRegister(system, itemId, activeOptions);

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
    const q = localSearch.trim().toLowerCase();
    return reg.items.filter((row) => {
      if (statusFilter) {
        const st = String(row.verification_status ?? "").trim() || "__unset__";
        if (st !== statusFilter) return false;
      }
      if (q) {
        const hay = [
          row.id,
          row.canonical_name,
          row.name_as_written,
          row.part_number,
          row.nsn,
          row.system_or_kit,
          row.location_id,
        ]
          .map((x) => String(x ?? "").toLowerCase())
          .join(" ");
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [reg.items, localSearch, statusFilter]);

  useEffect(() => {
    setCondMsg("");
  }, [itemId]);

  useEffect(() => {
    setCondCode(reg.itemCondition.conditionCode);
    setCondNote(reg.itemCondition.conditionNote);
  }, [itemId, reg.itemCondition.conditionCode, reg.itemCondition.conditionNote]);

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

  if (itemId) {
    const item = reg.item;
    if (!item) {
      return (
        <EmptyStrip
          message="Item not held in active register."
          action={
            <Button variant="ghost" size="compact" onClick={() => setItemId(null)}>
              Back to register
            </Button>
          }
        />
      );
    }
    const identityLine = buildIdentityLine(item);
    const systemKit = cleanText(item.system_or_kit);
    const qtyRequired = cleanText(item.qty_required_raw);
    const qtyOnHand = cleanText(item.qty_on_hand_raw);
    const conditionText = formatConditionCode(reg.itemCondition.conditionCode);
    const provenanceText = formatProvenance(item.basis_class, item.verification_status, item.settled_by);
    const sourceText = cleanText(item.source_ref);

    return (
      <div className="ui-view">
        <div className="ui-form-row">
          <Button variant="ghost" size="compact" onClick={() => setItemId(null)}>
            Back to register
          </Button>
          {onNavigate && (
            <Button variant="ghost" size="compact" onClick={() => onNavigate("inspect", itemId)}>
              Inspect model
            </Button>
          )}
        </div>
        <h2 className="ui-view-title">{label(item)}</h2>
        <SegmentedControl
          ariaLabel="Record segment"
          options={[
            { value: "record", label: "Record" },
            { value: "condition", label: "Condition" },
            { value: "media", label: `Media (${reg.photos.length})` },
          ]}
          value={segment}
          onChange={(v) => setSegment(v as DetailSegment)}
        />
        {segment === "record" && (
          <KeyValueTable
            rows={[
              { label: "Register ID", value: String(item.id) },
              ...(identityLine ? [{ label: "Identity", value: identityLine }] : []),
              ...(systemKit ? [{ label: "System or kit", value: systemKit }] : []),
              ...(qtyRequired ? [{ label: "Quantity required", value: qtyRequired }] : []),
              ...(qtyOnHand ? [{ label: "Quantity on hand", value: qtyOnHand }] : []),
              ...(conditionText ? [{ label: "Condition code", value: conditionText }] : []),
              ...(provenanceText ? [{ label: "Provenance", value: provenanceText }] : []),
              ...(sourceText ? [{ label: "Source", value: sourceText }] : []),
            ]}
          />
        )}
        {segment === "condition" && (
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
                    try {
                      reg.updateCondition(itemId, condCode, condNote);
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
        )}
        {segment === "media" && (
          <section aria-label="Item media">
            <div role="list">
              {reg.photos.map((p) => (
                <div role="listitem" key={String(p.id)}>
                  {String(p.id)} {String(p.caption ?? "")}
                </div>
              ))}
              {reg.photos.length === 0 && <EmptyStrip message="No photographs held against this item." />}
            </div>
            <div className="ui-form-row">
              <FileTrigger
                ref={fileRef}
                accept="image/*"
                size="compact"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (!file) return;
                  try {
                    const id = await reg.attachPhoto(itemId, file, "");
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
        )}
      </div>
    );
  }

  const hasLocalFilter = Boolean(localSearch.trim() || statusFilter || system);
  const inspectedRow = inspectedId
    ? filteredItems.find((r) => String(r.id) === inspectedId) ?? null
    : null;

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
        const fsc = fscOf(r.nsn);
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
          <StatusDot tone={statusTone(r.verification_status) === "neutral" ? "muted" : statusTone(r.verification_status)} />{" "}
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
      </div>
      <KeyValueTable
        rows={[
          ...(fscOf(inspectedRow.nsn)
            ? [{ label: "FSC", value: fscOf(inspectedRow.nsn) }]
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
          ...(cleanText(inspectedRow.qty_on_hand_raw)
            ? [{ label: "On hand", value: cleanText(inspectedRow.qty_on_hand_raw) }]
            : []),
          {
            label: "Status",
            value: humanLabel(inspectedRow.verification_status) || "Unverified",
          },
        ]}
      />
      <Button variant="primary" size="compact" onClick={() => setItemId(String(inspectedRow.id))}>
        Open full record
      </Button>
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
