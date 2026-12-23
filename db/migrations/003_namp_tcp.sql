-- 003_namp_tcp.sql - P0 NAMP Tool Control Program (TCP) migration
-- Layers cleanly after 001_init.sql and 002_media_manual_pages.sql (non-conflicting).
-- Strictly additive; zero destructive changes to existing tables or frozen baselines.
-- Authority: COMNAVAIRFORINST 4790.2D CH-1 §12.1.4.13 (TCP, MTR, Broken/Worn Tool Report),
--            COMNAVAIRFORINST 4790.2E §10.18 (METCAL).
-- Run via `DATABASE_URL_UNPOOLED=... npm run migrate`.


BEGIN;


-- 1. Tool Custody Events (enforces minimum NAMP tool log fields per §12.1.4.13.2.4)
CREATE TABLE IF NOT EXISTS tool_custody_events (
  event_id            TEXT PRIMARY KEY,
  pack_id             TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  item_uid            TEXT NOT NULL,
  kind                TEXT NOT NULL CHECK (kind IN ('checkout', 'return', 'flag_broken', 'transfer', 'loan', 'subcustody', 'replacement_issue')),
  -- Required on checkout / loan / replacement_issue per NAMP §12.1.4.13.2.4
  job_ref             TEXT,
  job_ref_kind        TEXT CHECK (job_ref_kind IN ('JCN', 'MCN', 'JON', 'WO')),
  container_id        TEXT,
  drawer_item_num     TEXT,
  from_person         TEXT,
  to_person           TEXT,
  location_zone       TEXT,
  due_back_at         TIMESTAMPTZ,
  cal_due_snapshot    DATE,
  cal_override_ref    TEXT,
  directing_authority TEXT,
  records_travel      BOOLEAN NOT NULL DEFAULT FALSE,
  broken_report_id    TEXT,
  resolved_by_event   TEXT,
  note                TEXT NOT NULL DEFAULT '',
  recorded_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (pack_id, event_id),
  CONSTRAINT chk_tce_checkout_fields CHECK (
    kind NOT IN ('checkout', 'replacement_issue')
    OR (
      job_ref IS NOT NULL AND length(trim(job_ref)) > 0
      AND job_ref_kind IS NOT NULL
      AND container_id IS NOT NULL AND length(trim(container_id)) > 0
      AND drawer_item_num IS NOT NULL AND length(trim(drawer_item_num)) > 0
      AND to_person IS NOT NULL AND length(trim(to_person)) > 0
    )
  ),
  CONSTRAINT chk_tce_cal_lockout CHECK (
    cal_due_snapshot IS NULL
    OR kind NOT IN ('checkout', 'replacement_issue')
    OR cal_due_snapshot >= (recorded_at AT TIME ZONE 'UTC')::date
    OR (cal_override_ref IS NOT NULL AND length(trim(cal_override_ref)) > 0)
  )
);
CREATE INDEX IF NOT EXISTS idx_tce_pack_item_time
  ON tool_custody_events (pack_id, item_uid, recorded_at DESC);
CREATE INDEX IF NOT EXISTS idx_tce_open_checkout
  ON tool_custody_events (pack_id, kind, recorded_at DESC)
  WHERE resolved_by_event IS NULL AND kind IN ('checkout', 'loan', 'subcustody', 'replacement_issue');
CREATE INDEX IF NOT EXISTS idx_tce_job_ref
  ON tool_custody_events (pack_id, job_ref)
  WHERE job_ref IS NOT NULL;


-- 2. Missing Tool Reports (MTR) - NAMP §12.1.4.13.2.8 (1-year minimum retention)
CREATE TABLE IF NOT EXISTS missing_tool_reports (
  mtr_id                TEXT PRIMARY KEY,
  pack_id               TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  item_uid              TEXT NOT NULL,
  container_id          TEXT,
  drawer_item_num       TEXT,
  job_ref               TEXT,
  discovered_by         TEXT NOT NULL,
  discovered_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  bunos_sernos_worked   JSONB NOT NULL DEFAULT '[]'::jsonb,
  bunos_sernos_searched JSONB NOT NULL DEFAULT '[]'::jsonb,
  search_started_at     TIMESTAMPTZ,
  search_completed_at   TIMESTAMPTZ,
  outcome               TEXT NOT NULL DEFAULT 'OPEN' CHECK (outcome IN ('OPEN', 'FOUND', 'NOT_FOUND')),
  stop_work_active      BOOLEAN NOT NULL DEFAULT TRUE,
  production_notified   TIMESTAMPTZ,
  qa_notified           TIMESTAMPTZ,
  logbook_entry_made    BOOLEAN NOT NULL DEFAULT FALSE,
  carryover_shift_count INTEGER NOT NULL DEFAULT 0 CHECK (carryover_shift_count >= 0),
  last_briefed_at       TIMESTAMPTZ,
  closed_by             TEXT,
  closed_at             TIMESTAMPTZ,
  resolution_note       TEXT NOT NULL DEFAULT '',
  retention_until       DATE NOT NULL DEFAULT ((now() AT TIME ZONE 'UTC')::date + 365),
  UNIQUE (pack_id, mtr_id),
  CONSTRAINT chk_mtr_retention_1yr CHECK (retention_until >= (discovered_at AT TIME ZONE 'UTC')::date + 365),
  CONSTRAINT chk_mtr_close_requires_search CHECK (
    outcome = 'OPEN'
    OR (
      search_completed_at IS NOT NULL
      AND jsonb_array_length(bunos_sernos_searched) > 0
      AND closed_by IS NOT NULL
      AND stop_work_active = FALSE
    )
  )
);
CREATE INDEX IF NOT EXISTS idx_mtr_open_stop_work
  ON missing_tool_reports (pack_id, outcome, stop_work_active)
  WHERE outcome = 'OPEN' OR stop_work_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_mtr_retention
  ON missing_tool_reports (pack_id, retention_until);


