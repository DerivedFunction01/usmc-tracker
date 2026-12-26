/** IO-S01 - Smart Paste & Diff Importer (G-C4 v2.1).
 * Parses messy Notes app lines, AI photo transcriptions (TSV/CSV/pipe), and Excel pastes
 * into a BEFORE / AFTER / VARIANCE / CONFIDENCE staging table with amber flags,
 * partial commit + rejected-rows.csv download, and 1-click copyable AI prompt. */
import { useMemo, useState } from "react";
import { AlertTriangle, Check, Copy, Download, FileInput as FileInputIcon, Sparkles } from "lucide-react";
import { buildRejectedRowsCsv, parseSmartPaste, triggerTextDownload } from "./ioMatcher";
import { Button, Select, Textarea } from "../../../ui";
import { IO_CELL_STATE_LABELS, IO_FLAG_LABELS } from "../../../core/ports/facades/labels";
import {
  AI_PROMPT_TEMPLATE,
  SAMPLE_AI_TSV_INPUT,
  SAMPLE_NOTES_INPUT,
  type IoCatalogItem,
  type IoCommitSource,
  type StagedImportRow,
} from "../../../core/ports/facades/io";

export interface SmartPasteImporterProps {
  catalog: IoCatalogItem[];
  blindMode: boolean;
  batchId: string;
  onCommitRows: (
    updates: Array<{ itemId: string; state: "zero" | "qty"; qty: number; note: string }>,
    sourceMode: IoCommitSource,
    note: string,
  ) => void;
}

