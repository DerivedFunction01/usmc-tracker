/** T11 Audit Programme (#/audit-programme): the audited
 * programme as the surface, re-landed on GC4's layer in the
 * round 11 lane L11.2 form. This is not GC4's audit view
 * (a packet generator, a different behavior sharing the
 * word); this surface reads programme standings from the
 * records' provenance and drills a finding to its records.
 *
 * The home act is the programme set standing as programmes,
 * each named with its governing reference and its exposure
 * standing computed from the records' served fields, the
 * fields named beside every standing. Inside a programme,
 * an exposure class drills to its records in one act, and a
 * record opens its provenance whole in place. The
 * calibration and shortage need-date standings stand as not
 * computable on served fields, with the empty fields named.
 * The hand-off carries exactly the drilled finding set out
 * as a records export in the pack form.
 *
 * The audit records nothing: no entry control for any
 * persona stands anywhere on this surface, and no act on it
 * writes. CB-SF11's bound stands on the face: the register
 * exposure stands whole on PROG-AUDIT-1031, and the Figure
 * 10.31-2 programmes stand as named members without
 * individual counts, no served linkage field standing. */
import { useAudit } from "../../../core/ports";
import {
  SF11_BOUND,
  exposureStandings,
  proxyClass,
  uncomputableStandings,
  type AuditRecord,
} from "../../../core/audit/audit";

function provenanceRows(record: AuditRecord) {
  return [
    ["Basis class", `${record.basisClass} (items.basis_class)`],
    ["Source", record.sourceRef],
    ["Verification status", `${record.verificationStatus} (items.verification_status)`],
    ["Settled by", record.settledBy],
    ["System or kit", record.systemOrKit],
  ] as const;
}

