/** IO-S01 — Smart Paste & Diff Importer (G-C4 v2.1).
 * Parses messy Notes app lines, AI photo transcriptions (TSV/CSV/pipe), and Excel pastes
 * into a BEFORE / AFTER / VARIANCE / CONFIDENCE staging table with amber flags,
 * partial commit + rejected-rows.csv download, and 1-click copyable AI prompt. */
import { useMemo, useState } from "react";
import { AlertTriangle, Check, Copy, Download, FileInput, Sparkles } from "lucide-react";
import { buildRejectedRowsCsv, parseSmartPaste, triggerTextDownload } from "./ioMatcher";
import {
  AI_PROMPT_TEMPLATE,
  SAMPLE_AI_TSV_INPUT,
  SAMPLE_NOTES_INPUT,
  type IoCatalogItem,
  type IoCommitSource,
  type StagedImportRow,
} from "./ioTypes";
import { HelpPopover } from "../HelpPopover";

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

  const validRows = staged.filter((r) => r.included && r.selectedItemId && (r.afterState === "qty" || r.afterState === "zero"));
  const rejectedRows = staged.filter((r) => !validRows.includes(r));

  const handleCommitValid = () => {
    const seen = new Map<string, { itemId: string; state: "zero" | "qty"; qty: number; note: string }>();
    for (const r of validRows) {
      if (!r.selectedItemId) continue;
      const qtyVal = r.afterState === "zero" ? 0 : r.afterQty ?? 0;
      const existing = seen.get(r.selectedItemId);
      if (existing && r.duplicateResolution === "keep_first") continue;
      if (existing && r.duplicateResolution === "sum") {
        const sum = existing.qty + qtyVal;
        seen.set(r.selectedItemId, { itemId: r.selectedItemId, state: sum === 0 ? "zero" : "qty", qty: sum, note: `${existing.note}; ${r.rawNote}`.trim() });
      } else {
        seen.set(r.selectedItemId, { itemId: r.selectedItemId, state: qtyVal === 0 ? "zero" : "qty", qty: qtyVal, note: r.rawNote || "Smart Paste" });
      }
    }
    const updates = Array.from(seen.values());
    if (updates.length === 0) return;
    const isTsv = rawText.includes("\t");
    onCommitRows(updates, isTsv ? "paper_ai" : "notes", `Partial commit: ${updates.length} applied, ${rejectedRows.length} rejected`);
    setCommitMsg(`${updates.length} committed · ${rejectedRows.length} rejected`);
  };

  const handleDownloadRejected = () => {
    if (rejectedRows.length === 0) return;
    triggerTextDownload("rejected-rows.csv", buildRejectedRowsCsv(rejectedRows), "text/csv;charset=utf-8");
  };

  return (
    <div className="io-card" data-testid="io-smart-paste-panel">
      <div className="io-head">
        <div>
          <h3><FileInput size={15} aria-hidden="true" /> Smart Paste <HelpPopover label="Smart Paste help" testId="help-smart-paste">Offline TSV, CSV, JSON, or notes matcher with exact/normalized/fuzzy scoring, partial commit, and rejected-rows.csv download. Zero built-in AI calls.</HelpPopover></h3>
          <div className="io-sub">
            Offline &middot; TSV/CSV/JSON
          </div>
        </div>
        <div className="io-actions">
          <button
            type="button"
            className={`amv-mini-btn${promptCopied ? " active" : ""}`}
            data-testid="io-copy-ai-prompt-btn"
            onClick={() => void handleCopyPrompt()}
          >
            {promptCopied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
            {promptCopied ? " Prompt Copied" : " Copy AI Prompt"}
          </button>
          <button type="button" className="amv-mini-btn" data-testid="io-load-notes-sample" onClick={() => runStage(SAMPLE_NOTES_INPUT)}>
            <Sparkles size={12} aria-hidden="true" /> Sample Notes
          </button>
          <button type="button" className="amv-mini-btn" data-testid="io-load-tsv-sample" onClick={() => runStage(SAMPLE_AI_TSV_INPUT)}>
            Sample AI TSV
          </button>
        </div>
      </div>

      <div className="io-paste-grid">
        <textarea
          className="io-textarea"
          data-testid="io-smart-paste-input"
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          placeholder="Paste TSV, CSV, or notes…"
          rows={5}
          aria-label="Smart Paste input text"
        />
        <div className="io-paste-side">
          <button type="button" className="ui-btn ui-btn-primary" data-testid="io-stage-btn" onClick={() => runStage(rawText)}>
            Stage &amp; Validate Diff
          </button>
          <button
            type="button"
            className="amv-mini-btn"
            data-testid="io-commit-valid-btn"
            disabled={validRows.length === 0}
            onClick={handleCommitValid}
          >
            Commit Valid ({validRows.length})
          </button>
          <button
            type="button"
            className="amv-mini-btn"
            data-testid="io-download-rejected-btn"
            disabled={rejectedRows.length === 0}
            onClick={handleDownloadRejected}
          >
            <Download size={12} aria-hidden="true" /> rejected-rows.csv ({rejectedRows.length})
          </button>
        </div>
      </div>

      {commitMsg && (
        <div className="io-status-bar ok" role="status" data-testid="io-commit-msg">
          {commitMsg}
        </div>
      )}

      {staged.length > 0 && (
        <div className="io-table-wrap">
          <table className="sm-q-table io-stage-table" data-testid="io-staging-table" aria-label="Smart Paste staging diff table">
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
                const beforeText = !matched ? "—" : blindMode ? "MASKED" : String(matched.bookQty);
                const afterText = r.afterState === "skip" ? "SKIP" : r.afterState === "zero" ? "0 MISSING" : String(r.afterQty);
                const varVal = matched && (r.afterState === "qty" || r.afterState === "zero") ? (r.afterQty ?? 0) - matched.bookQty : null;
                const varText = blindMode || varVal === null ? "—" : varVal > 0 ? `+${varVal}` : String(varVal);
                return (
                  <tr key={r.rowNum} className={r.flags.length > 0 ? "io-row-flagged" : undefined} data-testid={`io-stage-row-${r.rowNum}`}>
                    <td><code>#{r.rowNum}</code></td>
                    <td className="io-src-cell"><code>{r.sourceText}</code></td>
                    <td>
                      {matched && !r.flags.includes("AMBIGUOUS") ? (
                        <span className="io-name-ellipsis" title={matched.name}><code>{matched.id}</code> &middot; {matched.name}</span>
                      ) : (
                        <select
                          className="amv-select io-inline-select"
                          aria-label={`Select item for row ${r.rowNum}`}
                          value={r.selectedItemId || ""}
                          onChange={(e) => updateRow(r.rowNum, { selectedItemId: e.target.value || null })}
                        >
                          <option value="">Pick match ({r.candidates.length})...</option>
                          {r.candidates.map((c) => (
                            <option key={c.item.id} value={c.item.id}>
                              [{c.confidence}%] {c.item.id} {c.item.name.slice(0, 26)}
                            </option>
                          ))}
                        </select>
                      )}
                    </td>
                    <td><span className="io-mono">{r.confidence}%</span></td>
                    <td><span className="io-mono">{beforeText}</span></td>
                    <td>
                      {r.flags.includes("BLANK_VS_ZERO") ? (
                        <div className="io-mini-group">
                          <button
                            type="button"
                            className="cad-eye-btn"
                            onClick={() => updateRow(r.rowNum, { afterState: "zero", afterQty: 0, flags: r.flags.filter((f) => f !== "BLANK_VS_ZERO") })}
                          >
                            0 Missing
                          </button>
                          <button
                            type="button"
                            className="cad-eye-btn"
                            onClick={() => updateRow(r.rowNum, { afterState: "skip", afterQty: null, included: false })}
                          >
                            Skip
                          </button>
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
                            <AlertTriangle size={10} aria-hidden="true" /> {f}
                          </span>
                        ))}
                        {r.flags.length === 0 && <span className="io-ok-txt">VALID</span>}
                        {r.flags.includes("DUPLICATE") && (
                          <select
                            className="amv-select io-inline-select"
                            aria-label={`Duplicate strategy for row ${r.rowNum}`}
                            value={r.duplicateResolution || "keep_last"}
                            onChange={(e) => updateRow(r.rowNum, { duplicateResolution: e.target.value as StagedImportRow["duplicateResolution"] })}
                          >
                            <option value="keep_last">Keep Last</option>
                            <option value="keep_first">Keep First</option>
                            <option value="sum">Sum Qty</option>
                          </select>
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
