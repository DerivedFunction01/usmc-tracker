/** T19 Loadout Solver (#/loadout): the priced goal as the
 * surface, re-landed form on GC4's layer (round 14, L14.1).
 *
 * The home act is the goal stated as constraints — must-include
 * lines, acceptable substitutes, locked holders — beside the
 * ranked candidate sets those constraints currently produce.
 * Candidates are whole sets only, each with its totals, its
 * gaps, and its whole-set trades on its face; the unverifiable
 * list (every item excluded for an unstated count, with its
 * ground) stands beside the candidates. Locking a line or
 * excluding a source regenerates the candidate space in the
 * same act. Where no complete kit exists under the standing
 * constraints, the least-broken set stands with its exact gaps
 * named. Applying a set records Maintenance Control's dated,
 * authored decision in the surface's record form and moves no
 * stock.
 *
 * Bounds on the face, in the backlog's terms: CB-SF2 (the
 * decision is this surface's record; no served decision act
 * stands or is implied), stated below in full.
 *
 * Every record write goes through the persistence contract's
 * sanctioned path (the solver port persists via
 * saveThroughAdapter); no side store is written. */
import { useState } from "react";
import { useSolver } from "../../../core/ports";
import {
  MAINTENANCE_CONTROL,
  NO_MOVEMENT_BOUND,
  SF2_BOUND,
  SUPERVISOR,
  unverifiableList,
  type CandidateSet,
} from "../../../core/solver/solver";

function tradeText(c: CandidateSet): string {
  if (c.trades.length === 0) return "No other kit is drawn on";
  return c.trades
    .map(
      (t) =>
        `${t.kitTitle} drops to missing-${t.missingAfter} on ${t.itemName} (draws ${t.drawn}; stood missing-${t.missingBefore})`,
    )
    .join(" · ");
}