export function SmartPasteImporter({ catalog, blindMode, batchId, onCommitRows }: SmartPasteImporterProps) {
  const [rawText, setRawText] = useState("");
  const [staged, setStaged] = useState<StagedImportRow[]>([]);
  const [promptCopied, setPromptCopied] = useState(false);
  const [commitMsg, setCommitMsg] = useState<string>("");

  const catalogById = useMemo(() => new Map(catalog.map((c) => [c.id, c])), [catalog]);

  const runStage = (text: string) => {
    setRawText(text);
    const parsed = parseSmartPaste(text, catalog, 2);
    setStaged(parsed);
    setCommitMsg("");
  };

  const handleCopyPrompt = async () => {
    const prompt = AI_PROMPT_TEMPLATE(batchId);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(prompt);
      } else {
        const ta = document.createElement("textarea");
        ta.value = prompt;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setPromptCopied(true);
      window.setTimeout(() => setPromptCopied(false), 1800);
    } catch {
      setPromptCopied(true);
    }
  };

  const updateRow = (rowNum: number, patch: Partial<StagedImportRow>) => {
    setStaged((prev) =>
      prev.map((r) => {
        if (r.rowNum !== rowNum) return r;
        const next = { ...r, ...patch };
        if (patch.selectedItemId) {
          next.flags = next.flags.filter((f) => f !== "AMBIGUOUS");
          next.confidence = Math.max(next.confidence, 95);
        }
        const stillBlocked = next.flags.some((f) => f === "AMBIGUOUS" || f === "BLANK_VS_ZERO" || f === "NEGATIVE" || f === "NON_NUMERIC");
        if (!stillBlocked && patch.included === undefined) next.included = true;
        return next;
      }),
    );
  };

  const validRows = useMemo(
    () => staged.filter((r) => r.included && r.selectedItemId && (r.afterState === "qty" || r.afterState === "zero")),
    [staged],
  );
  const rejectedRows = useMemo(() => staged.filter((r) => !validRows.includes(r)), [staged, validRows]);

  const { dedupedUpdates, mergedDuplicateCount } = useMemo(() => {
    const seen = new Map<string, { itemId: string; state: "zero" | "qty"; qty: number; note: string }>();
    let merged = 0;
    for (const r of validRows) {
      if (!r.selectedItemId) continue;
      const qtyVal = r.afterState === "zero" ? 0 : r.afterQty ?? 0;
      const existing = seen.get(r.selectedItemId);
      if (existing) {
        merged += 1;
        if (r.duplicateResolution === "keep_first") continue;
        if (r.duplicateResolution === "sum") {
          const sum = existing.qty + qtyVal;
          seen.set(r.selectedItemId, { itemId: r.selectedItemId, state: sum === 0 ? "zero" : "qty", qty: sum, note: `${existing.note}; ${r.rawNote}`.trim() });
          continue;
        }
      }
      seen.set(r.selectedItemId, { itemId: r.selectedItemId, state: qtyVal === 0 ? "zero" : "qty", qty: qtyVal, note: r.rawNote || "Smart Paste" });
    }
    return { dedupedUpdates: Array.from(seen.values()), mergedDuplicateCount: merged };
  }, [validRows]);

  const handleCommitValid = () => {
    if (dedupedUpdates.length === 0) return;
    const isTsv = rawText.includes("\t");
    const dupNote = mergedDuplicateCount > 0 ? `, ${mergedDuplicateCount} duplicate(s) merged` : "";
    onCommitRows(dedupedUpdates, isTsv ? "paper_ai" : "notes", `Partial commit: ${dedupedUpdates.length} applied${dupNote}, ${rejectedRows.length} rejected`);
    setCommitMsg(`${dedupedUpdates.length} committed${dupNote}, ${rejectedRows.length} rejected`);
  };

  const handleDownloadRejected = () => {
    if (rejectedRows.length === 0) return;
    triggerTextDownload("rejected-rows.csv", buildRejectedRowsCsv(rejectedRows), "text/csv;charset=utf-8");
  };

  return (
    <div className="io-card" data-testid="io-smart-paste-panel">
      <div className="io-head">
        <div>
          <h3><FileInputIcon size={15} aria-hidden="true" /> Smart Paste</h3>
          <div className="io-sub">
            <span>TSV</span>
            <span>CSV</span>
            <span>JSON</span>
          </div>
        </div>
        <div className="io-actions">
          <Button
            size="compact"
            variant={promptCopied ? "primary" : "secondary"}
            className={`amv-mini-btn${promptCopied ? " active" : ""}`}
            data-testid="io-copy-ai-prompt-btn"
            onClick={() => void handleCopyPrompt()}
          >
            {promptCopied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
            {promptCopied ? " Prompt Copied" : " Copy AI Prompt"}
          </Button>
          <Button size="compact" className="amv-mini-btn" data-testid="io-load-notes-sample" onClick={() => runStage(SAMPLE_NOTES_INPUT)}>
            <Sparkles size={12} aria-hidden="true" /> Sample Notes
          </Button>
          <Button size="compact" className="amv-mini-btn" data-testid="io-load-tsv-sample" onClick={() => runStage(SAMPLE_AI_TSV_INPUT)}>
            Sample AI TSV
          </Button>
        </div>
      </div>

      <div className="io-paste-grid">
        <Textarea
          className="io-textarea"
          data-testid="io-smart-paste-input"
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          placeholder="Paste TSV, CSV, or notes…"
          rows={5}
          aria-label="Smart Paste input text"
        />
        <div className="io-paste-side">
          <Button variant="primary" data-testid="io-stage-btn" onClick={() => runStage(rawText)}>
            Stage &amp; Validate Diff
          </Button>
          <Button
            size="compact"
            className="amv-mini-btn"
            data-testid="io-commit-valid-btn"
            disabled={dedupedUpdates.length === 0}
            onClick={handleCommitValid}
          >
            {mergedDuplicateCount > 0
              ? `Commit Valid (${dedupedUpdates.length}, ${mergedDuplicateCount} merged)`
              : `Commit Valid (${dedupedUpdates.length})`}
          </Button>
          <Button
            size="compact"
            className="amv-mini-btn"
            data-testid="io-download-rejected-btn"
            disabled={rejectedRows.length === 0}
            onClick={handleDownloadRejected}
          >
            <Download size={12} aria-hidden="true" /> rejected-rows.csv ({rejectedRows.length})
          </Button>
        </div>
      </div>

      {commitMsg && (
        <div className="io-status-bar ok" role="status" data-testid="io-commit-msg">
          {commitMsg}
        </div>
      )}

      {staged.length > 0 && (
        <div className="io-table-wrap">
          <table className="sm-q-table" data-testid="io-staging-table" aria-label="Smart Paste staging diff table">
            <thead>
              <tr>
                <th>Row</th>
                <th>Source Text</th>
                <th>Matched Item</th>
                <th>Conf</th>
                <th>Before</th>
                <th>After</th>
                <th>Variance</th>
                <th>Flags / Action</th>
              </tr>
            </thead>
            <tbody>
              {staged.map((r) => {
                const matched = r.selectedItemId ? catalogById.get(r.selectedItemId) : null;
                const beforeText = !matched ? "" : blindMode ? "" : String(matched.bookQty);
                const afterText = r.afterState === "skip" ? IO_CELL_STATE_LABELS.skip : r.afterState === "zero" ? IO_CELL_STATE_LABELS.zero : String(r.afterQty);
                const varVal = matched && (r.afterState === "qty" || r.afterState === "zero") ? (r.afterQty ?? 0) - matched.bookQty : null;
                const varText = blindMode || varVal === null ? "-" : varVal > 0 ? `+${varVal}` : String(varVal);
                return (
                  <tr key={r.rowNum} className={r.flags.length > 0 ? "io-row-flagged" : undefined} data-testid={`io-stage-row-${r.rowNum}`}>
                    <td><code>#{r.rowNum}</code></td>
                    <td className="io-src-cell"><code>{r.sourceText}</code></td>
                    <td>
                      {matched && !r.flags.includes("AMBIGUOUS") ? (
                        <span>
                          <code>{matched.id}</code>
                          <span>{matched.name}</span>
                        </span>
                      ) : (
                        <span>
                          <Select
                            className="amv-select io-inline-select"
                            compact
                            label={`Select item for row ${r.rowNum}`}
                            value={r.selectedItemId || ""}
                            onChange={(val) => updateRow(r.rowNum, { selectedItemId: val || null })}
                            options={[
                              { value: "", label: "Pick match" },
                              ...r.candidates.map((c) => ({
                                value: c.item.id,
                                label: c.item.name,
                              })),
                            ]}
                          />
                          {r.candidates[0] && <span>{r.candidates[0].confidence}% match</span>}
                          <span>{r.candidates.length} candidates</span>
                        </span>
                      )}
                    </td>
                    <td><span className="io-mono">{r.confidence}%</span></td>
                    <td><span className="io-mono">{beforeText}</span></td>
                    <td>
                      {r.flags.includes("BLANK_VS_ZERO") ? (
                        <div className="io-mini-group">
                          <Button
                            size="compact"
                            className="cad-eye-btn"
                            onClick={() => updateRow(r.rowNum, { afterState: "zero", afterQty: 0, flags: r.flags.filter((f) => f !== "BLANK_VS_ZERO") })}
                          >
                            0 Missing
                          </Button>
                          <Button
                            size="compact"
                            className="cad-eye-btn"
                            onClick={() => updateRow(r.rowNum, { afterState: "skip", afterQty: null, included: false })}
                          >
                            Skip
                          </Button>
                        </div>
                      ) : (
                        <span className="io-mono">{afterText}</span>
                      )}
                    </td>
                    <td><span className={`io-mono${varVal !== null && varVal !== 0 ? " io-warn-txt" : ""}`}>{varText}</span></td>
                    <td>
                      <div className="io-flags">
                        {r.flags.map((f) => (
                          <span key={f} className="io-flag-amber" data-flag={f}>
                            <AlertTriangle size={10} aria-hidden="true" /> {IO_FLAG_LABELS[f] ?? f}
                          </span>
                        ))}
                        {r.flags.length === 0 && <span className="io-ok-txt">Valid</span>}
                        {r.flags.includes("DUPLICATE") && (
                          <Select
                            className="amv-select io-inline-select"
                            compact
                            label={`Duplicate strategy for row ${r.rowNum}`}
                            value={r.duplicateResolution || "keep_last"}
                            onChange={(val) => updateRow(r.rowNum, { duplicateResolution: val as StagedImportRow["duplicateResolution"] })}
                            options={[
                              { value: "keep_last", label: "Keep Last" },
                              { value: "keep_first", label: "Keep First" },
                              { value: "sum", label: "Sum Qty" },
                            ]}
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
