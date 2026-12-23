import { Button, EmptyStrip, FileTrigger, Input, PaginationBar, ScrollStrip, Select, usePagination, KeyValueTable, DataTable } from "../ui";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRegister, type RegisterOptions, type Row } from "../core/ports";
import {
  CONDITION_CODE_OPTIONS,
  cleanText,
  formatConditionCode,
  formatProvenance,
  hasDisplayValue,
  humanLabel,
} from "../core/ports/facades/labels";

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
        : `Equivalent ${cleanText(item.commercial_equivalent)}`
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

interface Props {
  initialOptions?: RegisterOptions | null;
  initialItemId?: string | null;
  onClearExternalFilter?: () => void;
  autoSelectFirst?: boolean;
}

/* Dense operator register by system and item record. */
export function Register({ initialOptions, initialItemId, onClearExternalFilter, autoSelectFirst = false }: Props) {
  const [system, setSystem] = useState<{ v: string | null } | null>(null);
  const [itemId, setItemId] = useState<string | null>(initialItemId ?? null);
  const [localSearch, setLocalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [note, setNote] = useState("");
  const [condCode, setCondCode] = useState("");
  const [condNote, setCondNote] = useState("");
  const [condMsg, setCondMsg] = useState("");
  const [inspectedId, setInspectedId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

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
        ].map((x) => String(x ?? "").toLowerCase()).join(" ");
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [reg.items, localSearch, statusFilter]);

  const pager = usePagination(filteredItems, { initialPageSize: 25, pageSizes: [25, 50, 100] });

  const totalSystemItems = useMemo(
    () => reg.systems.reduce((sum, s) => sum + (Number(s.n) || 0), 0),
    [reg.systems]
  );

  useEffect(() => {
    if (!autoSelectFirst || !isDesktop) return;
    if (itemId) return;
    if (filteredItems.length > 0) {
      const stillPresent = inspectedId && filteredItems.some((r) => String(r.id) === inspectedId);
      if (!stillPresent) {
        setInspectedId(String(filteredItems[0].id));
      }
    } else {
      setInspectedId(null);
    }
  }, [autoSelectFirst, isDesktop, itemId, filteredItems, inspectedId]);

  useEffect(() => {
    setCondMsg("");
  }, [itemId]);

  useEffect(() => {
    setCondCode(reg.itemCondition.conditionCode);
    setCondNote(reg.itemCondition.conditionNote);
  }, [itemId, reg.itemCondition.conditionCode, reg.itemCondition.conditionNote]);

  if (!reg.ready) return <p>Import a records pack to open the register.</p>;

  const hasExtFilter = Boolean(
    activeOptions && (
      activeOptions.shortfallClass ||
      activeOptions.fscGroup ||
      activeOptions.locationId ||
      activeOptions.conditionStatus ||
      activeOptions.unlocatedOnly ||
      activeOptions.search
    )
  );

  if (itemId) {
    const item = reg.item;
    if (!item) return (
      <EmptyStrip
        message="Item not held in active register."
        action={<Button className="linklike" onClick={() => setItemId(null)}>Back to register</Button>}
      />
    );
    const identityLine = buildIdentityLine(item);
    const systemKit = cleanText(item.system_or_kit);
    const qtyRequired = cleanText(item.qty_required_raw);
    const qtyOnHand = cleanText(item.qty_on_hand_raw);
    const conditionText = formatConditionCode(reg.itemCondition.conditionCode);
    const provenanceText = formatProvenance(item.basis_class, item.verification_status, item.settled_by);
    const sourceText = cleanText(item.source_ref);

    return (
      <div>
        <Button variant="ghost" size="compact" className="linklike" onClick={() => setItemId(null)}>
          Back to register
        </Button>
        <h2>{label(item)}</h2>
        <KeyValueTable className="kv">
            <tr><th scope="row">Register ID</th><td>{String(item.id)}</td></tr>
            {identityLine && <tr><th scope="row">Identity</th><td>{identityLine}</td></tr>}
            {systemKit && <tr><th scope="row">System or kit</th><td>{systemKit}</td></tr>}
            {qtyRequired && <tr><th scope="row">Quantity required</th><td>{qtyRequired}</td></tr>}
            {qtyOnHand && <tr><th scope="row">Quantity on hand</th><td>{qtyOnHand}</td></tr>}
            {conditionText && <tr><th scope="row">Condition code</th><td>{conditionText}</td></tr>}
            {provenanceText && <tr><th scope="row">Provenance</th><td>{provenanceText}</td></tr>}
            {sourceText && <tr><th scope="row">Source</th><td>{sourceText}</td></tr>}
          </KeyValueTable>
        <section className="panel">
          <h3>Condition record</h3>
          <div className="reg-cond-row">
            <label className="reg-cond-field">
              <span>Code</span>
              <Select
                label="Condition code"
                compact
                value={condCode}
                onChange={(val) => setCondCode(val)}
                options={CONDITION_CODE_OPTIONS}
              />
            </label>
            <label className="reg-cond-field reg-cond-note">
              <span>Note</span>
              <Input
                value={condNote}
                onChange={(e) => setCondNote(e.target.value)}
                placeholder="Inspection observation or deficiency note"
                className="reg-cond-input"
              />
            </label>
            <Button
              size="compact"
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
          {condMsg && <p className="bi-meta">{condMsg}</p>}
        </section>
        <h3>Photographs held against this item: {reg.photos.length}</h3>
        <div role="list" className="compact">
          {reg.photos.map((p) => (
            <div role="listitem" key={String(p.id)}>{String(p.id)} {String(p.caption ?? "")}</div>
          ))}
        </div>
        <div className="row">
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
                setNote(`photograph attached as ${id}; export the asset-delta pack to move it`);
              } catch (err) {
                setNote(`attach refused: ${err instanceof Error ? err.message : String(err)}`);
              }
            }}
          >
            Attach a photograph
          </FileTrigger>
          {note && <span>{note}</span>}
        </div>
      </div>
    );
  }

  const hasLocalFilter = Boolean(localSearch.trim() || statusFilter || system);
  const selectedRow = autoSelectFirst && isDesktop && inspectedId
    ? filteredItems.find((r) => String(r.id) === inspectedId) ?? null
    : null;

  return (
    <section className="reg-surface" aria-label="Operator equipment register">
      <div className="reg-header">
        <h2>Register</h2>
        <span className="reg-meta">
          {filteredItems.length.toLocaleString()} item{filteredItems.length === 1 ? "" : "s"} across {reg.systems.length} system{reg.systems.length === 1 ? "" : "s"}. Verification status shown (open item for condition code)
        </span>
      </div>

      {hasExtFilter && (
        <div className="panel bi-drill-banner">
          <span>
            Filter active:{" "}
            {[
              activeOptions?.shortfallClass && humanLabel(activeOptions.shortfallClass),
              activeOptions?.fscGroup && `FSC ${activeOptions.fscGroup}`,
              activeOptions?.locationId && `Location ${activeOptions.locationId === "__unlocated__" ? "Unlocated" : activeOptions.locationId}`,
              activeOptions?.conditionStatus && humanLabel(activeOptions.conditionStatus),
              activeOptions?.unlocatedOnly && "Unlocated only",
              activeOptions?.search && `"${activeOptions.search}"`,
            ].filter(Boolean).join(", ")}{" "}
            ({reg.items.length} matching rows)
          </span>
          {onClearExternalFilter && (
            <Button variant="ghost" size="compact" className="linklike" onClick={onClearExternalFilter}>Clear drill-through filter</Button>
          )}
        </div>
      )}

      <ScrollStrip ariaLabel="Filter register by system">
        <div className="reg-sys-strip" role="tablist" aria-label="Filter register by system">
          <Button
            role="tab"
            size="compact"
            variant={system === null ? "primary" : "ghost"}
            aria-selected={system === null}
            className={`reg-sys-tab${system === null ? " active" : ""}`}
            onClick={() => setSystem(null)}
          >
            All ({totalSystemItems.toLocaleString()})
          </Button>
          {reg.systems.map((s, i) => {
            const val = (s.system as string | null) ?? null;
            const active = system !== null && system.v === val;
            return (
              <Button
                key={val ?? `unassigned-${i}`}
                role="tab"
                size="compact"
                variant={active ? "primary" : "ghost"}
                aria-selected={active}
                className={`reg-sys-tab${active ? " active" : ""}`}
                onClick={() => setSystem({ v: val })}
              >
                {String(s.system || "Unassigned")} ({String(s.n)})
              </Button>
            );
          })}
        </div>
      </ScrollStrip>

      <div className="reg-toolbar">
        <Input
          type="search"
          className="reg-search"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          placeholder="Search name, ID, P/N, or NSN…"
          aria-label="Search register"
        />
        <Select
          className="reg-select"
          compact
          value={statusFilter}
          onChange={(val) => setStatusFilter(val)}
          label="Filter by status"
          options={[
            { value: "", label: "All statuses" },
            ...statusOptions.map((o) => ({ value: o.value, label: `${o.label} (${o.count})` })),
          ]}
        />
        {hasLocalFilter && (
          <Button
            variant="ghost"
            size="compact"
            className="linklike"
            onClick={() => {
              setLocalSearch("");
              setStatusFilter("");
              setSystem(null);
            }}
          >
            Reset
          </Button>
        )}
      </div>

      <div className={selectedRow ? "gc4-desk-split" : undefined}>
        <div className="bi-card">
          {(() => {
            const hasAnyQty = pager.pageItems.some((it) => qtyDisplay(it) !== "Not recorded");
            return (
          <div className="bi-desktop-table">
            {hasAnyQty && <div className="reg-scroll-cue" aria-hidden="true">Scroll right for Qty (OH / REQ) -&gt;</div>}
            <div className="reg-scroll-wrap">
            <div className="table-scroll">
              <DataTable className="reg-table" scroll={false}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name / Title</th>
                    <th>Part / NSN</th>
                    <th>Category / Location</th>
                    <th title="Verification status (distinct from condition code and shortfalls)">Status</th>
                    {hasAnyQty && <th>Qty (OH / REQ)</th>}
                  </tr>
                </thead>
                <tbody>
                  {pager.pageItems.map((item) => {
                    const rowId = String(item.id);
                    const isSelected = Boolean(selectedRow && String(selectedRow.id) === rowId);
                    const ids = partNsnDisplay(item);
                    const sysName = cleanText(item.system_or_kit) || "Unassigned";
                    const fsc = fscOf(item.nsn);
                    const stateText = humanLabel(item.verification_status) || "Unverified";
                    const tone = statusTone(item.verification_status);
                    return (
                      <tr key={rowId} className={isSelected ? "gc4-row-selected" : undefined}>
                        <td><code>{rowId}</code></td>
                        <td>
                          <Button
                            variant="ghost"
                            size="compact"
                            className="linklike"
                            onClick={() => {
                              if (autoSelectFirst && isDesktop) {
                                setInspectedId(rowId);
                              } else {
                                setItemId(rowId);
                              }
                            }}
                          >
                            {label(item).trim() !== rowId.trim()
                              ? label(item)
                              : sysName.startsWith("ARCH-")
                                ? `${sysName.replace(/^ARCH-/, "").replace(/-/g, " ")}`
                                : sysName !== "Unassigned"
                                  ? `${sysName} item`
                                  : "Open item details"}
                          </Button>
                        </td>
                        <td>
                          <div className="reg-num">{ids.primary}</div>
                          {ids.secondary && <div className="reg-subline reg-num">{ids.secondary}</div>}
                        </td>
                        <td>
                          <div>{sysName}</div>
                          {fsc && <div className="reg-subline">FSC {fsc}</div>}
                        </td>
                        <td>
                          <span className={`bi-status-tag ${tone}`} title="Verification status - open item for condition code and provenance">
                            <span className="bi-status-dot" aria-hidden="true" />
                            {stateText}
                          </span>
                        </td>
                        {hasAnyQty && <td className="reg-num">{qtyDisplay(item)}</td>}
                      </tr>
                    );
                  })}
                  {!pager.pageItems.length && (
                    <tr>
                      <td colSpan={6} className="bi-meta">
                        No register items match the active search or filter criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </DataTable>
            </div>
            </div>
          </div>
            );
          })()}

          <div className="bi-mobile-cards">
            {pager.pageItems.map((item) => {
              const rowId = String(item.id);
              const ids = partNsnDisplay(item);
              const sysName = cleanText(item.system_or_kit) || "Unassigned";
              const stateText = humanLabel(item.verification_status) || "Unverified";
              const tone = statusTone(item.verification_status);
              return (
                <article key={rowId} className="bi-mobile-card">
                  <div className="bi-mobile-card-top">
                    <code>{rowId}</code>
                    <span className={`bi-status-tag ${tone}`}>
                      <span className="bi-status-dot" aria-hidden="true" />
                      {stateText}
                    </span>
                  </div>
                  <div className="bi-mobile-card-title">
                    <Button variant="ghost" size="compact" className="linklike" onClick={() => setItemId(rowId)}>
                      {label(item).trim() !== rowId.trim()
                        ? label(item)
                        : sysName !== "Unassigned"
                          ? `${sysName} record`
                          : "Open item details"}
                    </Button>
                  </div>
                  <div className="bi-mobile-card-meta">
                    <span>{sysName}</span>
                    {ids.primary !== "-" && <span>{ids.primary}</span>}
                    {qtyDisplay(item) !== "Not recorded" && <span>Qty: {qtyDisplay(item)}</span>}
                  </div>
                </article>
              );
            })}
            {!pager.pageItems.length && (
              <div className="bi-empty compact">No register items match the active filter.</div>
            )}
          </div>

          <PaginationBar
            page={pager.page}
            totalPages={pager.totalPages}
            totalItems={pager.totalItems}
            pageSize={pager.pageSize}
            pageSizes={pager.pageSizes}
            onPageChange={pager.setPage}
            onPageSizeChange={pager.setPageSize}
            label="Register pagination"
          />
        </div>

        {selectedRow && (() => {
          const selSystem = cleanText(selectedRow.system_or_kit);
          const selPart = cleanText(selectedRow.part_number);
          const selNsn = cleanText(selectedRow.nsn);
          const selReq = cleanText(selectedRow.qty_required_raw);
          const selOh = cleanText(selectedRow.qty_on_hand_raw);
          const selState = humanLabel(selectedRow.verification_status) || "Unverified";
          const selFsc = fscOf(selectedRow.nsn);
          return (
            <aside className="gc4-inspector panel" aria-label="Item Detail inspector">
              <div className="gc4-inspector-head">
                <h3>Item Detail</h3>
                <code>{String(selectedRow.id)}</code>
              </div>
              <p className="gc4-inspector-title">{label(selectedRow).trim() !== String(selectedRow.id).trim() ? label(selectedRow) : (selSystem || "Record details")}</p>
              <KeyValueTable className="kv">
                  {selFsc && <tr><th scope="row">FSC</th><td>{selFsc}</td></tr>}
                  {selSystem && <tr><th scope="row">System</th><td>{selSystem}</td></tr>}
                  {selPart && <tr><th scope="row">Part No.</th><td>{selPart}</td></tr>}
                  {selNsn && <tr><th scope="row">NSN</th><td>{selNsn}</td></tr>}
                  {selReq && <tr><th scope="row">Required</th><td>{selReq}</td></tr>}
                  {selOh && <tr><th scope="row">On hand</th><td>{selOh}</td></tr>}
                  <tr><th scope="row">Status</th><td>{selState}</td></tr>
                </KeyValueTable>
              <Button
                variant="primary"
                size="compact"
                className="bi-nav-btn active"
                onClick={() => setItemId(String(selectedRow.id))}
              >
                Open full record
              </Button>
            </aside>
          );
        })()}
      </div>
    </section>
  );
}
