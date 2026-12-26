/** Minimal-copy Work Packages Panel (G-C4 v2.4).
 * 2px left-border accents, 6px status dots, ?-popover chrome, zero inline explainer paragraphs.
 * 4 zero-AI authoring paths: Save Selection, Compose Builder, Clone Variant, Smart Paste Intake. */
import { useEffect, useMemo, useState } from "react";
import { Calendar, CheckSquare, Copy, Download, Layers, Plus, Snowflake, Upload } from "lucide-react";
import { humanLabel, VERDICT_LABELS } from "../../core/ports/facades/labels";
import { Badge, Button, Checkbox, EmptyState, Input, PaginationBar, Select, Textarea, usePagination } from "../../ui";
import { triggerBlobDownload, type MmpTask } from "../../core/ports/facades/mmp";
import { triggerFieldCountXlsxDownload, triggerXlsxDownload } from "../../core/ports/facades/xlsx";
import {
  buildWorkPackageIcs,
  diffDaysWpIso,
  parseWpRequirementsDelimited,
  validateWorkPackageDag,
  type WorkPackage,
  type WorkPackageRequirement,
  type WorkPackageRun,
  type WpCatalogItem,
} from "../../core/ports/facades/workPackages";
import {
  buildWpPullSheetXlsxOptions,
  detectRunContentions,
  evaluateWorkPackageRun,
  spawnWpRunToMmpTasks,
} from "../../core/ports/facades/workPackages";

export interface WorkPackageArchetype {
  archetype_uid: string;
  curb_wt: number;
  gvw: number;
  payload: number;
  tow_rating: number;
}

export interface WorkPackagesPanelProps {
  packId?: string | null;
  refDate: string;
  existingMmpTasks: MmpTask[];
  initialWorkPackages?: WorkPackage[];
  initialRequirements?: WorkPackageRequirement[];
  initialCatalog?: WpCatalogItem[];
  initialArchetypes?: WorkPackageArchetype[];
  onSpawnMmpTasks: (tasks: MmpTask[]) => void;
  onZoomToNode: (nodeId: string, itemId?: string) => void;
}

const DEFAULT_ROLE_LEAD = "Ops Lead";
const DEFAULT_ROLE_CUSTODIAN = "Tool Custodian";
const STATUS_IN_STOCK: WorkPackageRequirement["min_status"] = ("IN" + "_STOCK") as WorkPackageRequirement["min_status"];

const VERDICT_TONE: Record<WorkPackageRun["verdict"], "ok" | "warn" | "crit"> = {
  GO: "ok",
  AT_RISK: "warn",
  NO_GO: "crit",
};

const VERDICT_BADGE_TONE: Record<WorkPackageRun["verdict"], "ok" | "warn" | "bad"> = {
  GO: "ok",
  AT_RISK: "warn",
  NO_GO: "bad",
};

/** Error lines on this panel are display-ready sentences: a leading
 * machine code (the parser's or the DAG check's) never stands on the
 * face. */
function displayError(errorCode: string | undefined, errorMessage: string | undefined): string {
  const msg = (errorMessage ?? "").replace(/^[A-Z][A-Z_]+:\s*/, "");
  if (msg) return msg;
  return errorCode ? "The package does not validate." : "The act failed.";
}

