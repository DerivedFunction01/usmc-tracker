/** Round 2 I/O Workspace Panel (G-C4 v2.1).
 * Unifies IO-S01 (Smart Paste & Diff), IO-S02 (AI-Friendly Printable Count Sheet),
 * IO-S03 (Excel-Grid Entry), IO-S04 core (TSV / UTF-8 BOM CSV / tracker-delta-v1 JSON exports),
 * IO-S05 (Baseline Snapshot Freeze + Blind-vs-Book toggle), and IO-S06 (Append-only Audit Log + 1-click Undo). */
import { useEffect, useMemo, useState } from "react";
import {
  Camera,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileInput as FileInputIcon,
  Grid3x3,
  History,
  Printer,
  RotateCcw,
} from "lucide-react";
import { Button, Checkbox, EmptyState, SectionTabs, Select, StatusBanner, Textarea } from "../../../ui";
import { triggerFieldCountXlsxDownload, triggerXlsxDownload } from "../../../core/ports/facades/xlsx";
import { CountGrid } from "./CountGrid";
import { PrintableCountSheet } from "./PrintableCountSheet";
import { PrintStudio } from "../PrintStudio";
import { SmartPasteImporter } from "./SmartPasteImporter";
import { TranscriptionConfirmPanel } from "./TranscriptionConfirmPanel";
import { TurnoverPanel } from "./TurnoverPanel";
import { WorkbookIntakePanel } from "./WorkbookIntakePanel";
import {
  buildDeltaCsvBom,
  buildDeltaJsonPack,
  buildRecordsExportCsv,
  buildTabMappedTsv,
  triggerTextDownload,
} from "./ioMatcher";
import { useAnalytics, useRecordsExport } from "../../../core/ports";
import { IO_SOURCE_LABELS } from "../../../core/ports/facades/labels";
import { formatDisplayDateTime } from "../../../core/ports/facades/dates";
import {
  EXPORT_PROFILES,
  buildInitialCatalog,
  buildInitialCounts,
  type AuditBatchEntry,
  type AuditDiffItem,
  type BaselineSnapshot,
  type IoCommitSource,
  type IoCountEntry,
} from "../../../core/ports/facades/io";

type IoSubTab = "paste" | "intake" | "grid" | "print" | "export" | "audit";

export interface IoWorkspacePanelProps {
  operator: string;
}

