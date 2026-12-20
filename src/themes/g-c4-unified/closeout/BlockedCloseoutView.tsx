/** T23 Blocked Closeout (#/closeout): the close face, its
 * enumerated blockers, the incomplete close with its
 * follow-on, the reviewer send-back, and the parent
 * standing computed from its children, built at
 * lightweight weight in fixture form on both priced legs.
 *
 * The home act is a priced session's close face: its
 * preconditions evaluated and its blockers standing
 * enumerated, each named with its ground and the act that
 * would clear it; the close act stands available only
 * when no blocker stands. A blocker whose ground is a
 * standing contract (CB-SF2, CB-SF5) names the contract
 * on its face and offers no clearing act. The incomplete
 * close requires its reason and spawns its remainder as
 * a follow-on in the same act; it never renders as
 * closed. The reviewer accepts the closeout or sends it
 * back with the missing information named, reopening the
 * same closeout for the same recorder. The parent's
 * standing is computed from its children at every read;
 * no parent close act stands anywhere on the build.
 *
 * Every record write goes through the persistence
 * contract's sanctioned path (the closeout port persists
 * via saveThroughAdapter); no side store is written. */
import { useState } from "react";
import { useCloseout, type CloseoutPort } from "../../../core/ports";
import {
  CUSTODY_POPULATION_NOTE,
  FIXTURE_FORM,
  RECORDER,
  REVIEWER,
  REVIEWER_CLAUSE,
  evaluateBlockers,
  parentStanding,
  sessionStandingLabel,
  type Blocker,
  type CloseoutSession,
} from "../../../core/closeout/closeout";

const PERSONAS = [RECORDER, REVIEWER] as const;

function BlockerRow({
  blocker,
  session,
  actor,
  onBasis,
  onCount,
  onDuplicate,
}: {
  blocker: Blocker;
  session: CloseoutSession;
  actor: string;
  onBasis: () => void;
  onCount: (value: number) => void;
  onDuplicate: () => void;
}) {
  const [countDraft, setCountDraft] = useState("");
  const isRecorder = actor === session.recorder;
  return (
    <tr>
      <td>{blocker.name}</td>
      <td>{blocker.ground}</td>
      <td>
        {blocker.contract ? (
          <span>
            Ground: {blocker.contract}. No clearing act stands for this blocker on this
            layer.
          </span>
        ) : blocker.clearingAct ? (
          <span className="wa-chip-row">
            {blocker.clearingAct.kind === "record-count" ? (
              <input
                type="number"
                min={0}
                aria-label={`Count for ${blocker.itemId}`}
                value={countDraft}
                onChange={(e) => setCountDraft(e.target.value)}
              />
            ) : null}
            {isRecorder ? (
              <button
                type="button"
                className="gc2-btn"
                onClick={() => {
                  if (blocker.clearingAct?.kind === "record-basis") onBasis();
                  else if (blocker.clearingAct?.kind === "resolve-duplicate") onDuplicate();
                  else if (blocker.clearingAct?.kind === "record-count") {
                    const value = Number(countDraft.trim());
                    if (countDraft.trim() !== "" && Number.isInteger(value)) onCount(value);
                  }
                }}
              >
                {blocker.clearingAct.label}
              </button>
            ) : (
              <span>
                {blocker.clearingAct.label} (stands for the recorder, {session.recorder})
              </span>
            )}
          </span>
        ) : null}
      </td>
    </tr>
  );
}

