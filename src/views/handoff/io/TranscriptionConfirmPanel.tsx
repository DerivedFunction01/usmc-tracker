/** IO-01 / CP-15 / SN-13: transcription intake as a propose-and-
 * confirm loop. Pasted readings stage as proposals; the system
 * proposes each reading's discrepancy class, the operator decides
 * every standing class (confirm, correct, or reject), and only then
 * does anything post. Posted records carry both timestamps: when the
 * count was taken on paper and when it was entered here (IO-13). */
import { useMemo, useState } from "react";
import { Check, FileInput as FileInputIcon } from "lucide-react";
import { parseSmartPaste } from "./ioMatcher";
import { Button, Field, Input, Select, Textarea } from "../../../ui";
import {
  DISCREPANCY_CLASS_LABELS,
  PROPOSAL_STANDING_LABELS,
  buildTranscriptionProposals,
  postTranscription,
  undecidedClasses,
  type ClassDecision,
  type ClassDecisionKind,
  type DiscrepancyClass,
  type TranscriptionSession,
  type TranscriptionSourceRow,
} from "../../../core/ports/facades/intake";
import type { IoCatalogItem, IoCommitSource } from "../../../core/ports/facades/io";

export interface TranscriptionConfirmPanelProps {
  catalog: IoCatalogItem[];
  batchId: string;
  operator: string;
  onCommitRows: (
    updates: Array<{ itemId: string; state: "zero" | "qty"; qty: number; note: string }>,
    sourceMode: IoCommitSource,
    note: string,
  ) => void;
}

function identifierFromLine(line: string): string {
  const cells = line.includes("\t") ? line.split("\t") : line.split(",");
  if (cells.length >= 5) return (cells[1] || cells[0] || "").trim();
  if (cells.length >= 2) return (cells[0] || "").trim();
  return (line.trim().split(/\s+/)[0] || "").trim();
}

