/** IO-12 / CP-16: workbook intake as a diff, not an overwrite.
 * A filled count workbook pasted back in is read under the packet
 * contract (locked ID and name columns, numeric quantity cells, the
 * fixed status vocabulary) and staged as a diff against the standing
 * counts. Deletion claims are recorded and never executed at intake;
 * rejected rows download as the row-shaped import error file. */
import { useMemo, useState } from "react";
import { Download, FileInput as FileInputIcon } from "lucide-react";
import { triggerTextDownload } from "./ioMatcher";
import { Button, Textarea } from "../../../ui";
import {
  buildImportErrorFile,
  intakeWorkbook,
  type WorkbookRow,
} from "../../../core/ports/facades/intake";
import type { IoCatalogItem, IoCommitSource } from "../../../core/ports/facades/io";

export interface WorkbookIntakePanelProps {
  catalog: IoCatalogItem[];
  batchId: string;
  onCommitRows: (
    updates: Array<{ itemId: string; state: "zero" | "qty"; qty: number; note: string }>,
    sourceMode: IoCommitSource,
    note: string,
  ) => void;
}

function parseWorkbookText(text: string): WorkbookRow[] {
  const rows: WorkbookRow[] = [];
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  lines.forEach((line, i) => {
    const cells = line.includes("\t") ? line.split("\t").map((c) => c.trim()) : line.split(",").map((c) => c.trim());
    if (i === 0 && /item/i.test(cells[0] || "")) return;
    rows.push({
      rowNum: i + 1,
      itemId: cells[0] || "",
      name: cells[1] || "",
      qtyText: cells[2] || "",
      statusText: cells[3] || "",
    });
  });
  return rows;
}

export function WorkbookIntakePanel({ catalog, batchId, onCommitRows }: WorkbookIntakePanelProps) {
  const [rawText, setRawText] = useState("");
  const [commitMsg, setCommitMsg] = useState("");

  const result = useMemo(() => {
    if (!rawText.trim()) return null;
    return intakeWorkbook(
      parseWorkbookText(rawText),
      catalog.map((c) => ({ itemId: c.id, name: c.name, bookQty: c.bookQty, status: c.status })),
    );
  }, [rawText, catalog]);

  const handleCommitDiff = () => {
    if (!result || result.refused) return;
    const updates = result.diff.map((d) => ({
      itemId: d.itemId,
      state: (d.afterQty === 0 ? "zero" : "qty") as "zero" | "qty",
      qty: d.afterQty,
      note: `Workbook intake ${batchId}`,
    }));
    if (updates.length > 0) {
      onCommitRows(updates, "excel_paste", `Workbook diff intake: ${updates.length} changed, ${result.rejections.length} rejected, ${result.deletionClaims.length} deletion claims recorded`);
    }
    setCommitMsg(`Committed ${updates.length} diff rows; ${result.deletionClaims.length} deletion claims recorded, not executed`);
  };

  const handleDownloadErrors = () => {
    if (!result || result.rejections.length === 0) return;
    triggerTextDownload("import-errors.csv", buildImportErrorFile(result.rejections), "text/csv;charset=utf-8");
  };

  return (
    <div className="io-card" data-testid="io-workbook-intake-panel">
      <div className="io-head">
        <div>
          <h3><FileInputIcon size={16} aria-hidden="true" /> Workbook Intake</h3>
          <div className="io-sub">
            <span>Diff, not overwrite</span>
            <span>ID, Name, Qty, Status per row</span>
          </div>
        </div>
        <div className="io-actions">
          <Button
            size="compact"
            className="amv-mini-btn"
            data-testid="io-workbook-commit-btn"
            disabled={!result || result.refused || result.diff.length === 0}
            onClick={handleCommitDiff}
          >
            Commit Diff ({result ? result.diff.length : 0})
          </Button>
          <Button
            size="compact"
            className="amv-mini-btn"
            data-testid="io-workbook-errors-btn"
            disabled={!result || result.rejections.length === 0}
            onClick={handleDownloadErrors}
          >
            <Download size={12} aria-hidden="true" /> import-errors.csv ({result ? result.rejections.length : 0})
          </Button>
        </div>
      </div>
      <Textarea
        className="io-textarea"
        data-testid="io-workbook-input"
        value={rawText}
        onChange={(e) => setRawText(e.target.value)}
        placeholder="Paste the filled workbook rows"
        rows={5}
        aria-label="Workbook intake input text"
      />
      {commitMsg && (
        <div className="io-status-bar ok" role="status" data-testid="io-workbook-commit-msg">
          {commitMsg}
        </div>
      )}
      {result && result.refused && (
        <div className="io-status-bar" role="status" data-testid="io-workbook-refusal">
          Refused whole: {result.refusalReason}
        </div>
      )}
      {result && !result.refused && (
        <div className="io-table-wrap">
          <table className="sm-q-table" data-testid="io-workbook-diff-table" aria-label="Workbook intake diff">
            <thead>
              <tr>
                <th>Item</th>
                <th>Before</th>
                <th>After</th>
                <th>Variance</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {result.diff.map((d) => (
                <tr key={d.itemId} data-testid={`io-workbook-diff-${d.itemId}`}>
                  <td><code>{d.itemId}</code><span>{d.name}</span></td>
                  <td>{d.beforeQty}</td>
                  <td>{d.afterQty}</td>
                  <td>{d.variance > 0 ? `+${d.variance}` : String(d.variance)}</td>
                  <td>{d.beforeStatus === d.afterStatus ? d.afterStatus : `${d.beforeStatus} to ${d.afterStatus}`}</td>
                </tr>
              ))}
              {result.deletionClaims.map((id) => (
                <tr key={id} data-testid={`io-workbook-deletion-claim-${id}`}>
                  <td><code>{id}</code></td>
                  <td colSpan={4}>Deletion claim recorded, not executed</td>
                </tr>
              ))}
              {result.rejections.map((r) => (
                <tr key={r.rowNum} data-testid={`io-workbook-rejection-${r.rowNum}`}>
                  <td><code>{r.itemId || "No ID"}</code></td>
                  <td colSpan={4}>Rejected: {r.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
