/** T10 Task Card (#/events): the maintenance event as the
 * surface, re-landed on GC4's layer in the round 11 lane
 * L11.1 form.
 *
 * The home act is the event set: each event named by its end
 * item and procedure, with its blocked count standing on its
 * face. Choosing an event opens the event whole: its bill of
 * requirements in procedure order, each requirement carrying
 * its item's standing and its three quantities (required,
 * staged, consumed) as served. Staging works requirement by
 * requirement in procedure order through the served
 * count-session acts; the reconciliation close form posts
 * consumed and found per requirement against required, a
 * divergent requirement standing as two readings. The
 * Requirement Link stands in both directions: from a named
 * shipped-zero item to the events it blocks, and from an
 * event to any requirement's item in one act.
 *
 * Bounds on the face, in the backlog's terms: CB-SF2 (no
 * decision act stands offered; a blocked requirement's
 * disposition stands as read and evidenced only) and CB-SF5
 * (an unscoped requirement states its standing and offers
 * no session act), with D1's bound restated on the priced
 * instance rather than resolved silently.
 *
 * Every record write goes through the persistence contract's
 * sanctioned path (the events port persists via
 * saveThroughAdapter); no side store is written. */
import { useState } from "react";
import { useEvents } from "../../../core/ports";
import {
  CLOSE_LABEL,
  D1_BOUND,
  MAINTAINER,
  SF2_BOUND,
  SF5_BOUND,
  STANDING_LABEL,
  closeCounts,
  closeForm,
  eventStanding,
  itemStanding,
  nextUnstaged,
  reconciliationSessionOf,
  requirementStanding,
  stagedOf,
  stagingSessionOf,
  type EventRecord,
  type RequirementStanding,
} from "../../../core/events/events";

function qty(value: number | null): string {
  return value === null ? "not stated" : String(value);
}

function standingCountsText(event: EventRecord, state: Parameters<typeof eventStanding>[0]): string {
  const counts = eventStanding(state, event);
  const order: RequirementStanding[] = [
    "blocked",
    "staged-whole",
    "staged-in-part",
    "not-staged",
    "quantities-not-stated",
  ];
  return order
    .filter((k) => counts[k] > 0)
    .map((k) => `${STANDING_LABEL[k]} ${counts[k]}`)
    .join(" · ");
}

