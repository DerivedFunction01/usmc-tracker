/** T25 Transcription Intake (#/intake): the period-first
 * propose-and-confirm intake, re-landed on GC4's layer.
 *
 * The home act stands the intake whole: the period record
 * opened first, its artifacts whole, and the confirmation
 * queue in risk order. Proposals stand as proposals; nothing
 * is confirmed at load. Weighted interactions: confirmation
 * in risk order (a blank among them confirmed as blank),
 * the verbatim rejection and the disagreement disposition,
 * and the close on the period's reconciliation.
 *
 * Every landed record writes through the persistence
 * contract's sanctioned path (the intake port persists via
 * saveThroughAdapter); no side store is written. Served acts
 * on this surface are count-session confirmations, verbatim
 * rejections, and dispositions of readings; a decision act
 * (order, transfer, accept) stands not served under CB-SF2,
 * and no session scope is designed here (CB-SF5 untouched:
 * the session's scope stands as served on the period). */
import { useMemo, useState } from "react";
import { useIntake } from "../../../core/ports";
import {
  riskOrder,
  type IntakeProposal,
  type ProposalStanding,
} from "../../../core/intake/intake";

const STANDING_LABEL: Record<ProposalStanding, string> = {
  proposed: "Proposed",
  confirmed: "Confirmed",
  rejected: "Rejected",
  disagreed: "Disagreement stands",
  dispositioned: "Dispositioned",
  conflicted: "Conflict: twin record",
};

function proposalValue(p: IntakeProposal): string {
  if (p.kind === "blank") return "blank";
  if (p.kind === "illegible") return "illegible";
  if (p.kind === "disagreement") return `${p.value} / ${p.secondValue}`;
  if (p.kind === "merge") return `merge under ${p.proposedIdentifier ?? ""}`;
  return String(p.value);
}

