/** T22 Guardrails (#/guardrails): the guarded entry — one
 * consequential entry programmed end to end, first build at
 * lightweight weight.
 *
 * The home act is the entry whole on one screen: the
 * register line selected from the governed library (identity
 * never free-typed), its fields entered in the library's
 * fixed order (line, kind, quantity, the override reason
 * where a soft crossing stands, review), and the derived
 * value (projected on-hand, remaining against the
 * requirement, on-hand-derived shortage) standing on the
 * face and recomputing at every entry act. A soft crossing
 * is blocked from review until a named override reason
 * stands in the quality log; a hard crossing cannot stand
 * at any act, its refusal naming its arithmetic; the commit
 * act exists only in the review state, which stands below
 * as the only section carrying one. The quality log reads
 * back as its own stream, separate from the operational
 * record.
 *
 * Bounds on the face, in the backlog's terms: CB-SF2 (both
 * populations serve zero requisitions; the requisition kind
 * stands gated and no decision act stands offered), and
 * band honesty (a line whose band inputs do not serve
 * stands unbanded with the missing inputs named, never as
 * in band).
 *
 * Every record write goes through the persistence
 * contract's sanctioned path (the guardrails port persists
 * via saveThroughAdapter, the operational record and the
 * quality log as separate snapshots); no side store is
 * written. */
import { useState } from "react";
import { useGuardrails } from "../../../core/ports";
import {
  BAND_RULE,
  ENTRY_AUTHORS,
  ENTRY_KINDS,
  FIELD_ORDER,
  KIND_LABEL,
  SF2_BOUND,
  bandOf,
  bandStandingOf,
  derivedOf,
  lineOf,
  type BandStandingKind,
  type EntryKind,
  type LibraryLine,
} from "../../../core/guardrails/guardrails";

function qty(value: number | null): string {
  return value === null ? "not stated" : String(value);
}

function bandText(line: LibraryLine): string {
  const band = bandOf(line);
  if (band.standing === "unbanded") {
    return `Unbanded — missing inputs: ${band.missing.join("; ")}`;
  }
  return `Band high ${band.high} · stated ceiling ${qty(band.ceiling)}`;
}

const BAND_LABEL: Record<BandStandingKind, string> = {
  "in-band": "In band",
  "soft-crossing": "Soft crossing",
  unbanded: "Unbanded",
};