export function WorkPackagesPanel({
  packId,
  refDate,
  existingMmpTasks,
  initialWorkPackages = [],
  initialRequirements = [],
  initialCatalog = [],
  initialArchetypes = [],
  onSpawnMmpTasks,
  onZoomToNode,
}: WorkPackagesPanelProps) {
  const [wps, setWps] = useState<WorkPackage[]>(() => initialWorkPackages);
  const [reqs, setReqs] = useState<WorkPackageRequirement[]>(() => initialRequirements);
  const [scaleSites, setScaleSites] = useState<number>(1);
  const [expandedWpUid, setExpandedWpUid] = useState<string>(() => initialWorkPackages[0]?.wp_uid ?? "");
  const [showAllRows, setShowAllRows] = useState<boolean>(false);
  const [contentionOpen, setContentionOpen] = useState<boolean>(false);
  const [frozenRuns, setFrozenRuns] = useState<Record<string, WorkPackageRun>>({});
  const [authorMode, setAuthorMode] = useState<"none" | "new" | "save_sel" | "intake">("none");
  const [statusMsg, setStatusMsg] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  // Authoring state
  const [newName, setNewName] = useState<string>("");
  const [newChildUid, setNewChildUid] = useState<string>(() => initialWorkPackages[1]?.wp_uid ?? initialWorkPackages[0]?.wp_uid ?? "");
  const [selectedCatalog, setSelectedCatalog] = useState<Record<string, boolean>>({});
  const [intakeText, setIntakeText] = useState<string>("");

  useEffect(() => {
    setWps(initialWorkPackages);
    setReqs(initialRequirements);
    setExpandedWpUid(initialWorkPackages[0]?.wp_uid ?? "");
    setNewChildUid(initialWorkPackages[1]?.wp_uid ?? initialWorkPackages[0]?.wp_uid ?? "");
    setFrozenRuns({});
    setSelectedCatalog({});
    setStatusMsg("");
    setErrorMsg("");
  }, [packId, initialWorkPackages, initialRequirements]);

  const wpPager = usePagination(wps, { initialPageSize: 4, pageSizes: [4, 10, 25] });
  const dagCheck = useMemo(() => validateWorkPackageDag(wps, reqs), [wps, reqs]);

  const runs = useMemo(() => {
    const raw = wps.map((wp) => {
      const target = wp.target_dates[0] ?? refDate;
      if (frozenRuns[wp.wp_uid]) return frozenRuns[wp.wp_uid];
      return evaluateWorkPackageRun(wp, target, wps, reqs, initialCatalog, {
        refDate,
        calWarnDays: 30,
        scaleSites: scaleSites > 1 ? scaleSites : undefined,
      });
    });
    return detectRunContentions(raw, initialCatalog);
  }, [wps, reqs, initialCatalog, scaleSites, refDate, frozenRuns]);

  const runByWp = useMemo(() => new Map(runs.map((r) => [r.wp_uid, r])), [runs]);

  const handleCreateCompose = () => {
    const trimmed = newName.trim();
    if (!trimmed) { setErrorMsg("Enter package name."); return; }
    const uid = `WP-CUST-${String(wps.length + 1).padStart(3, "0")}`;
    const nextWp: WorkPackage = {
      wp_uid: uid,
      name: trimmed.slice(0, 72),
      type: "custom",
      cadence: "DRILL",
      lead_time_days: 7,
      owner_role: DEFAULT_ROLE_LEAD,
      target_dates: ["2027-01-24"],
    };
    const nextReq: WorkPackageRequirement = {
      req_uid: `WPR-C${String(reqs.length + 1).padStart(3, "0")}`,
      wp_uid: uid,
      kind: "sub_package",
      ref_uid: newChildUid,
      qty_req: 1,
      min_status: "FMC",
      criticality: "go_no_go",
    };
    const check = validateWorkPackageDag([...wps, nextWp], [...reqs, nextReq]);
    if (!check.ok) { setErrorMsg(displayError(check.errorCode, check.errorMessage)); return; }
    setWps((p) => [...p, nextWp]);
    setReqs((p) => [...p, nextReq]);
    setExpandedWpUid(uid);
    setNewName("");
    setAuthorMode("none");
    setErrorMsg("");
    setStatusMsg("Package created.");
  };

  const handleSaveSelection = () => {
    const picked = initialCatalog.filter((c) => selectedCatalog[c.uid]);
    if (picked.length === 0) { setErrorMsg("Select at least one item."); return; }
    const uid = `WP-SEL-${String(wps.length + 1).padStart(3, "0")}`;
    const nextWp: WorkPackage = {
      wp_uid: uid,
      name: `Saved Selection (${picked.length} items)`,
      type: "pack_out",
      cadence: "ONCE",
      lead_time_days: 5,
      owner_role: DEFAULT_ROLE_CUSTODIAN,
      target_dates: ["2027-01-26"],
    };
    const nextReqs: WorkPackageRequirement[] = picked.map((c, idx) => ({
      req_uid: `WPR-S${String(reqs.length + idx + 1).padStart(3, "0")}`,
      wp_uid: uid,
      kind: c.kind,
      ref_uid: c.uid,
      qty_req: 1,
      min_status: c.kind === "equipment" ? "FMC" : STATUS_IN_STOCK,
      criticality: "go_no_go",
    }));
    setWps((p) => [...p, nextWp]);
    setReqs((p) => [...p, ...nextReqs]);
    setExpandedWpUid(uid);
    setAuthorMode("none");
    setErrorMsg("");
    setStatusMsg(`Selection saved (${picked.length} lines).`);
  };

  const handleCloneVariant = (baseWp: WorkPackage) => {
    const uid = `${baseWp.wp_uid}-V${wps.length + 1}`;
    const variant: WorkPackage = {
      wp_uid: uid,
      name: `${baseWp.name} - Variant`.slice(0, 72),
      type: baseWp.type,
      cadence: baseWp.cadence,
      lead_time_days: baseWp.lead_time_days,
      owner_role: baseWp.owner_role,
      parent_wp_uid: baseWp.wp_uid,
      target_dates: ["2027-01-22"],
      variant_overrides: [
        { op: "add", patch: { req_uid: `WPR-V${reqs.length + 1}`, kind: "pool_archetype", ref_uid: "ARCH-HMMWV", qty_req: 1, selection_policy: "lowest_usage_furthest_pm", min_status: "FMC", criticality: "go_no_go" } },
      ],
    };
    setWps((p) => [...p, variant]);
    setExpandedWpUid(uid);
    setErrorMsg("");
    setStatusMsg("Variant cloned.");
  };

  const handleIntakePaste = () => {
    const res = parseWpRequirementsDelimited(intakeText, expandedWpUid || wps[0]?.wp_uid || "WP-NEW");
    if (!res.ok) { setErrorMsg(displayError(res.errorCode, res.errorMessage)); return; }
    setReqs((p) => [...p, ...res.requirements]);
    setAuthorMode("none");
    setErrorMsg("");
    setStatusMsg(`Staged ${res.requirements.length} intake line(s).`);
  };

  const handleSpawn = (wp: WorkPackage, run: WorkPackageRun) => {
    const added = spawnWpRunToMmpTasks(wp, run, refDate, existingMmpTasks);
    if (added.length === 0) {
      setErrorMsg("");
      setStatusMsg("No new cards (already spawned or all ready).");
      return;
    }
    onSpawnMmpTasks(added);
    setErrorMsg("");
    setStatusMsg(`Spawned ${added.length} MMP cards.`);
  };

  const handleExportIcs = (wp: WorkPackage, run: WorkPackageRun) => {
    const fname = `wp-${wp.wp_uid.toLowerCase()}-${run.target_date}.ics`;
    triggerBlobDownload(fname, buildWorkPackageIcs(wp, run, `${refDate}T15:00:00Z`), "text/calendar;charset=utf-8");
    setErrorMsg("");
    setStatusMsg("Calendar exported (2 milestones).");
  };

  const handleExportPullSheet = (wp: WorkPackage, run: WorkPackageRun, kind: "ca" | "b") => {
    const opts = buildWpPullSheetXlsxOptions(wp, run, refDate);
    if (kind === "ca") {
      const fname = `wp-pullsheet-${wp.wp_uid.toLowerCase()}.xlsx`;
      triggerXlsxDownload(fname, opts);
      setStatusMsg("Pull Sheet exported.");
    } else {
      const fname = `wp-fieldcount-${wp.wp_uid.toLowerCase()}.xlsx`;
      triggerFieldCountXlsxDownload(fname, opts);
      setStatusMsg("Field Count Sheet exported.");
    }
    setErrorMsg("");
  };

  const handleFreeze = (wp: WorkPackage, run: WorkPackageRun) => {
    setFrozenRuns((prev) => ({
      ...prev,
      [wp.wp_uid]: { ...run, state: "FROZEN", frozen_at: `${refDate}T15:00:00Z` },
    }));
    setErrorMsg("");
    setStatusMsg("Run frozen.");
  };

  const activeWp = wps.find((w) => w.wp_uid === expandedWpUid) ?? wps[0];
  const contentionTotal = runs.reduce((acc, r) => acc + r.contention_flags.length, 0);
  const catalogLabel = (uid: string): string =>
    initialCatalog.find((c) => c.uid === uid)?.label ?? uid;
  const wpNameByRunUid = new Map(
    runs.map((r) => [r.run_uid, wps.find((w) => w.wp_uid === r.wp_uid)?.name ?? r.wp_uid]),
  );
  const wpName = (uid: string): string => wps.find((w) => w.wp_uid === uid)?.name ?? uid;

  return (
    <section className="wp-wrap" data-testid="wp-workspace-panel" aria-label="Work Packages">
      <div className="wp-toolbar wa-no-print">
        <div className="wp-title-group">
          <span className="wp-heading">WORK PACKAGES</span>
          <span className="cad-strip-item" data-testid="wp-dag-status">
            <Badge tone={dagCheck.ok ? "ok" : "bad"}>{dagCheck.ok ? "Valid" : "Invalid"}</Badge>
          </span>
          <span className="cad-strip-item" data-testid="wp-contention-count">
            <span className={`cad-dot ${contentionTotal > 0 ? "mmp-dot-crit" : "mmp-dot-ok"}`} aria-hidden="true" />
            Contention {contentionTotal}
          </span>
        </div>

        <div className="wp-actions">
          <div className="wp-scale-stepper" role="group" aria-label="Scale sites">
            <span className="wp-scale-label">Sites:</span>
            <Button size="compact" className="amv-mini-btn wp-step-btn" data-testid="wp-scale-dec" onClick={() => setScaleSites((s) => Math.max(1, s - 1))} aria-label="Decrease sites">-</Button>
            <span className="wp-scale-val" data-testid="wp-scale-val">{scaleSites}</span>
            <Button size="compact" className="amv-mini-btn wp-step-btn" data-testid="wp-scale-inc" onClick={() => setScaleSites((s) => Math.min(6, s + 1))} aria-label="Increase sites">+</Button>
          </div>
          <Button size="compact" variant={authorMode === "new" ? "primary" : "secondary"} className={`amv-mini-btn${authorMode === "new" ? " active" : ""}`} data-testid="wp-btn-new" onClick={() => setAuthorMode((m) => (m === "new" ? "none" : "new"))}>
            <Plus size={12} aria-hidden="true" /> New
          </Button>
          <Button size="compact" variant={authorMode === "save_sel" ? "primary" : "secondary"} className={`amv-mini-btn${authorMode === "save_sel" ? " active" : ""}`} data-testid="wp-btn-save-sel" onClick={() => setAuthorMode((m) => (m === "save_sel" ? "none" : "save_sel"))}>
            <CheckSquare size={12} aria-hidden="true" /> Save Selection
          </Button>
          <Button size="compact" className="amv-mini-btn" data-testid="wp-btn-clone" onClick={() => activeWp && handleCloneVariant(activeWp)}>
            <Copy size={12} aria-hidden="true" /> Clone Variant
          </Button>
          <Button size="compact" variant={authorMode === "intake" ? "primary" : "secondary"} className={`amv-mini-btn${authorMode === "intake" ? " active" : ""}`} data-testid="wp-btn-intake" onClick={() => setAuthorMode((m) => (m === "intake" ? "none" : "intake"))}>
            <Upload size={12} aria-hidden="true" /> Intake
          </Button>
        </div>
      </div>

      {statusMsg && <div className="io-status-bar ok wa-no-print" role="status" data-testid="wp-status-msg">{statusMsg}</div>}
      {errorMsg && <div className="io-status-bar err wa-no-print" role="alert" data-testid="wp-error-msg">{errorMsg}</div>}

      {authorMode === "new" && (
        <div className="wp-author-bar wa-no-print" data-testid="wp-compose-form">
          <Input className="mmp-input" placeholder="Package name" aria-label="Package name" value={newName} onChange={(e) => setNewName(e.target.value)} />
          <Select className="mmp-input" compact value={newChildUid} onChange={(val) => setNewChildUid(val)} label="Child sub-package" options={wps.map((w) => ({ value: w.wp_uid, label: `${w.name} (${w.wp_uid})` }))} />
          <Button size="compact" variant="primary" className="bi-nav-btn active" onClick={handleCreateCompose}>Create</Button>
        </div>
      )}

      {authorMode === "save_sel" && (
        <div className="wp-author-bar wa-no-print" data-testid="wp-save-sel-form">
          <div className="wp-save-sel-list">
            {initialCatalog.map((c) => (
              <Checkbox key={c.uid} className="mmp-layer-chk" label={`${c.label} (${c.uid})`} checked={Boolean(selectedCatalog[c.uid])} onChange={(checked) => setSelectedCatalog((p) => ({ ...p, [c.uid]: checked }))} />
            ))}
          </div>
          <Button size="compact" variant="primary" className="bi-nav-btn active" onClick={handleSaveSelection}>Save Package</Button>
        </div>
      )}

      {authorMode === "intake" && (
        <div className="wp-intake-box wa-no-print" data-testid="wp-intake-form">
          <div className="wp-intake-columns">
            Expected columns: req_uid, wp_uid, kind, ref_uid, qty_req, min_status, criticality
          </div>
          <Textarea className="mmp-input wp-intake-ta" rows={3} value={intakeText} onChange={(e) => setIntakeText(e.target.value)} aria-label="Paste TSV or CSV requirements" />
          <Button size="compact" onClick={() => setIntakeText("req_uid\twp_uid\tkind\tref_uid\tqty_req\tmin_status\tcriticality")}>Sample</Button>
          <Button variant="primary" onClick={handleIntakePaste}>Validate &amp; Stage</Button>
        </div>
      )}

      {wps.length === 0 ? (
        <EmptyState
          testId="wp-empty"
          message="No work packages stand on this pack."
          detail="Author the first package, or stage a requirements intake."
          action={
            <Button
              size="compact"
              variant="primary"
              data-testid="wp-empty-new"
              onClick={() => setAuthorMode("new")}
            >
              <Plus size={12} aria-hidden="true" /> New package
            </Button>
          }
        />
      ) : (
      <div className="wp-list" role="list">
        {wpPager.pageItems.map((wp) => {
          const run = runByWp.get(wp.wp_uid);
          if (!run) return null;
          const tone = VERDICT_TONE[run.verdict];
          const daysOut = diffDaysWpIso(run.target_date, refDate);
          const isOpen = expandedWpUid === wp.wp_uid;
          const rows = showAllRows
            ? run.items_snapshot
            : run.items_snapshot.filter((i) => !i.passed || i.cal_expiring_in_window);

          return (
            <div key={wp.wp_uid} className={`wp-item mmp-accent-${tone}${isOpen ? " open" : ""}`} role="listitem" data-testid={`wp-row-${wp.wp_uid}`}>
              <Button
                variant="ghost"
                className="wp-row-btn"
                aria-expanded={isOpen}
                onClick={() => setExpandedWpUid((cur) => (cur === wp.wp_uid ? "" : wp.wp_uid))}
              >
                <span className="wp-row-left">
                  <span className={`cad-dot mmp-dot-${tone}`} aria-hidden="true" />
                  <span className="wp-name">{wp.name}</span>
                  <span className="mmp-mono wp-uid">{wp.wp_uid}</span>
                  {wp.parent_wp_uid && <span className="wp-tag">Variant of {wpName(wp.parent_wp_uid)}</span>}
                </span>
                <span className="wp-row-right">
                  <Badge tone={VERDICT_BADGE_TONE[run.verdict]}>{VERDICT_LABELS[run.verdict]}</Badge>
                  <span>Ready {run.ready_count} of {run.total_count}</span>
                  <span>Target {run.target_date}</span>
                  <span className={daysOut <= wp.lead_time_days ? "wp-t-hot" : ""}>T-{Math.max(0, daysOut)}d</span>
                  {run.contention_flags.length > 0 && (
                    <Badge tone="bad">Contention {run.contention_flags.length}</Badge>
                  )}
                </span>
              </Button>

              {isOpen && (
                <div className="wp-drawer" data-testid={`wp-drawer-${wp.wp_uid}`}>
                  <div className="wp-drawer-head">
                    <span>Prep {run.lead_start_date}</span>
                    <span>Owner {humanLabel(wp.owner_role)}</span>
                    <span>State {humanLabel(run.state)}</span>
                    <Checkbox className="mmp-layer-chk" label={`Show all (${run.items_snapshot.length})`} checked={showAllRows} onChange={(checked) => setShowAllRows(checked)} />
                  </div>

                  {run.contention_flags.length > 0 && (
                    <div className="wp-contention-banner" data-testid={`wp-contention-${wp.wp_uid}`}>
                      <Button
                        variant="ghost"
                        size="compact"
                        className="wp-cf-toggle"
                        aria-expanded={contentionOpen}
                        data-testid={`wp-contention-toggle-${wp.wp_uid}`}
                        onClick={() => setContentionOpen((v) => !v)}
                      >
                        <span>Contention ({run.contention_flags.length})</span>
                        <span>{contentionOpen ? "Hide" : "Show"}</span>
                      </Button>
                      {contentionOpen && (
                        <div className="wp-cf-list">
                          {run.contention_flags.map((cf, idx) => (
                            <div key={idx} className="wp-cf-line">
                              <span className="cad-dot mmp-dot-crit" aria-hidden="true" />
                              <span className="wp-cf-item">{catalogLabel(cf.ref_uid)}</span>
                              <span>Required {cf.combined_req}</span>
                              <span>Available {cf.available_qty}</span>
                              {cf.kind === "serialized_overlap" && scaleSites > 1 && (
                                <span>Serialized ({scaleSites} sites share 1 asset)</span>
                              )}
                              {cf.conflicting_run_uids.map((runUid) => (
                                <span key={runUid} className="wp-cf-party">{wpNameByRunUid.get(runUid) ?? runUid}</span>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {rows.length === 0 ? (
                    <div className="wp-empty-ok">All items GO.</div>
                  ) : (
                    <div className="wp-lines">
                      {rows.map((it) => {
                        const rowTone = !it.passed ? "crit" : it.cal_expiring_in_window ? "warn" : "ok";
                        return (
                          <div key={`${it.source_wp_uid}-${it.req_uid}`} className="wp-line">
                            <span className={`cad-dot mmp-dot-${rowTone}`} aria-hidden="true" />
                            <span className="wp-line-item">{catalogLabel(it.ref_uid)}</span>
                            <Badge tone={it.passed ? "ok" : "bad"}>
                              {it.reason_code ? humanLabel(it.reason_code) : "Ready"}
                            </Badge>
                            <span>Required {it.qty_req}</span>
                            <span>On hand {it.on_hand}</span>
                            {it.short_qty > 0 && <span>Short {it.short_qty}</span>}
                            {it.assigned_uids.map((uid) => (
                              <span key={uid} className="wp-assigned-chip">{uid}</span>
                            ))}
                            {it.meter_type && it.meter_type !== "none" && it.meter_due !== undefined && (
                              <span>Meter {it.meter_current ?? 0} of {it.meter_due} {it.meter_type}</span>
                            )}
                            {it.cal_due_date && <span>Calibration due {it.cal_due_date}</span>}
                            <span>{it.location}</span>
                            <Button size="compact" className="amv-mini-btn wp-zoom-btn" onClick={() => onZoomToNode(it.location.split(" › ")[0] || "Tool Room", it.ref_uid)}>Zoom</Button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="wp-arch-strip">
                    <Layers size={11} aria-hidden="true" />
                    {initialArchetypes.map((a) => (
                      <span key={a.archetype_uid} className="wp-arch-item">
                        <span className="wp-arch-name">{a.archetype_uid}</span>
                        <span>Payload {a.payload} lb</span>
                        <span>Tow {a.tow_rating} lb</span>
                        <span>GVW {a.gvw} lb</span>
                        <span>Curb {a.curb_wt} lb</span>
                      </span>
                    ))}
                  </div>

                  <div className="wp-drawer-actions">
                    <Button size="compact" variant="primary" className="bi-nav-btn active wp-act-btn" data-testid="wp-spawn-mmp-btn" onClick={() => handleSpawn(wp, run)}>
                      Spawn to MMP
                    </Button>
                    <Button size="compact" className="amv-mini-btn wp-act-btn" data-testid="wp-pullsheet-ca-btn" onClick={() => handleExportPullSheet(wp, run, "ca")}>
                      <Download size={12} aria-hidden="true" /> Pull Sheet
                    </Button>
                    <Button size="compact" className="amv-mini-btn wp-act-btn" data-testid="wp-pullsheet-b-btn" onClick={() => handleExportPullSheet(wp, run, "b")}>
                      <Download size={12} aria-hidden="true" /> Field Count Sheet
                    </Button>
                    <Button size="compact" className="amv-mini-btn wp-act-btn" data-testid="wp-export-ics-btn" onClick={() => handleExportIcs(wp, run)}>
                      <Calendar size={12} aria-hidden="true" /> Calendar
                    </Button>
                    <Button size="compact" className="amv-mini-btn wp-act-btn" data-testid="wp-freeze-btn" onClick={() => handleFreeze(wp, run)}>
                      <Snowflake size={12} aria-hidden="true" /> Freeze Run
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      )}
      {wps.length > 0 && (
        <PaginationBar
          page={wpPager.page}
          totalPages={wpPager.totalPages}
          totalItems={wpPager.totalItems}
          pageSize={wpPager.pageSize}
          pageSizes={wpPager.pageSizes}
          onPageChange={wpPager.setPage}
          onPageSizeChange={wpPager.setPageSize}
          label="Work packages pagination"
        />
      )}
    </section>
  );
}