function SessionCloseFace({
  closeout,
  sessionId,
}: {
  closeout: CloseoutPort;
  sessionId: string;
}) {
  const session = closeout.state.sessions.find((s) => s.id === sessionId)!;
  const blockers = evaluateBlockers(session);
  const [reason, setReason] = useState("");
  const [missing, setMissing] = useState("");
  const isRecorder = closeout.actor === session.recorder;
  const isReviewer = closeout.actor === REVIEWER;

  return (
    <section className="gc2-card" aria-label={`Close face ${session.id}`}>
      <h2 className="wa-item-title">
        Close face · {session.id}
      </h2>
      <dl className="wa-kv">
        <div><dt>Session</dt><dd>{session.label}</dd></div>
        <div><dt>Recorder</dt><dd>{session.recorder}</dd></div>
        <div><dt>Standing</dt><dd>{sessionStandingLabel(session)}</dd></div>
        {session.spawnedFrom ? (
          <div>
            <dt>Spawned from</dt>
            <dd>
              {session.spawnedFrom}, by the incomplete close of that session. Reason
              attached: {session.spawnReason}
            </dd>
          </div>
        ) : null}
        {session.incompleteReason ? (
          <div><dt>Incomplete close reason</dt><dd>{session.incompleteReason}</dd></div>
        ) : null}
        {session.followOnId ? (
          <div>
            <dt>Follow-on</dt>
            <dd>{session.followOnId} stands as a new owned session below.</dd>
          </div>
        ) : null}
        {session.sendBack ? (
          <div>
            <dt>Sent back by {session.sendBack.by}</dt>
            <dd>Missing information named: {session.sendBack.missingInfo}</dd>
          </div>
        ) : null}
      </dl>

      <table className="wa-table">
        <thead>
          <tr>
            <th>Line</th>
            <th>Count standing</th>
            <th>Basis</th>
            <th>Duplicate identity</th>
          </tr>
        </thead>
        <tbody>
          {session.lines.map((l) => (
            <tr key={l.itemId}>
              <td>
                <span className="gc2-mono">{l.itemId}</span> {l.itemName}
              </td>
              <td>
                {l.countedQty === null
                  ? "no count stands"
                  : `${l.countedQty} counted against the register's stated ${l.expectedQty ?? "not stated"}`}
              </td>
              <td>{l.basisStated ? "stated" : "not stated"}</td>
              <td>{l.duplicateUnresolved ? "unresolved" : "none standing"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {session.workStanding === "open" ? (
        <>
          <h3>Blockers standing</h3>
          {blockers.length === 0 ? (
            <p>No blocker stands. The close act stands available.</p>
          ) : (
            <table className="wa-table">
              <thead>
                <tr>
                  <th>Blocker</th>
                  <th>Ground</th>
                  <th>Clearing act</th>
                </tr>
              </thead>
              <tbody>
                {blockers.map((b) => (
                  <BlockerRow
                    key={b.id}
                    blocker={b}
                    session={session}
                    actor={closeout.actor}
                    onBasis={() => closeout.recordBasis(session.id, b.itemId)}
                    onCount={(value) => closeout.recordCount(session.id, b.itemId, value)}
                    onDuplicate={() => closeout.resolveDuplicate(session.id, b.itemId)}
                  />
                ))}
              </tbody>
            </table>
          )}
          <div className="wa-chip-row">
            {isRecorder ? (
              <button
                type="button"
                className="gc2-btn"
                disabled={blockers.length > 0}
                onClick={() => closeout.closeComplete(session.id)}
              >
                Close session
              </button>
            ) : (
              <span>The close act stands for the session's recorder, {session.recorder}.</span>
            )}
          </div>
          <div className="wa-chip-row">
            <input
              type="text"
              aria-label={`Incomplete close reason for ${session.id}`}
              placeholder="Reason (mandatory)"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
            {isRecorder ? (
              <button
                type="button"
                className="gc2-btn"
                disabled={reason.trim() === "" || blockers.length === 0}
                onClick={() => closeout.closeIncomplete(session.id, reason)}
              >
                Close incomplete and spawn the follow-on
              </button>
            ) : null}
          </div>
        </>
      ) : null}

      {session.reviewStanding === "awaiting" ? (
        <div aria-label={`Review standing ${session.id}`}>
          <h3>Review standing</h3>
          <p>
            The closeout stands awaiting the reviewer, {REVIEWER}. Acceptance certifies the
            record's completeness; a send-back names the missing information and reopens
            this same closeout for {session.recorder}.
          </p>
          <div className="wa-chip-row">
            <input
              type="text"
              aria-label={`Missing information for ${session.id}`}
              placeholder="Missing information (named on a send-back)"
              value={missing}
              onChange={(e) => setMissing(e.target.value)}
            />
            {isReviewer ? (
              <>
                <button type="button" className="gc2-btn" onClick={() => closeout.reviewAccept(session.id)}>
                  Accept closeout
                </button>
                <button
                  type="button"
                  className="gc2-btn"
                  disabled={missing.trim() === ""}
                  onClick={() => closeout.reviewSendBack(session.id, missing)}
                >
                  Send back
                </button>
              </>
            ) : (
              <span>The review acts stand for the reviewer, {REVIEWER}.</span>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export function BlockedCloseoutView() {
  const closeout = useCloseout();
  const { state } = closeout;
  const parent = state.fixture.parent;

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <div>
          <h1 className="wa-title">Blocked Closeout</h1>
          <div className="wa-sub">
            The close face: preconditions evaluated, blockers standing enumerated,
            incompletion converting to owned work, review as a loop, the parent's
            standing computed from its children.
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
              className={`gc2-btn ${closeout.population === pop ? "wa-btn-active" : ""}`}
              onClick={() => closeout.setPopulation(pop)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <section className="gc2-card" aria-label="Parent record">
        <h2 className="wa-item-title">Parent {parent.id}</h2>
        <dl className="wa-kv">
          <div><dt>Parent</dt><dd>{parent.label}</dd></div>
          <div><dt>Namespace</dt><dd className="gc2-mono">{parent.mosId}</dd></div>
          <div>
            <dt>Parent standing</dt>
            <dd>
              {parentStanding(state)} (computed from its children at every read; no
              parent close act stands on this build)
            </dd>
          </div>
          <div>
            <dt>Children</dt>
            <dd>
              {state.sessions
                .map((s) => `${s.id}: ${sessionStandingLabel(s)}`)
                .join("; ")}
            </dd>
          </div>
        </dl>
        <div className="wa-chip-row" role="group" aria-label="Acting as">
          {PERSONAS.map((p) => (
            <button
              key={p}
              type="button"
              className={`gc2-btn ${closeout.actor === p ? "wa-btn-active" : ""}`}
              onClick={() => closeout.setActor(p)}
            >
              {p}
            </button>
          ))}
        </div>
        {closeout.notice ? <p className="wa-toast gc2-mono">{closeout.notice}</p> : null}
        <p>{FIXTURE_FORM}</p>
        <p>{CUSTODY_POPULATION_NOTE}</p>
        <p>{REVIEWER_CLAUSE}</p>
      </section>

      {state.sessions.map((s) => (
        <SessionCloseFace key={s.id} closeout={closeout} sessionId={s.id} />
      ))}
    </div>
  );
}