export function TranscriptionConfirmPanel({ catalog, batchId, operator, onCommitRows }: TranscriptionConfirmPanelProps) {
  const [rawText, setRawText] = useState("");
  const [takenDate, setTakenDate] = useState("");
  const [takenTime, setTakenTime] = useState("");
  const [artifactLabel, setArtifactLabel] = useState("");
  const [session, setSession] = useState<TranscriptionSession | null>(null);
  const [decisions, setDecisions] = useState<Record<string, { kind: ClassDecisionKind; correctedQty: string }>>({});
  const [postMsg, setPostMsg] = useState("");

  const standingClasses = useMemo(() => {
    if (!session) return [] as DiscrepancyClass[];
    return [...new Set(session.proposals.map((p) => p.discrepancyClass))].filter((c) => c !== "none");
  }, [session]);

  const classDecisions: ClassDecision[] = useMemo(
    () =>
      standingClasses
        .filter((c) => decisions[c])
        .map((c) => ({
          discrepancyClass: c,
          decision: decisions[c].kind,
          correctedQty: decisions[c].kind === "correct" ? Number(decisions[c].correctedQty) : null,
          decidedBy: operator || "unassigned",
          decidedAt: new Date().toISOString(),
        })),
    [standingClasses, decisions, operator],
  );

  const pending = session ? undecidedClasses(session, classDecisions) : [];

  const handleStage = () => {
    const staged = parseSmartPaste(rawText, catalog, 2);
    const lines = rawText.split(/\r?\n/).filter((l) => l.trim().length > 0);
    const rows: TranscriptionSourceRow[] = staged.map((r, i) => ({
      rowNum: r.rowNum,
      sourceText: r.sourceText,
      identifierText: identifierFromLine(lines[i] ?? r.sourceText),
      qtyText: r.rawQtyText,
      state: r.afterState,
      qty: r.afterQty,
      note: r.rawNote,
      matchedItemId: r.selectedItemId,
      candidateItemIds: r.candidates.map((c) => c.item.id),
      confidence: r.confidence,
      flags: [...r.flags],
    }));
    setSession(
      buildTranscriptionProposals(rows, catalog, {
        periodId: batchId,
        takenAt: takenDate ? new Date(`${takenDate}T${takenTime || "00:00"}:00`).toISOString() : new Date().toISOString(),
        provenance: {
          counter: operator || "unassigned",
          artifactLabel: artifactLabel || "Transcribed artifact",
          instrument: "Paste transcription",
        },
      }),
    );
    setDecisions({});
    setPostMsg("");
  };

  const handlePost = () => {
    if (!session) return;
    const result = postTranscription(session, classDecisions, new Date().toISOString());
    if (!result.ok) {
      setPostMsg(`Not posted: ${result.undecidedClasses.map((c) => DISCREPANCY_CLASS_LABELS[c]).join(", ")} undecided`);
      return;
    }
    const updates = result.posted
      .filter((r) => r.state === "qty" || r.state === "zero")
      .map((r) => ({
        itemId: r.itemId,
        state: r.state as "zero" | "qty",
        qty: r.qty ?? 0,
        note: `Transcription ${batchId} taken ${r.takenAt}`,
      }));
    const confirmedBlanks = result.posted.filter((r) => r.state === "skip").length;
    if (updates.length > 0) {
      onCommitRows(updates, "paper_ai", `Transcription confirm: ${updates.length} posted, ${confirmedBlanks} confirmed blank, ${result.rejectedRowNums.length} rejected`);
    }
    setPostMsg(`Posted ${updates.length} counts, ${confirmedBlanks} confirmed blank, ${result.rejectedRowNums.length} rejected`);
  };

  return (
    <div className="io-card" data-testid="io-transcription-confirm-panel">
      <div className="io-head">
        <div>
          <h3><FileInputIcon size={16} aria-hidden="true" /> Transcription Confirmation</h3>
          <div className="io-sub">
            <span>Propose and confirm</span>
            <span>Nothing posts undecided</span>
          </div>
        </div>
      </div>
      <div className="io-paste-grid">
        <Textarea
          className="io-textarea"
          data-testid="io-transcription-input"
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          placeholder="Paste the transcribed sheet or notes"
          rows={5}
          aria-label="Transcription input text"
        />
        <div className="io-paste-side">
          <Field label="Count taken on">
            <Input
              type="date"
              data-testid="io-transcription-taken-date"
              value={takenDate}
              onChange={(e) => setTakenDate(e.target.value)}
            />
          </Field>
          <Field label="Count taken at (paper time)">
            <Input
              data-testid="io-transcription-taken-time"
              value={takenTime}
              onChange={(e) => setTakenTime(e.target.value)}
              placeholder="HH:MM"
            />
          </Field>
          <Field label="Artifact">
            <Input
              data-testid="io-transcription-artifact"
              value={artifactLabel}
              onChange={(e) => setArtifactLabel(e.target.value)}
              placeholder="Paper sheet or notes source"
            />
          </Field>
          <Button variant="primary" data-testid="io-transcription-stage-btn" onClick={handleStage}>
            Stage Proposals
          </Button>
          <Button
            size="compact"
            className="amv-mini-btn"
            data-testid="io-transcription-post-btn"
            disabled={!session || pending.length > 0}
            onClick={handlePost}
          >
            <Check size={12} aria-hidden="true" /> Post Confirmed
          </Button>
        </div>
      </div>
      {postMsg && (
        <div className="io-status-bar ok" role="status" data-testid="io-transcription-post-msg">
          {postMsg}
        </div>
      )}
      {session && standingClasses.length > 0 && (
        <div className="io-table-wrap">
          <table className="sm-q-table" data-testid="io-transcription-class-table" aria-label="Discrepancy class decisions">
            <thead>
              <tr>
                <th>Discrepancy class</th>
                <th>Rows</th>
                <th>Decision</th>
                <th>Corrected qty</th>
              </tr>
            </thead>
            <tbody>
              {standingClasses.map((c) => (
                <tr key={c} data-testid={`io-transcription-class-${c}`}>
                  <td>{DISCREPANCY_CLASS_LABELS[c]}</td>
                  <td>{session.proposals.filter((p) => p.discrepancyClass === c).length}</td>
                  <td>
                    <Select
                      className="amv-select io-inline-select"
                      compact
                      label={`Decision for ${DISCREPANCY_CLASS_LABELS[c]}`}
                      value={decisions[c]?.kind || ""}
                      onChange={(val) =>
                        setDecisions((prev) => ({
                          ...prev,
                          [c]: { kind: (val || "confirm") as ClassDecisionKind, correctedQty: prev[c]?.correctedQty || "" },
                        }))
                      }
                      options={[
                        { value: "", label: "Undecided" },
                        { value: "confirm", label: "Confirm" },
                        { value: "correct", label: "Correct" },
                        { value: "reject", label: "Reject" },
                      ]}
                    />
                  </td>
                  <td>
                    {decisions[c]?.kind === "correct" && (
                      <Input
                        type="number"
                        aria-label={`Corrected quantity for ${DISCREPANCY_CLASS_LABELS[c]}`}
                        value={decisions[c]?.correctedQty || ""}
                        onChange={(e) =>
                          setDecisions((prev) => ({ ...prev, [c]: { kind: "correct", correctedQty: e.target.value } }))
                        }
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {session && (
        <div className="io-table-wrap">
          <table className="sm-q-table" data-testid="io-transcription-proposals-table" aria-label="Transcription proposals">
            <thead>
              <tr>
                <th>Row</th>
                <th>Source</th>
                <th>Item</th>
                <th>Qty</th>
                <th>Standing</th>
                <th>Class</th>
                <th>Reason</th>
              </tr>
            </thead>
            <tbody>
              {session.proposals.map((p) => (
                <tr key={p.rowNum} data-testid={`io-transcription-proposal-${p.rowNum}`}>
                  <td><code>#{p.rowNum}</code></td>
                  <td className="io-src-cell"><code>{p.sourceText}</code></td>
                  <td>{p.itemId || "No match"}</td>
                  <td>{p.state === "skip" ? "Blank" : String(p.qty ?? "")}</td>
                  <td>{PROPOSAL_STANDING_LABELS[p.standing]}</td>
                  <td>{DISCREPANCY_CLASS_LABELS[p.discrepancyClass]}</td>
                  <td>{p.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