export function LoadoutSolverView() {
  const solver = useSolver();
  const { state, candidates } = solver;
  const goal = state.fixture.goal;
  const unverifiable = unverifiableList(goal);
  const [openId, setOpenId] = useState<string | null>(null);
  const opened = openId ? candidates.find((c) => c.id === openId) ?? null : null;
  const holders = [...new Set(goal.lines.flatMap((l) => l.sources.map((s) => s.holder)))];

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <div>
          <h1 className="wa-title">Loadout Solver</h1>
          <div className="wa-sub">
            The goal stated as constraints; the solver proposes whole kits drawn from served
            on-hand standings, and the Supervisor judges between complete sets.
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
              className={`gc2-btn ${solver.population === pop ? "wa-btn-active" : ""}`}
              onClick={() => {
                solver.setPopulation(pop);
                setOpenId(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {solver.notice ? <p className="wa-toast gc2-mono">{solver.notice}</p> : null}

      <section className="gc2-card" aria-label="Priced goal">
        <h2 className="wa-item-title">
          {goal.title} · <span className="gc2-mono">{goal.id}</span>
        </h2>
        <div style={{ fontSize: "0.85rem", lineHeight: 1.35 }}>
          <div>
            <strong>Procedure:</strong> {goal.procedureRef ?? "not stated"} ·{" "}
            <strong>Acting persona:</strong> {SUPERVISOR} states and steers; {MAINTENANCE_CONTROL}{" "}
            decides
          </div>
          <div>
            <strong>Composition:</strong> {goal.composition}
          </div>
          <div>{SF2_BOUND}</div>
          <div>{NO_MOVEMENT_BOUND}</div>
        </div>
      </section>

      <div style={{ display: "flex", gap: 12, alignItems: "flex-start", flexWrap: "wrap" }}>
        <section className="gc2-card" aria-label="Constraints" style={{ flex: "1 1 340px" }}>
          <h2 className="wa-item-title">Constraints as they stand</h2>
          {goal.lines.map((line) => {
            const lockedId = state.constraints.locked[line.lineId];
            return (
              <div key={line.lineId} style={{ marginBottom: 10 }}>
                <div>
                  <span className="gc2-mono">{line.lineId}</span> {line.itemName} · part{" "}
                  <span className="gc2-mono">{line.partNumber ?? "not stated"}</span> · must include{" "}
                  {line.required}
                  {lockedId ? (
                    <>
                      {" "}· locked holder <span className="gc2-mono">{lockedId}</span>{" "}
                      <button type="button" className="gc2-btn" onClick={() => solver.unlock(line.lineId)}>
                        Unlock
                      </button>
                    </>
                  ) : null}
                </div>
                {line.sources.map((s) => {
                  const excluded =
                    state.constraints.excludedSources.includes(s.sourceId) ||
                    state.constraints.excludedHolders.includes(s.holder);
                  return (
                    <div key={s.sourceId} className="wa-chip-row">
                      <span>
                        <span className="gc2-mono">{s.sourceId}</span> {s.holder} · on hand{" "}
                        {s.onHand === null ? "not stated" : s.onHand}
                        {excluded ? " · excluded" : ""}
                      </span>
                      {s.onHand !== null ? (
                        <>
                          <button
                            type="button"
                            className="gc2-btn"
                            onClick={() => solver.lock(line.lineId, s.sourceId)}
                          >
                            Lock holder
                          </button>
                          <button
                            type="button"
                            className="gc2-btn"
                            onClick={() => solver.excludeSource(s.sourceId, !state.constraints.excludedSources.includes(s.sourceId))}
                          >
                            {state.constraints.excludedSources.includes(s.sourceId) ? "Readmit source" : "Exclude source"}
                          </button>
                        </>
                      ) : (
                        <span>unverifiable</span>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
          <div>
            <strong>Holders:</strong>{" "}
            {holders.map((h) => {
              const excluded = state.constraints.excludedHolders.includes(h);
              return (
                <span key={h} className="wa-chip-row">
                  <span>
                    {h}
                    {excluded ? " · excluded" : ""}
                  </span>
                  <button
                    type="button"
                    className="gc2-btn"
                    onClick={() => solver.excludeHolder(h, !excluded)}
                  >
                    {excluded ? "Readmit holder" : "Exclude holder"}
                  </button>
                </span>
              );
            })}
          </div>
        </section>

        <section className="gc2-card" aria-label="Candidate sets" style={{ flex: "2 1 420px" }}>
          <h2 className="wa-item-title">Ranked candidate sets</h2>
          {candidates.length === 0 ? <p>No candidate set stands under the standing constraints.</p> : null}
          {candidates.map((c) => (
            <div key={c.id} style={{ marginBottom: 10 }}>
              <div className="wa-chip-row">
                <span>
                  <span className="gc2-mono">{c.id}</span>{" "}
                  {c.complete ? "Complete kit" : "Least-broken set"} · lines {c.totals.linesComplete}/
                  {c.totals.linesTotal} · units {c.totals.unitsDrawn}/{c.totals.unitsRequired} · holders{" "}
                  {c.totals.distinctHolders}
                  {c.gaps.length > 0
                    ? ` · gaps: ${c.gaps.map((g) => `${g.itemName} missing ${g.missing}`).join("; ")}`
                    : " · no gaps"}
                </span>
                <button type="button" className="gc2-btn" onClick={() => setOpenId(opened?.id === c.id ? null : c.id)}>
                  {opened?.id === c.id ? "Close set" : "Open set"}
                </button>
                <button type="button" className="gc2-btn" onClick={() => solver.apply(c.id)}>
                  Apply set (record {MAINTENANCE_CONTROL}&rsquo;s decision)
                </button>
              </div>
              <div style={{ fontSize: "0.85rem" }}>{tradeText(c)}</div>
              {opened?.id === c.id ? (
                <table className="wa-table">
                  <thead>
                    <tr>
                      <th>Line</th>
                      <th>Draws</th>
                      <th>Drawn</th>
                      <th>Missing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.lines.map((l) => (
                      <tr key={l.lineId}>
                        <td>
                          <span className="gc2-mono">{l.lineId}</span>{" "}
                          {goal.lines.find((g) => g.lineId === l.lineId)?.itemName}
                        </td>
                        <td>
                          {l.draws.length === 0
                            ? "no draw stands"
                            : l.draws.map((d) => `${d.sourceId} (${d.holder}) × ${d.qty}`).join("; ")}
                        </td>
                        <td>{l.drawn}</td>
                        <td>{l.missing}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : null}
            </div>
          ))}

          <h2 className="wa-item-title">Unverifiable</h2>
          {unverifiable.length === 0 ? <p>No source stands excluded for an unstated count.</p> : null}
          {unverifiable.map((u) => (
            <div key={u.sourceId}>
              <span className="gc2-mono">{u.sourceId}</span> {u.itemName} · {u.holder} · line {u.lineId} ·{" "}
              {u.ground}
            </div>
          ))}
        </section>
      </div>

      <section className="gc2-card" aria-label="Decision record">
        <h2 className="wa-item-title">Decision record (cannibalisation form)</h2>
        {state.decisions.length === 0 ? (
          <p>No decision stands recorded on this population.</p>
        ) : null}
        {state.decisions.map((d) => (
          <div key={d.id} style={{ marginBottom: 8 }}>
            <div>
              <span className="gc2-mono">{d.id}</span> · {d.date} · {d.author} · set{" "}
              <span className="gc2-mono">{d.candidateId}</span> on goal{" "}
              <span className="gc2-mono">{d.goalId}</span> ·{" "}
              {d.complete ? "complete kit" : `least-broken: ${d.gaps.map((g) => `${g.itemName} missing ${g.missing}`).join("; ")}`}
            </div>
            <div style={{ fontSize: "0.85rem" }}>
              {d.lines
                .map((l) => `${l.itemName}: ${l.draws.map((dr) => `${dr.sourceId} × ${dr.qty}`).join("; ") || "no draw"}`)
                .join(" · ")}
            </div>
            <div style={{ fontSize: "0.85rem" }}>
              {d.trades.length === 0
                ? "No other kit is drawn on"
                : d.trades
                    .map((t) => `${t.kitTitle} drops to missing-${t.missingAfter} on ${t.itemName}`)
                    .join(" · ")}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