export function IoWorkspacePanel({ operator }: IoWorkspacePanelProps) {
  const recordsExport = useRecordsExport();
  const analytics = useAnalytics();
  const [recordsScope, setRecordsScope] = useState<string>("");
  // The grid mounts the mounted pack's own population (RP-368):
  // the catalog is built scoped to the standing population, and a
  // pack switch rebuilds it (and its draft counts) whole.
  const catalog = useMemo(
    () => buildInitialCatalog(analytics.population || null),
    [analytics.population],
  );
  const [counts, setCounts] = useState<Record<string, IoCountEntry>>(() => buildInitialCounts(catalog));
  useEffect(() => {
    setCounts(buildInitialCounts(catalog));
  }, [catalog]);
  const [activeTab, setActiveTab] = useState<IoSubTab>("paste");
  const [blindMode, setBlindMode] = useState<boolean>(true);
  const [snapshot, setSnapshot] = useState<BaselineSnapshot | null>(null);
  const [auditLog, setAuditLog] = useState<AuditBatchEntry[]>([]);
  const [exportProfileId, setExportProfileId] = useState<string>(EXPORT_PROFILES[0].id);
  const [guardLeadingZeros, setGuardLeadingZeros] = useState<boolean>(true);
  const [exportMsg, setExportMsg] = useState<string>("");

  const activeBatchId = `BATCH-${String(auditLog.length + 1).padStart(3, "0")}`;
  const catalogById = useMemo(() => new Map(catalog.map((c) => [c.id, c])), [catalog]);

  const handleFreezeSnapshot = () => {
    const bookQtys: Record<string, number> = {};
    for (const it of catalog) bookQtys[it.id] = it.bookQty;
    setSnapshot({
      snapshotId: `SNAP-${new Date().toISOString().slice(11, 19).replace(/:/g, "")}`,
      createdAt: new Date().toISOString(),
      label: `Baseline (${catalog.length} items)`,
      bookQtys,
    });
  };

  const commitBatch = (
    updates: Array<{ itemId: string; state: "zero" | "qty"; qty: number; note: string }>,
    sourceMode: IoCommitSource,
    note: string,
    reversesBatchId?: string,
  ) => {
    const batchId = `BATCH-${String(auditLog.length + 1).padStart(3, "0")}`;
    const diffs: AuditDiffItem[] = [];
    const nextCounts = { ...counts };

    for (const u of updates) {
      const item = catalogById.get(u.itemId);
      if (!item) continue;
      const before = nextCounts[u.itemId] || { state: "skip", qty: null, note: "" };
      diffs.push({
        itemId: u.itemId,
        anchorId: item.anchorId,
        name: item.name,
        beforeState: before.state,
        beforeQty: before.qty,
        afterState: u.state,
        afterQty: u.qty,
        variance: u.qty - item.bookQty,
      });
      nextCounts[u.itemId] = { state: u.state, qty: u.qty, note: u.note };
    }

    setCounts(nextCounts);
    const entry: AuditBatchEntry = {
      batchId,
      timestamp: new Date().toISOString(),
      sourceMode,
      operatorLabel: operator || "",
      rowCount: diffs.length,
      note,
      reversesBatchId,
      diffs,
    };
    setAuditLog((prev) => [
      ...prev.map((b) => (reversesBatchId && b.batchId === reversesBatchId ? { ...b, undoneByBatchId: batchId } : b)),
      entry,
    ]);
  };

  const handleCommitGridDrafts = (sourceMode: IoCommitSource, note: string) => {
    const updates = catalog
      .map((item) => {
        const c = counts[item.id];
        if (!c || c.state === "skip") return null;
        return { itemId: item.id, state: c.state, qty: c.state === "zero" ? 0 : c.qty ?? 0, note: c.note };
      })
      .filter((x): x is { itemId: string; state: "zero" | "qty"; qty: number; note: string } => x !== null);
    if (updates.length > 0) commitBatch(updates, sourceMode, note);
  };

  const handleUndoBatch = (target: AuditBatchEntry) => {
    if (target.undoneByBatchId || target.sourceMode === "undo") return;
    const undoBatchId = `BATCH-${String(auditLog.length + 1).padStart(3, "0")}`;
    const nextCounts = { ...counts };
    const revDiffs: AuditDiffItem[] = [];
    for (const d of target.diffs) {
      const cur = nextCounts[d.itemId] || { state: "skip", qty: null, note: "" };
      revDiffs.push({
        itemId: d.itemId,
        anchorId: d.anchorId,
        name: d.name,
        beforeState: cur.state,
        beforeQty: cur.qty,
        afterState: d.beforeState,
        afterQty: d.beforeQty,
        variance: d.beforeQty !== null ? d.beforeQty - (catalogById.get(d.itemId)?.bookQty ?? 0) : null,
      });
      nextCounts[d.itemId] = { state: d.beforeState, qty: d.beforeQty, note: `Reverted ${target.batchId}` };
    }
    setCounts(nextCounts);
    setAuditLog((prev) => [
      ...prev.map((b) => (b.batchId === target.batchId ? { ...b, undoneByBatchId: undoBatchId } : b)),
      {
        batchId: undoBatchId,
        timestamp: new Date().toISOString(),
        sourceMode: "undo",
        operatorLabel: operator || "",
        rowCount: revDiffs.length,
        note: `Compensating undo of ${target.batchId}`,
        reversesBatchId: target.batchId,
        diffs: revDiffs,
      },
    ]);
  };

  const activeProfile = EXPORT_PROFILES.find((p) => p.id === exportProfileId) || EXPORT_PROFILES[0];
  const tsvPreview = useMemo(
    () => buildTabMappedTsv(activeProfile, catalog, counts, activeBatchId, guardLeadingZeros),
    [activeProfile, catalog, counts, activeBatchId, guardLeadingZeros],
  );

  const handleCopyTsv = async () => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(tsvPreview);
      setExportMsg(`Copied tab-mapped .tsv patch (${activeProfile.label}) to clipboard.`);
    } catch {
      setExportMsg("TSV preview ready below (select & copy).");
    }
  };

  const handleDownloadCsv = () => {
    const csv = buildDeltaCsvBom(catalog, counts, activeBatchId, guardLeadingZeros);
    triggerTextDownload(`tracker-delta-${activeBatchId}.csv`, csv, "text/csv;charset=utf-8");
    setExportMsg(`Downloaded UTF-8 BOM delta CSV (tracker-delta-${activeBatchId}.csv).`);
  };

  const handleDownloadJson = () => {
    const json = buildDeltaJsonPack(snapshot?.snapshotId || "UNFROZEN", activeBatchId, operator, catalog, counts, auditLog);
    triggerTextDownload(`tracker-delta-v1-${activeBatchId}.json`, json, "application/json;charset=utf-8");
    setExportMsg(`Downloaded backup (tracker-delta-v1-${activeBatchId}.json).`);
  };

  const handleDownloadXlsx = () => {
    const numericCols = new Set(["beforeQty", "afterQty", "variance"]);
    const textCols: number[] = [];
    const colWidths = activeProfile.columns.map((c, idx) => {
      if (!numericCols.has(c)) textCols.push(idx);
      if (c === "name" || c === "note") return 34;
      if (c === "timestamp") return 22;
      if (c === "room" || c === "etchedId") return 16;
      return 13;
    });
    const ts = new Date().toISOString();
    const rows: (string | number | null)[][] = [];
    for (const item of catalog) {
      const entry = counts[item.id] || { state: "skip", qty: null, note: "" };
      const afterVal = entry.state === "zero" ? 0 : entry.state === "qty" ? entry.qty : "";
      const variance = afterVal === "" ? "" : Number(afterVal) - item.bookQty;
      if (activeProfile.id === "p485_discrepancy_delta" && (afterVal === "" || variance === 0)) continue;
      const status =
        entry.state === "zero"
          ? "0_MISSING"
          : entry.state === "skip"
            ? "UNCOUNTED"
            : variance === 0
              ? "MATCH"
              : "DELTA";
      const rowMap: Record<string, string | number | null> = {
        anchorId: item.anchorId,
        itemId: item.id,
        etchedId: item.etchedId,
        name: item.name,
        room: item.room,
        beforeQty: item.bookQty,
        afterQty: afterVal,
        variance,
        status,
        batchId: activeBatchId,
        timestamp: ts,
        note: entry.note,
      };
      rows.push(activeProfile.columns.map((c) => rowMap[c] ?? ""));
    }
    const fname = `tracker-${activeProfile.id}-${activeBatchId}.xlsx`;
    triggerXlsxDownload(fname, {
      sheetName: activeProfile.label,
      headers: [...activeProfile.columns],
      rows,
      colWidths,
      textCols,
      formulaGuard: guardLeadingZeros,
    });
    setExportMsg(`Downloaded OOXML workbook (${fname}, ${rows.length} rows, 5 tabs).`);
  };

  const handleDownloadFieldCountXlsx = () => {
    const rows = catalog.map((item) => [
      item.id,
      item.etchedId,
      item.name,
      item.room,
      item.bookQty,
      counts[item.id]?.state === "zero" ? 0 : counts[item.id]?.state === "qty" ? counts[item.id].qty : "",
      item.status,
    ]);
    const fname = `tracker-field-count-bw-${activeBatchId}.xlsx`;
    triggerFieldCountXlsxDownload(fname, {
      sheetName: "Field_Count",
      headers: ["itemId", "etchedId", "name", "room", "beforeQty", "afterQty", "status"],
      rows,
      formulaGuard: guardLeadingZeros,
    });
    setExportMsg(`Downloaded B&W Field Count Sheet (${fname}, ${rows.length} rows).`);
  };

  return (
    <section className="io-wrap" data-testid="io-workspace-panel" aria-label="Round-Trip I/O and Reconciliation Workspace">
      <div className="io-top-bar wa-no-print">
        <div>
          <div className="cad-status-strip">
            <span className="cad-strip-item"><span className={`cad-dot${snapshot ? " ok" : " warn"}`} aria-hidden="true" /><span>Snapshot</span><span>{snapshot ? snapshot.label : "No snapshot"}</span></span>
            <span className="cad-strip-item"><span className="cad-dot ok" aria-hidden="true" /><span>{auditLog.length}</span><span>Batches</span></span>
          </div>
        </div>

        <div className="io-actions">
          <Button
            size="compact"
            className={`amv-mini-btn${snapshot ? " active" : ""}`}
            data-testid="io-freeze-snapshot-btn"
            onClick={handleFreezeSnapshot}
          >
            <Camera size={12} aria-hidden="true" /> {snapshot ? "Re-Freeze" : "Freeze"}
          </Button>
          <Button
            size="compact"
            className={`amv-mini-btn${blindMode ? " active" : ""}`}
            data-testid="io-global-blind-toggle"
            aria-pressed={blindMode}
            onClick={() => setBlindMode((v) => !v)}
          >
            {blindMode ? <EyeOff size={12} aria-hidden="true" /> : <Eye size={12} aria-hidden="true" />}
            Blind
          </Button>
        </div>
      </div>

      <SectionTabs
        className="io-tabs wa-no-print"
        ariaLabel="Data standings"
        activeId={activeTab}
        onSelect={(id) => setActiveTab(id as IoSubTab)}
        tabs={[
          { id: "paste", label: "Import", icon: <FileInputIcon size={14} aria-hidden="true" />, testId: "io-tab-paste" },
          { id: "intake", label: "Intake", icon: <FileInputIcon size={14} aria-hidden="true" />, testId: "io-tab-intake" },
          { id: "grid", label: "Grid", icon: <Grid3x3 size={14} aria-hidden="true" />, testId: "io-tab-grid" },
          { id: "print", label: "Print", icon: <Printer size={14} aria-hidden="true" />, testId: "io-tab-print" },
          { id: "export", label: "Export", icon: <Download size={14} aria-hidden="true" />, testId: "io-tab-export" },
          { id: "audit", label: "Log", icon: <History size={14} aria-hidden="true" />, testId: "io-tab-audit" },
        ]}
      />
      {activeTab === "paste" && (
        <SmartPasteImporter
          catalog={catalog}
          blindMode={blindMode}
          batchId={activeBatchId}
          onCommitRows={(updates, src, note) => commitBatch(updates, src, note)}
        />
      )}

      {activeTab === "intake" && (
        <div className="io-intake-stack">
          <TranscriptionConfirmPanel
            catalog={catalog}
            batchId={activeBatchId}
            operator={operator}
            onCommitRows={(updates, src, note) => commitBatch(updates, src, note)}
          />
          <WorkbookIntakePanel
            catalog={catalog}
            batchId={activeBatchId}
            onCommitRows={(updates, src, note) => commitBatch(updates, src, note)}
          />
          <TurnoverPanel catalog={catalog} counts={counts} scopeLabel="Standing population" />
        </div>
      )}

      {activeTab === "grid" && (
        <CountGrid
          catalog={catalog}
          counts={counts}
          blindMode={blindMode}
          onUpdateDraftCount={(itemId, entry) =>
            setCounts((prev) => ({ ...prev, [itemId]: entry }))
          }
          onCommitAllDrafts={handleCommitGridDrafts}
        />
      )}


      {activeTab === "print" && (
        <div className="io-print-standing">
          <PrintableCountSheet
            catalog={catalog}
            blindMode={blindMode}
            batchId={activeBatchId}
            operatorLabel={operator}
          />
          <PrintStudio />
        </div>
      )}

      {activeTab === "export" && (
        <div className="io-card" data-testid="io-export-panel">
          <div className="io-head">
            <div>
              <h3><Download size={16} aria-hidden="true" /> Exports</h3>
              <div className="io-sub">
                <span>TSV</span>
                <span>CSV</span>
                <span>JSON</span>
                <span>XLSX</span>
              </div>
            </div>
            <Checkbox
              checked={guardLeadingZeros}
              onChange={(checked) => setGuardLeadingZeros(checked)}
              label="Guard leading zeros"
            />
          </div>

          <div className="io-actions">
            <Select
              className="amv-select"
              testId="io-export-profile-select"
              label="Excel tab profile"
              value={exportProfileId}
              onChange={setExportProfileId}
              options={EXPORT_PROFILES.map((prof) => ({ value: prof.id, label: prof.label }))}
            />
            <Button variant="secondary" data-testid="io-copy-tsv-btn" onClick={() => void handleCopyTsv()}>
              <Copy size={14} aria-hidden="true" /> Copy .tsv Patch
            </Button>
            <Button size="compact" className="amv-mini-btn" data-testid="io-download-csv-btn" onClick={handleDownloadCsv}>
              <Download size={12} aria-hidden="true" /> Delta .csv (UTF-8 BOM)
            </Button>
            <Button size="compact" className="amv-mini-btn" data-testid="io-download-json-btn" onClick={handleDownloadJson}>
              <Download size={12} aria-hidden="true" /> Backup .json
            </Button>
            <Button variant="primary" data-testid="io-download-xlsx-btn" onClick={handleDownloadXlsx}>
              <Download size={12} aria-hidden="true" /> Export .xlsx
            </Button>
            <Button size="compact" className="amv-mini-btn" data-testid="io-download-xlsx-field-btn" onClick={handleDownloadFieldCountXlsx}>
              <Printer size={12} aria-hidden="true" /> Field Count .xlsx
            </Button>
          </div>

          {recordsExport.ready && (
            <div className="io-actions">
              <Select
                className="amv-select"
                testId="io-records-scope-select"
                label="Records-only export scope"
                value={recordsScope}
                onChange={setRecordsScope}
                options={[
                  { value: "", label: "Whole register" },
                  ...recordsExport.locations.map((l) => ({
                    value: String(l.id),
                    label: String(l.name ?? l.id),
                  })),
                ]}
              />
              <Button
                size="compact"
                className="amv-mini-btn"
                data-testid="io-download-records-btn"
                onClick={() => {
                  const rows = recordsExport.recordsFor(recordsScope || null);
                  triggerTextDownload(
                    `records-export-${recordsScope || "all"}.csv`,
                    buildRecordsExportCsv(rows, guardLeadingZeros),
                    "text/csv;charset=utf-8"
                  );
                  setExportMsg(`Downloaded records-only export (${rows.length} records, scope ${recordsScope || "whole register"}).`);
                }}
              >
                <Download size={12} aria-hidden="true" /> Records-only .csv
              </Button>
            </div>
          )}

          {exportMsg && (
            <StatusBanner tone="ok" compact icon={<Check size={14} aria-hidden="true" />} className="io-status-bar ok" testId="io-export-msg">
              {exportMsg}
            </StatusBanner>
          )}

          <Textarea
            readOnly
            mono
            className="io-textarea io-tsv-preview"
            data-testid="io-tsv-preview"
            rows={8}
            value={tsvPreview}
            aria-label="Tab-mapped TSV preview"
          />
        </div>
      )}

      {activeTab === "audit" && (
        <div className="io-card" data-testid="io-audit-panel">
          <div className="io-head">
            <div>
              <h3><History size={16} aria-hidden="true" /> Audit Log</h3>
              <div className="io-sub">
                Append-only, reversible
              </div>
            </div>
          </div>

          {auditLog.length === 0 ? (
            <EmptyState message="No batches yet." action={<Button size="compact" variant="ghost" className="amv-link-btn" onClick={() => setActiveTab("paste")}>Paste</Button>} />
          ) : (
            <div className="io-table-wrap">
              <table className="ui-data-table sm-q-table" aria-label="Immutable batch audit log">
                <thead>
                  <tr>
                    <th>Batch ID</th>
                    <th>Timestamp</th>
                    <th>Source</th>
                    <th>Operator</th>
                    <th>Rows</th>
                    <th>Note</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[...auditLog].reverse().map((b) => (
                    <tr key={b.batchId} data-testid={`io-audit-row-${b.batchId}`}>
                      <td><code>{b.batchId}</code></td>
                      <td>{formatDisplayDateTime(b.timestamp)}</td>
                      <td><span className="io-flag-amber">{IO_SOURCE_LABELS[b.sourceMode] ?? b.sourceMode}</span></td>
                      <td>{b.operatorLabel}</td>
                      <td className="io-mono">{b.rowCount}</td>
                      <td>
                      <div className="io-audit-note-cell">
                        <span>{b.note}</span>
                        {b.undoneByBatchId && <span className="io-flag-amber io-audit-badge-gap">Undone</span>}
                        {b.undoneByBatchId && <code>{b.undoneByBatchId}</code>}
                      </div>
                    </td>
                      <td>
                        {b.sourceMode !== "undo" && !b.undoneByBatchId ? (
                          <Button
                            size="compact"
                            className="cad-eye-btn"
                            data-testid={`io-undo-btn-${b.batchId}`}
                            onClick={() => handleUndoBatch(b)}
                          >
                            <RotateCcw size={12} aria-hidden="true" /> Undo Batch
                          </Button>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