export function TranscriptionIntakeView() {
  const intake = useIntake();
  const { state } = intake;
  const [openId, setOpenId] = useState<string | null>(null);

  const queue = useMemo(() => riskOrder(state.proposals), [state.proposals]);
  const opened = openId ? state.proposals.find((p) => p.id === openId) ?? null : null;
  const sheet = state.artifacts.find((a) => a.kind === "photographed count sheet");
  const notes = state.artifacts.find((a) => a.kind === "pasted notes text");
  const sheetRows = state.proposals.filter(
    (p) => p.artifactId === sheet?.id && p.sheetRow !== null,
  );
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const s of Object.values(state.standings)) c[s] = (c[s] ?? 0) + 1;
    return c;
  }, [state.standings]);

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <div>
          <h1 className="wa-title">Transcription Intake</h1>
          <div className="wa-sub">
            Period-first propose-and-confirm over a fixture reading. Served acts: count
            confirmations, verbatim rejections, dispositions of readings. A decision act
            (order, transfer, accept) stands not served under CB-SF2.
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
              className={`gc2-btn ${intake.population === pop ? "wa-btn-active" : ""}`}
              onClick={() => {
                intake.setPopulation(pop);
                setOpenId(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <section className="gc2-card" aria-label="Period record">
        <h2 className="wa-item-title">Period {state.period.id}</h2>
        <dl className="wa-kv">
          <div><dt>Status</dt><dd>{state.periodStatus}</dd></div>
          <div><dt>Opened by</dt><dd>{state.period.openedBy}, {state.period.openedOn}</dd></div>
          <div><dt>Class</dt><dd>{state.period.periodClass}</dd></div>
          <div><dt>Session</dt><dd className="gc2-mono">{state.period.sessionId}</dd></div>
          <div><dt>Session scope (as served)</dt><dd className="gc2-mono">{state.period.sessionScope}</dd></div>
          <div><dt>Counter (originator)</dt><dd>{state.period.counter}</dd></div>
          <div><dt>Leg</dt><dd>{state.period.leg}</dd></div>
          <div><dt>Reserved block</dt><dd>{state.period.reservedBlock}</dd></div>
          <div><dt>Namespace</dt><dd className="gc2-mono">{state.period.mosId}</dd></div>
        </dl>
        <p>
          Segregation stands on this period: the confirmer is never the counter, and the{" "}
          {state.period.leg} leg is confirmed by its own side. Back-fit entries stand in
          this period, segregated from live entry.
        </p>
        <div className="wa-chip-row">
          <label>
            Confirmer{" "}
            <input
              type="text"
              value={intake.confirmer}
              onChange={(e) => intake.setConfirmer(e.target.value)}
            />
          </label>
          <label>
            Confirming side{" "}
            <select
              value={intake.confirmerSide}
              onChange={(e) => intake.setConfirmerSide(e.target.value as "maintenance" | "material")}
            >
              <option value="maintenance">maintenance</option>
              <option value="material">material</option>
            </select>
          </label>
        </div>
        {intake.notice ? <p className="wa-toast gc2-mono">{intake.notice}</p> : null}
      </section>

      {sheet ? (
        <section className="gc2-card" aria-label="Source artifact">
          <h2 className="wa-item-title">
            Artifact {sheet.id} · {sheet.kind}
          </h2>
          <p>
            Form serial <span className="gc2-mono">{sheet.formSerial}</span> (period
            reserved block) · {sheet.formLayout} · Reading instrument:{" "}
            {sheet.readingInstrument}
          </p>
          <table className="wa-table">
            <thead>
              <tr>
                <th>Row</th>
                <th>Item</th>
                <th>Identifier as written</th>
                <th>Register part</th>
                <th>Reading</th>
              </tr>
            </thead>
            <tbody>
              {sheetRows.map((p) => (
                <tr
                  key={p.id}
                  style={opened?.id === p.id ? { background: "var(--bi-surface-alt)" } : undefined}
                >
                  <td>{p.sheetRow}</td>
                  <td>
                    <span className="gc2-mono">{p.itemId}</span> {p.itemName}
                  </td>
                  <td className="gc2-mono">{p.identifierAsWritten ?? p.registerPartNumber ?? "not stated"}</td>
                  <td className="gc2-mono">{p.registerPartNumber ?? "not stated"}</td>
                  <td>{proposalValue(p)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {notes ? (
            <p>
              Notes artifact <span className="gc2-mono">{notes.id}</span> ({notes.kind}):
              mentions {notes.mentions.join(", ")} only. Unmentioned rows carry no notes
              proposal and stand untouched.
            </p>
          ) : null}
        </section>
      ) : null}

      <section className="gc2-card" aria-label="Confirmation queue">
        <h2 className="wa-item-title">Confirmation queue, risk order</h2>
        <div className="wa-status-strip">
          {Object.entries(counts).map(([s, n]) => (
            <span key={s} className="gc2-chip gc2-mono">
              {STANDING_LABEL[s as ProposalStanding]}: {n}
            </span>
          ))}
        </div>
        <table className="wa-table">
          <thead>
            <tr>
              <th>Proposal</th>
              <th>Item</th>
              <th>Reading</th>
              <th>Confidence</th>
              <th>Consequence</th>
              <th>Standing</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {queue.map((p) => (
              <tr key={p.id}>
                <td className="gc2-mono">{p.id}</td>
                <td>
                  <span className="gc2-mono">{p.itemId}</span> {p.itemName}
                </td>
                <td>{proposalValue(p)}</td>
                <td>{p.confidence.toFixed(2)}</td>
                <td>{p.consequence}</td>
                <td>{STANDING_LABEL[state.standings[p.id]]}</td>
                <td>
                  <button type="button" className="gc2-btn" onClick={() => setOpenId(p.id)}>
                    Open
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {opened ? (
          <div aria-label="Opened proposal">
            <h3>
              Proposal {opened.id} · {opened.region}
            </h3>
            <dl className="wa-kv">
              <div><dt>Item</dt><dd><span className="gc2-mono">{opened.itemId}</span> {opened.itemName}</dd></div>
              <div><dt>Register part</dt><dd className="gc2-mono">{opened.registerPartNumber ?? "not stated"}</dd></div>
              <div><dt>NSN</dt><dd className="gc2-mono">{opened.nsn ?? "not stated"}</dd></div>
              <div><dt>Reading</dt><dd>{proposalValue(opened)}</dd></div>
              <div><dt>Confidence</dt><dd>{opened.confidence.toFixed(2)}</dd></div>
              <div><dt>Standing</dt><dd>{STANDING_LABEL[state.standings[opened.id]]}</dd></div>
            </dl>
            {state.standings[opened.id] === "rejected" && state.rejections[opened.id] ? (
              <p>{state.rejections[opened.id]}</p>
            ) : null}
            <div className="wa-chip-row">
              {state.standings[opened.id] === "proposed" && opened.kind !== "merge" ? (
                <button type="button" className="gc2-btn" onClick={() => intake.confirm(opened.id)}>
                  Confirm as read
                </button>
              ) : null}
              {state.standings[opened.id] === "proposed" && opened.kind === "merge" ? (
                <button type="button" className="gc2-btn" onClick={() => intake.reject(opened.id)}>
                  Reject verbatim
                </button>
              ) : null}
              {state.standings[opened.id] === "disagreed" ? (
                <>
                  <button type="button" className="gc2-btn" onClick={() => intake.disposition(opened.id, "first")}>
                    Disposition: land first reading ({opened.value})
                  </button>
                  <button type="button" className="gc2-btn" onClick={() => intake.disposition(opened.id, "second")}>
                    Disposition: land second reading ({opened.secondValue})
                  </button>
                </>
              ) : null}
              <button type="button" className="gc2-btn" onClick={() => setOpenId(null)}>
                Back to queue
              </button>
            </div>
          </div>
        ) : null}
      </section>

      <section className="gc2-card" aria-label="Intake close">
        <h2 className="wa-item-title">Close</h2>
        {state.periodStatus === "open" ? (
          <button type="button" className="gc2-btn" onClick={() => intake.close()}>
            Close period on its reconciliation
          </button>
        ) : null}
        {state.reconciliation ? (
          <p>
            Reconciliation attested by {state.reconciliation.attestedBy}:{" "}
            {state.reconciliation.landed} landed · {state.reconciliation.confirmed}{" "}
            confirmed · {state.reconciliation.dispositioned} dispositioned ·{" "}
            {state.reconciliation.rejected} rejected · {state.reconciliation.conflicted}{" "}
            conflicted · unworked {state.reconciliation.unworked.length} (
            {state.reconciliation.unworked.join(", ") || "none"}), landed nowhere.
          </p>
        ) : null}
        <table className="wa-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Standing</th>
              <th>Count</th>
              <th>Counter</th>
              <th>Artifact</th>
              <th>Reading instrument</th>
              <th>Confirmer</th>
            </tr>
          </thead>
          <tbody>
            {state.landed.map((e) => (
              <tr key={e.proposalId}>
                <td className="gc2-mono">{e.itemId}</td>
                <td>{e.standing}</td>
                <td>{e.value === null ? "no count" : e.value}</td>
                <td>{e.provenance.counter}</td>
                <td className="gc2-mono">{e.provenance.artifactId}</td>
                <td>{e.provenance.readingInstrument}</td>
                <td>{e.provenance.confirmer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