export function GuardrailsView() {
  const g = useGuardrails();
  const { state } = g;
  const fixture = state.fixture;
  const draft = state.draft;
  const draftLine = draft ? lineOf(fixture, draft.lineId) : null;
  const [qtyDraft, setQtyDraft] = useState("");
  const [reasonDraft, setReasonDraft] = useState("");

  const derived = draft && draftLine && draft.kind && draft.quantity !== null
    ? derivedOf(draftLine, draft.kind, draft.quantity)
    : null;
  const draftBand = draft && draftLine && draft.quantity !== null
    ? bandStandingOf(draftLine, draft.quantity)
    : null;

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <div>
          <h1 className="wa-title">Guardrails</h1>
          <div className="wa-sub">
            A consequential entry programmed under tiered limits: library pick, ordered
            fields, the derived value standing, commit only from review.
          </div>
        </div>
        <div className="wa-chip-row" role="group" aria-label="Population">
          {(
            [
              ["eaf", "EAF"],
              ["motor_t", "Motor Transport"],
            ] as const
          ).map(([pop, label]) => (
            <button
              key={pop}
              type="button"
              className={`gc2-btn ${g.population === pop ? "wa-btn-active" : ""}`}
              onClick={() => {
                g.setPopulation(pop);
                setQtyDraft("");
                setReasonDraft("");
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="wa-chip-row" role="group" aria-label="Entry author">
        {ENTRY_AUTHORS.map((a) => (
          <button
            key={a}
            type="button"
            className={`gc2-btn ${g.author === a ? "wa-btn-active" : ""}`}
            onClick={() => g.setAuthor(a)}
          >
            {a}
          </button>
        ))}
      </div>

      {g.notice ? <p className="wa-toast gc2-mono">{g.notice}</p> : null}

      <section className="gc2-card" aria-label="Bounds">
        <p>{SF2_BOUND}</p>
        <p>{BAND_RULE}</p>
        <p>{fixture.composition}</p>
        <p>Field order: {FIELD_ORDER.join(" · ")}</p>
      </section>

      <section className="gc2-card" aria-label="Governed library">
        <h2 className="wa-item-title">Governed library — the register itself</h2>
        <table className="wa-table">
          <thead>
            <tr>
              <th>Line</th>
              <th>Required</th>
              <th>On-hand</th>
              <th>Usage</th>
              <th>Band</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {fixture.lines.map((line) => (
              <tr key={line.itemId} aria-current={draft?.lineId === line.itemId ? "true" : undefined}>
                <td>
                  <span className="gc2-mono">{line.itemId}</span> {line.itemName} ·{" "}
                  {line.registerPartNumber ?? "part number not stated"} ·{" "}
                  {line.location ?? "no location stands in the register"}
                </td>
                <td>{qty(line.required)}</td>
                <td>{line.onHand ? `${line.onHand.value} (${line.onHand.source})` : "not stated"}</td>
                <td>{line.usage ? `${line.usage.value} (${line.usage.source})` : "not stated"}</td>
                <td>{bandText(line)}</td>
                <td>
                  <button type="button" className="gc2-btn" onClick={() => g.select(line.itemId)}>
                    Select line
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="gc2-card" aria-label="Guarded entry">
        <h2 className="wa-item-title">Guarded entry</h2>
        {!draft || !draftLine ? (
          <p>No entry stands in programme. Select a line from the library to begin.</p>
        ) : (
          <>
            <dl className="wa-kv">
              <div>
                <dt>1. Line</dt>
                <dd>
                  <span className="gc2-mono">{draftLine.itemId}</span> {draftLine.itemName} · basis{" "}
                  {draftLine.provenance.basisClass} · {draftLine.provenance.sourceRef}
                </dd>
              </div>
              <div>
                <dt>Band standing</dt>
                <dd>{bandText(draftLine)}</dd>
              </div>
            </dl>

            <div className="wa-chip-row" role="group" aria-label="Entry kind">
              <span>2. Kind:</span>
              {ENTRY_KINDS.map((k: EntryKind) => (
                <button
                  key={k}
                  type="button"
                  className={`gc2-btn ${draft.kind === k ? "wa-btn-active" : ""}`}
                  disabled={draft.stage !== "kind" && draft.stage !== "quantity"}
                  onClick={() => g.kind(k)}
                >
                  {KIND_LABEL[k]}
                </button>
              ))}
            </div>

            <div className="wa-chip-row">
              <span>3. Quantity:</span>
              <input
                type="number"
                aria-label="Entry quantity"
                disabled={draft.kind === null || draft.stage !== "quantity"}
                value={qtyDraft}
                onChange={(e) => setQtyDraft(e.target.value)}
              />
              <button
                type="button"
                className="gc2-btn"
                disabled={draft.kind === null || draft.stage !== "quantity"}
                onClick={() => {
                  const raw = qtyDraft.trim();
                  if (raw === "") return;
                  const value = Number(raw);
                  if (!Number.isNaN(value)) g.quantity(value);
                }}
              >
                Enter quantity
              </button>
              {draft.quantity !== null ? <span>Standing quantity: {draft.quantity}</span> : null}
            </div>

            {derived ? (
              <dl className="wa-kv" aria-label="Derived value">
                <div><dt>Derived: projected on-hand</dt><dd>{qty(derived.projectedOnHand)}</dd></div>
                <div><dt>Derived: remaining against the requirement</dt><dd>{qty(derived.remaining)}</dd></div>
                <div><dt>Derived: on-hand-derived shortage</dt><dd>{qty(derived.shortage)}</dd></div>
                <div>
                  <dt>Band standing of the entry</dt>
                  <dd>{draftBand ? BAND_LABEL[draftBand] : ""}{draftBand === "unbanded" ? ` — missing inputs: ${bandOf(draftLine).missing.join("; ")}` : ""}</dd>
                </div>
              </dl>
            ) : (
              <p>The derived value stands here once the quantity stands entered.</p>
            )}

            {draft.stage === "override" || draft.overrideReason ? (
              <div className="wa-chip-row">
                <span>4. Override reason:</span>
                <input
                  type="text"
                  aria-label="Override reason"
                  value={reasonDraft}
                  onChange={(e) => setReasonDraft(e.target.value)}
                />
                <button
                  type="button"
                  className="gc2-btn"
                  onClick={() => g.override(reasonDraft)}
                >
                  Name override reason
                </button>
                {draft.overrideReason ? <span>Standing reason: {draft.overrideReason}</span> : null}
              </div>
            ) : null}

            {draft.stage !== "review" ? (
              <div className="wa-chip-row">
                <button type="button" className="gc2-btn" onClick={() => g.review()}>
                  Enter review
                </button>
                <button type="button" className="gc2-btn" onClick={() => g.abandon()}>
                  Abandon entry
                </button>
              </div>
            ) : null}
          </>
        )}
      </section>

      {draft && draftLine && draft.stage === "review" && derived ? (
        <section className="gc2-card" aria-label="Review">
          <h2 className="wa-item-title">Review — all fields and derived values together</h2>
          <dl className="wa-kv">
            <div><dt>Line</dt><dd><span className="gc2-mono">{draftLine.itemId}</span> {draftLine.itemName}</dd></div>
            <div><dt>Kind</dt><dd>{draft.kind ? KIND_LABEL[draft.kind] : "not stated"}</dd></div>
            <div><dt>Quantity</dt><dd>{qty(draft.quantity)}</dd></div>
            <div><dt>Override reason</dt><dd>{draft.overrideReason ?? "none stands"}</dd></div>
            <div><dt>Projected on-hand</dt><dd>{qty(derived.projectedOnHand)}</dd></div>
            <div><dt>Remaining against the requirement</dt><dd>{qty(derived.remaining)}</dd></div>
            <div><dt>On-hand-derived shortage</dt><dd>{qty(derived.shortage)}</dd></div>
            <div><dt>Band standing</dt><dd>{draftBand ? BAND_LABEL[draftBand] : ""}</dd></div>
            <div><dt>Author</dt><dd>{g.author}</dd></div>
          </dl>
          <div className="wa-chip-row">
            <button type="button" className="gc2-btn" onClick={() => g.commit()}>
              Commit entry
            </button>
            <button type="button" className="gc2-btn" onClick={() => g.backTo("quantity")}>
              Return to the quantity field
            </button>
            <button type="button" className="gc2-btn" onClick={() => g.backTo("kind")}>
              Return to the kind field
            </button>
          </div>
        </section>
      ) : null}

      <section className="gc2-card" aria-label="Operational record">
        <h2 className="wa-item-title">Operational record</h2>
        {state.entries.length === 0 ? <p>No committed entry stands.</p> : null}
        {state.entries.map((e, i) => (
          <p key={i}>
            <span className="gc2-mono">{e.lineId}</span> · {KIND_LABEL[e.kind]} {e.quantity} · by{" "}
            {e.author} · standing {e.standing} · {BAND_LABEL[e.bandStanding]}
          </p>
        ))}
      </section>

      <section className="gc2-card" aria-label="Quality log">
        <h2 className="wa-item-title">Quality log</h2>
        {state.qualityLog.length === 0 ? <p>No override and no hard refusal stands in the log.</p> : null}
        {state.qualityLog.map((e) => (
          <p key={e.seq}>
            #{e.seq} {e.kind} · <span className="gc2-mono">{e.lineId}</span> · {KIND_LABEL[e.entryKind]}{" "}
            {e.quantity} · by {e.author} · {e.detail}
          </p>
        ))}
      </section>
    </div>
  );
}