export function EventsView() {
  const events = useEvents();
  const { state } = events;
  const fixture = state.fixture;
  const [openEventId, setOpenEventId] = useState<string | null>(null);
  const [openItemId, setOpenItemId] = useState<string | null>(null);
  const [markedItemId, setMarkedItemId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const openEvent = openEventId ? fixture.events.find((e) => e.id === openEventId) ?? null : null;
  const openedItem = openItemId ? itemStanding(fixture, openItemId) : null;
  const stagingSession = openEvent ? stagingSessionOf(fixture, openEvent.id) : null;
  const reconSession = openEvent ? reconciliationSessionOf(fixture, openEvent.id) : null;
  const next = openEvent ? nextUnstaged(state, openEvent) : null;

  const openEventAct = (eventId: string) => {
    setOpenEventId(eventId);
    setOpenItemId(null);
    setMarkedItemId(null);
  };

  const openItemAct = (itemId: string) => {
    setOpenItemId(itemId);
    setMarkedItemId(itemId);
  };

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <div>
          <h1 className="wa-title">Events</h1>
          <div className="wa-sub">
            The maintenance event worked as a card: its bill in procedure order, staged
            against the card, reconciled at the close.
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
              className={`gc2-btn ${events.population === pop ? "wa-btn-active" : ""}`}
              onClick={() => {
                events.setPopulation(pop);
                setOpenEventId(null);
                setOpenItemId(null);
                setMarkedItemId(null);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {events.notice ? <p className="wa-toast gc2-mono">{events.notice}</p> : null}

      {!openEvent ? (
        <>
          <section className="gc2-card" aria-label="Event set">
            <h2 className="wa-item-title">Event set</h2>
            {fixture.absence ? <p>{fixture.absence}</p> : null}
            {fixture.events.map((event) => {
              return (
                <div key={event.id} className="wa-chip-row">
                  <span>
                    <span className="gc2-mono">{event.id}</span> {event.endItem} ·{" "}
                    {event.procedureRef ?? "procedure reference not stated"} ·{" "}
                    {standingCountsText(event, state)}
                  </span>
                  <button type="button" className="gc2-btn" onClick={() => openEventAct(event.id)}>
                    Open event
                  </button>
                </div>
              );
            })}
          </section>

          <section className="gc2-card" aria-label="Requirement Link">
            <h2 className="wa-item-title">Requirement Link</h2>
            {fixture.linkAbsence ? <p>{fixture.linkAbsence}</p> : null}
            {fixture.linkItems.map((s) => (
              <div key={s.id} className="wa-chip-row">
                <span>
                  <span className="gc2-mono">{s.itemId}</span> {s.nameAsWritten} · {s.id} ·{" "}
                  {s.qtyOnHandOrShipped}
                </span>
                <button type="button" className="gc2-btn" onClick={() => openItemAct(s.itemId)}>
                  Open item standing
                </button>
              </div>
            ))}
          </section>
        </>
      ) : null}

      {openedItem ? (
        <section className="gc2-card" aria-label="Item standing">
          <h2 className="wa-item-title">
            Item <span className="gc2-mono">{openedItem.itemId}</span> {openedItem.itemName}
          </h2>
          <dl className="wa-kv">
            <div><dt>Part number</dt><dd className="gc2-mono">{openedItem.registerPartNumber ?? "not stated"}</dd></div>
            <div><dt>Basis class</dt><dd>{openedItem.provenance.basisClass} (items.basis_class)</dd></div>
            <div><dt>Verification status</dt><dd>{openedItem.provenance.verificationStatus} (items.verification_status)</dd></div>
            <div><dt>Settled by</dt><dd>{openedItem.provenance.settledBy}</dd></div>
            <div><dt>Source</dt><dd>{openedItem.provenance.sourceRef}</dd></div>
            <div><dt>Place</dt><dd>{openedItem.location ?? "no location stands in the register"}</dd></div>
            <div>
              <dt>Session scope</dt>
              <dd>{openedItem.scoped ? "named by a kit scope on its event" : SF5_BOUND}</dd>
            </div>
          </dl>
          {openedItem.shortfall ? (
            <dl className="wa-kv">
              <div><dt>Shortfall</dt><dd className="gc2-mono">{openedItem.shortfall.id}</dd></div>
              <div><dt>Quantity on hand or shipped</dt><dd>{openedItem.shortfall.qtyOnHandOrShipped}</dd></div>
              <div><dt>Standing</dt><dd>{openedItem.shortfall.localStatus}</dd></div>
              <div><dt>Shortfall basis</dt><dd>{openedItem.shortfall.basisClass}</dd></div>
              <div><dt>Shortfall source</dt><dd>{openedItem.shortfall.sourceRef}</dd></div>
              <div><dt>Shortfall settled by</dt><dd>{openedItem.shortfall.settledBy}</dd></div>
              <div><dt>Register statement</dt><dd>{openedItem.shortfall.notes}</dd></div>
            </dl>
          ) : null}
          <div className="wa-chip-row">
            {openedItem.events.map((e) => (
              <button key={e.id} type="button" className="gc2-btn" onClick={() => openEventAct(e.id)}>
                Back to event {e.id} ({e.endItem})
              </button>
            ))}
            <button type="button" className="gc2-btn" onClick={() => setOpenItemId(null)}>
              Close item standing
            </button>
          </div>
        </section>
      ) : null}

      {openEvent ? (
        <>
          <section className="gc2-card" aria-label="Event" style={{ padding: "10px 14px" }}>
            <h2 className="wa-item-title" style={{ margin: "0 0 4px" }}>
              {openEvent.endItem} · <span className="gc2-mono">{openEvent.id}</span>
            </h2>
            <div style={{ fontSize: "0.8rem", lineHeight: 1.3, margin: "0 0 6px" }}>
              <div>
                <strong>Procedure reference:</strong> {openEvent.procedureRef ?? "not stated"} ·{" "}
                <strong>Standing:</strong> {standingCountsText(openEvent, state)} ·{" "}
                <strong>Acting persona:</strong> {MAINTAINER}
                {stagingSession ? (
                  <>
                    {" "}· <strong>Staging session:</strong>{" "}
                    <span className="gc2-mono">{stagingSession.id}</span> ({stagingSession.standing},
                    scope <span className="gc2-mono">{stagingSession.scopeRef}</span>)
                  </>
                ) : null}
              </div>
              <div>
                <strong>Order basis:</strong> {openEvent.orderBasis}
              </div>
              <div>
                <strong>Composition:</strong> {openEvent.composition}
              </div>
              <div>{SF2_BOUND}</div>
              {openEvent.id === "EVT-FIX-EAF-1" ? <div>{D1_BOUND}</div> : null}
            </div>
            <div className="wa-chip-row">
              <button
                type="button"
                className="gc2-btn"
                onClick={() => {
                  if (next) setMarkedItemId(next.itemId);
                }}
              >
                Next unstaged requirement
              </button>
              <span>
                {next
                  ? `Next unstaged: ${next.itemId} ${next.itemName}`
                  : "No unstaged requirement stands on this event"}
              </span>
              <button
                type="button"
                className="gc2-btn"
                onClick={() => {
                  setOpenEventId(null);
                  setOpenItemId(null);
                }}
              >
                Back to event set
              </button>
            </div>
            <table className="wa-table">
              <thead>
                <tr>
                  <th>Line</th>
                  <th>Item</th>
                  <th>Required</th>
                  <th>Staged</th>
                  <th>Consumed</th>
                  <th>Standing</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {openEvent.requirements.map((req, i) => {
                  const standing = requirementStanding(state, openEvent, req);
                  const staged = stagedOf(state, openEvent, req);
                  return (
                    <tr key={req.itemId} aria-current={markedItemId === req.itemId ? "true" : undefined}>
                      <td>{i + 1}</td>
                      <td>
                        <span className="gc2-mono">{req.itemId}</span> {req.itemName}
                        {markedItemId === req.itemId ? " · left here" : ""}
                      </td>
                      <td>{qty(req.required)}</td>
                      <td>{qty(staged)}</td>
                      <td>{qty(req.consumed)}</td>
                      <td>
                        {STANDING_LABEL[standing]}
                        {req.shortfall ? ` — blocked by ${req.shortfall.id}, ${req.shortfall.qtyOnHandOrShipped}` : ""}
                        {!req.scoped && !req.shortfall ? ` — ${SF5_BOUND}` : ""}
                      </td>
                      <td>
                        <span className="wa-chip-row">
                          <button
                            type="button"
                            className="gc2-btn"
                            style={{ padding: "4px 8px", fontSize: "0.82rem", whiteSpace: "nowrap" }}
                            onClick={() => openItemAct(req.itemId)}
                          >
                            Item standing
                          </button>
                          {req.scoped && stagingSession ? (
                            <>
                              <input
                                type="number"
                                min={0}
                                aria-label={`Count for ${req.itemId}`}
                                value={drafts[req.itemId] ?? ""}
                                onChange={(e) =>
                                  setDrafts((d) => ({ ...d, [req.itemId]: e.target.value }))
                                }
                              />
                              <button
                                type="button"
                                className="gc2-btn"
                                onClick={() => {
                                  const raw = (drafts[req.itemId] ?? "").trim();
                                  if (raw === "") return;
                                  const value = Number(raw);
                                  if (Number.isInteger(value)) events.count(openEvent.id, req.itemId, value);
                                }}
                              >
                                Count on {stagingSession.id}
                              </button>
                            </>
                          ) : null}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          <section className="gc2-card" aria-label="Reconciliation close form">
            <h2 className="wa-item-title">Reconciliation close form</h2>
            {reconSession ? (
              <p>
                Found quantities stand from the reconciliation session{" "}
                <span className="gc2-mono">{reconSession.id}</span> ({reconSession.standing}).
              </p>
            ) : (
              <p>No reconciliation session stands on this event.</p>
            )}
            <table className="wa-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Required</th>
                  <th>Consumed</th>
                  <th>Found</th>
                  <th>Standing</th>
                </tr>
              </thead>
              <tbody>
                {closeForm(openEvent).map((row) => {
                  const req = openEvent.requirements.find((r) => r.itemId === row.itemId)!;
                  return (
                    <tr key={row.itemId}>
                      <td>
                        <span className="gc2-mono">{row.itemId}</span> {req.itemName}
                      </td>
                      <td>{qty(row.required)}</td>
                      <td>{qty(row.consumed)}</td>
                      <td>{qty(row.found)}</td>
                      <td>{CLOSE_LABEL[row.standing]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p>
              {(() => {
                const counts = closeCounts(openEvent);
                return (Object.keys(counts) as Array<keyof typeof counts>)
                  .filter((k) => counts[k] > 0)
                  .map((k) => `${CLOSE_LABEL[k]} ${counts[k]}`)
                  .join(" · ");
              })()}
            </p>
          </section>
        </>
      ) : null}
    </div>
  );
}