-- 3. Asset Stop-Work Locks (hard freeze tied to open MTRs, composite pack-scoped FK)
CREATE TABLE IF NOT EXISTS asset_stop_work_locks (
  lock_id             TEXT PRIMARY KEY,
  pack_id             TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  asset_ref           TEXT NOT NULL, -- BUNO, SERNO, or inventory_items.uid
  mtr_id              TEXT NOT NULL,
  reason              TEXT NOT NULL,
  locked_at           TIMESTAMPTZ NOT NULL DEFAULT now(),
  cleared_at          TIMESTAMPTZ,
  cleared_by          TEXT,
  clearance_authority TEXT,
  FOREIGN KEY (pack_id, mtr_id) REFERENCES missing_tool_reports(pack_id, mtr_id) ON DELETE RESTRICT
);
CREATE INDEX IF NOT EXISTS idx_stop_work_active
  ON asset_stop_work_locks (pack_id, asset_ref)
  WHERE cleared_at IS NULL;


-- 4. Broken / Worn Tool Reports - mandatory before replacement issue (§12.1.4.13.2.8)
CREATE TABLE IF NOT EXISTS broken_tool_reports (
  btr_id                 TEXT PRIMARY KEY,
  pack_id                TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  item_uid               TEXT NOT NULL,
  container_id           TEXT,
  drawer_item_num        TEXT,
  reported_by            TEXT NOT NULL,
  reported_at            TIMESTAMPTZ NOT NULL DEFAULT now(),
  condition_summary      TEXT NOT NULL,
  missing_pieces         BOOLEAN NOT NULL DEFAULT FALSE,
  linked_mtr_id          TEXT,
  disposition            TEXT NOT NULL DEFAULT 'PENDING' CHECK (disposition IN ('PENDING', 'REPAIR', 'REPLACE', 'SURVEY', 'DRMO')),
  replacement_authorized BOOLEAN NOT NULL DEFAULT FALSE,
  replacement_event_id   TEXT,
  reviewed_by            TEXT,
  reviewed_at            TIMESTAMPTZ,
  retention_until        DATE NOT NULL DEFAULT ((now() AT TIME ZONE 'UTC')::date + 365),
  FOREIGN KEY (pack_id, linked_mtr_id) REFERENCES missing_tool_reports(pack_id, mtr_id) ON DELETE RESTRICT,
  FOREIGN KEY (pack_id, replacement_event_id) REFERENCES tool_custody_events(pack_id, event_id) ON DELETE SET NULL (replacement_event_id),
  CONSTRAINT chk_btr_missing_piece_mtr CHECK (
    missing_pieces = FALSE OR linked_mtr_id IS NOT NULL
  ),
  CONSTRAINT chk_btr_replacement_gate CHECK (
    replacement_event_id IS NULL OR replacement_authorized = TRUE
  )
);
CREATE INDEX IF NOT EXISTS idx_btr_pending_replacement
  ON broken_tool_reports (pack_id, item_uid, replacement_authorized)
  WHERE replacement_event_id IS NULL;


-- 5. Dual-Signature Shift Turnover Snapshots (immutable once both ROs attest)
CREATE TABLE IF NOT EXISTS turnover_snapshots (
  snapshot_id              TEXT PRIMARY KEY,
  pack_id                  TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  shift_from               TEXT NOT NULL,
  shift_to                 TEXT NOT NULL,
  outgoing_ro_name         TEXT,
  outgoing_signed_at       TIMESTAMPTZ,
  incoming_ro_name         TEXT,
  incoming_signed_at       TIMESTAMPTZ,
  item_count_snapshot      INTEGER NOT NULL CHECK (item_count_snapshot >= 0),
  open_loaner_ids          JSONB NOT NULL DEFAULT '[]'::jsonb,
  open_mtr_ids             JSONB NOT NULL DEFAULT '[]'::jsonb,
  damaged_item_ids         JSONB NOT NULL DEFAULT '[]'::jsonb,
  unlocated_count_snapshot INTEGER NOT NULL CHECK (unlocated_count_snapshot >= 0),
  delta_summary_note       TEXT NOT NULL DEFAULT '',
  is_locked                BOOLEAN NOT NULL DEFAULT FALSE,
  created_at               TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_turnover_lock_requires_dual_sig CHECK (
    is_locked = FALSE
    OR (
      outgoing_ro_name IS NOT NULL AND outgoing_signed_at IS NOT NULL
      AND incoming_ro_name IS NOT NULL AND incoming_signed_at IS NOT NULL
    )
  )
);
CREATE INDEX IF NOT EXISTS idx_turnover_pack_time
  ON turnover_snapshots (pack_id, created_at DESC);


COMMIT;