export function AuditProgrammeView() {
  const audit = useAudit();
  const fixture = audit.fixture;
  const standings = exposureStandings(audit.records);
  const uncomputables = uncomputableStandings(fixture);
  const proxy = proxyClass(audit.records);
  const programme = fixture.programmes.find((p) => p.id === audit.programmeId) ?? null;
  const drilled = audit.drilled;
  const openedRecord = drilled && audit.provenanceId
    ? drilled.records.find((r) => r.id === audit.provenanceId) ?? null
    : null;

  return (
    <div className="wa-stack">
      <div className="wa-header-bar">
        <div>
          <h1 className="wa-title">Audit Programme</h1>
          <div className="wa-sub">
            The audited programme read against its records: exposure from provenance,
            a finding drilled to the records that carry it, handed off as an export.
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
              className={`gc2-btn ${audit.population === pop ? "wa-btn-active" : ""}`}
              onClick={() => audit.setPopulation(pop)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {!programme ? (
        <>
          <section className="gc2-card" aria-label="Programme set">
            <h2 className="wa-item-title">Programme set</h2>
            {fixture.programmes.map((p) => (
              <div key={p.id} className="wa-chip-row">
                <span>
                  <span className="gc2-mono">{p.id}</span> {p.name} · {p.governingReference} ·{" "}
                  {p.contents}
                </span>
                <button type="button" className="gc2-btn" onClick={() => audit.openProgramme(p.id)}>
                  Open programme
                </button>
              </div>
            ))}
            {fixture.programmes
              .filter((p) => p.namedMembers.length > 0)
              .map((p) => (
                <p key={p.id}>
                  Named members of {p.id}, standing without individual counts (CB-SF11):{" "}
                  {p.namedMembers.join(" · ")}
                </p>
              ))}
          </section>

          <section className="gc2-card" aria-label="Register exposure">
            <h2 className="wa-item-title">Register exposure</h2>
            <dl className="wa-kv">
              {standings.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>
                    {s.value} — computed from <span className="gc2-mono">{s.field}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p>{SF11_BOUND}</p>
            <div className="wa-chip-row">
              <span>
                Proxy-basis finding: {proxy.records.length} records stand in the proxy class
                (items.basis_class).
              </span>
              <button
                type="button"
                className="gc2-btn"
                onClick={() => {
                  const carrier = fixture.programmes.find((p) => p.carriesRegisterExposure)
                    ?? fixture.programmes[0];
                  audit.openProgramme(carrier.id);
                  audit.drill(proxy.id);
                }}
              >
                Drill the proxy-basis class
              </button>
            </div>
          </section>

          <section className="gc2-card" aria-label="Standings the served fields cannot compute">
            <h2 className="wa-item-title">Standings the served fields cannot compute</h2>
            <dl className="wa-kv">
              {uncomputables.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>
                    {s.value} — field <span className="gc2-mono">{s.field}</span>
                  </dd>
                </div>
              ))}
              <div>
                <dt>Shortfall rows</dt>
                <dd>
                  {fixture.shortfalls.rows} rows served — computed from{" "}
                  <span className="gc2-mono">shortfalls</span>
                </dd>
              </div>
            </dl>
          </section>
        </>
      ) : null}

      {programme && !drilled ? (
        <section className="gc2-card" aria-label="Programme">
          <h2 className="wa-item-title">
            <span className="gc2-mono">{programme.id}</span> {programme.name}
          </h2>
          <dl className="wa-kv">
            <div><dt>Governing reference</dt><dd>{programme.governingReference}</dd></div>
            <div><dt>Contents</dt><dd>{programme.contents}</dd></div>
            <div>
              <dt>Programme basis class</dt>
              <dd>{programme.basisClass ?? "not stated — no served programme row carries the field on this base"}</dd>
            </div>
            <div>
              <dt>Programme verification status</dt>
              <dd>{programme.verificationStatus ?? "not stated"}</dd>
            </div>
            <div><dt>Programme settled by</dt><dd>{programme.settledBy ?? "not stated"}</dd></div>
            <div><dt>Programme source</dt><dd>{programme.sourceRef ?? "not stated"}</dd></div>
          </dl>
          {programme.carriesRegisterExposure ? (
            <>
              <h3>Exposure classes</h3>
              <dl className="wa-kv">
                {standings.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>
                      {s.value} — computed from <span className="gc2-mono">{s.field}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p>{SF11_BOUND}</p>
            </>
          ) : (
            <p>
              This programme's exposure stands at register weight: the register exposure
              whole stands on the audit programme and in the exposure strip (CB-SF11).
            </p>
          )}
          {audit.classLeft ? <p>Class left: {audit.classLeft}</p> : null}
          <table className="wa-table">
            <thead>
              <tr>
                <th>Exposure class</th>
                <th>Field</th>
                <th>Records</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {audit.classes.map((c) => (
                <tr key={c.id}>
                  <td>
                    {c.label}
                    {audit.classLeft === c.label ? " · class left" : ""}
                  </td>
                  <td className="gc2-mono">{c.field}</td>
                  <td>{c.records.length}</td>
                  <td>
                    <button type="button" className="gc2-btn" onClick={() => audit.drill(c.id)}>
                      Open records
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="wa-chip-row">
            <button type="button" className="gc2-btn" onClick={() => audit.closeProgramme()}>
              Back to programme set
            </button>
          </div>
        </section>
      ) : null}

      {programme && drilled ? (
        <section className="gc2-card" aria-label="Exposure class records">
          <h2 className="wa-item-title">
            {drilled.label} · <span className="gc2-mono">{programme.id}</span>
          </h2>
          <p>
            {drilled.records.length} records stand in this class, computed from{" "}
            <span className="gc2-mono">{drilled.field}</span>. Standing shown:{" "}
            {Math.min(audit.shownRows, drilled.records.length)} of {drilled.records.length}.
          </p>
          <table className="wa-table">
            <thead>
              <tr>
                <th>Record</th>
                <th>Basis class</th>
                <th>Source</th>
                <th>Verification status</th>
                <th>Settled by</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {drilled.records.slice(0, audit.shownRows).map((r) => (
                <tr key={r.id}>
                  <td>
                    <span className="gc2-mono">{r.id}</span> {r.name}
                  </td>
                  <td>{r.basisClass}</td>
                  <td>{r.sourceRef}</td>
                  <td>{r.verificationStatus}</td>
                  <td>{r.settledBy}</td>
                  <td>
                    <button type="button" className="gc2-btn" onClick={() => audit.openProvenance(r.id)}>
                      Provenance
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {audit.shownRows < drilled.records.length ? (
            <button type="button" className="gc2-btn" onClick={() => audit.showMore()}>
              Show more
            </button>
          ) : null}

          {openedRecord ? (
            <div aria-label="Record provenance">
              <h3>
                Provenance · <span className="gc2-mono">{openedRecord.id}</span> {openedRecord.name}
              </h3>
              <dl className="wa-kv">
                {provenanceRows(openedRecord).map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <button type="button" className="gc2-btn" onClick={() => audit.openProvenance(null)}>
                Close provenance
              </button>
            </div>
          ) : null}

          <div className="wa-chip-row">
            <button type="button" className="gc2-btn" onClick={() => audit.takeHandoff()}>
              Hand off finding set
            </button>
            <button type="button" className="gc2-btn" onClick={() => audit.closeDrill()}>
              Back to programme
            </button>
          </div>
          {audit.handoff ? (
            <p>
              Records export in the pack form:{" "}
              <span className="gc2-mono">{audit.handoff.pack_kind}</span>, programme{" "}
              {audit.handoff.programme}, class {audit.handoff.exposureClass},{" "}
              {audit.handoff.recordCount} records, source {audit.handoff.source}.{" "}
              {audit.handoffUrl ? (
                <a href={audit.handoffUrl} download={`records-export-${audit.population}-${drilled.id}.json`}>
                  Download the export
                </a>
              ) : null}
            </p>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
