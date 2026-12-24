-- 001_init.sql - Inventory Tracker multi-pack schema (Postgres 15+ / Neon / Supabase)
-- Enforce strict pack_id isolation across all domain tables.
-- Run via `DATABASE_URL_UNPOOLED=... npm run migrate` (never inside serverless handlers).

CREATE TABLE IF NOT EXISTS packs (
  pack_id           TEXT PRIMARY KEY CHECK (pack_id ~ '^[a-z0-9][a-z0-9_-]{1,31}$'),
  mos_id            TEXT NOT NULL,
  display_name      TEXT NOT NULL,
  register_ver      TEXT NOT NULL,
  labeling_ver      TEXT NOT NULL,
  assets_ver        TEXT NOT NULL,
  schema_ver        TEXT NOT NULL DEFAULT 'eaf-pack-v1.0',
  asset_base_url    TEXT NOT NULL,
  is_demo           BOOLEAN NOT NULL DEFAULT TRUE,
  is_public         BOOLEAN NOT NULL DEFAULT TRUE,
  manifest_json     JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Canonical snapshot state (backs GET/PUT /api/state with atomic version + base_hash CAS)
CREATE TABLE IF NOT EXISTS pack_states (
  pack_id           TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  state_key         TEXT NOT NULL DEFAULT 'default',
  version           BIGINT NOT NULL DEFAULT 1 CHECK (version >= 1),
  base_hash         TEXT NOT NULL,
  etag              TEXT NOT NULL,
  state_json        JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_by        TEXT NOT NULL DEFAULT 'seed',
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (pack_id, state_key)
);

-- Legacy alias view for tooling querying state_snapshots directly
CREATE OR REPLACE VIEW state_snapshots AS
  SELECT pack_id, state_key, version, base_hash, etag, state_json, updated_by, updated_at
  FROM pack_states;

-- Immutable append-only audit / changeset log
CREATE TABLE IF NOT EXISTS state_audit_log (
  audit_id          BIGSERIAL PRIMARY KEY,
  pack_id           TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  state_key         TEXT NOT NULL DEFAULT 'default',
  prev_version      BIGINT,
  new_version       BIGINT NOT NULL,
  prev_hash         TEXT,
  new_hash          TEXT NOT NULL,
  actor             TEXT NOT NULL DEFAULT 'anonymous',
  source            TEXT NOT NULL CHECK (source IN ('hosted-web', 'demo-reset', 'seed', 'api-import')),
  summary           TEXT NOT NULL DEFAULT '',
  diff_json         JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_audit_pack_time
  ON state_audit_log (pack_id, created_at DESC);

-- Archetype catalog (1 archetype -> N serialized instances; zero duplicate 3D meshes)
CREATE TABLE IF NOT EXISTS archetypes (
  pack_id           TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  archetype_uid     TEXT NOT NULL,
  label             TEXT NOT NULL,
  family            TEXT NOT NULL,
  tamcn_syn         TEXT,
  mesh_path         TEXT,
  svg_path          TEXT,
  curb_wt_lb        NUMERIC(10,2),
  gvw_lb            NUMERIC(10,2),
  payload_lb        NUMERIC(10,2),
  tow_rating_lb     NUMERIC(10,2),
  pm_interval_mi    INTEGER,
  pm_interval_hr    INTEGER,
  meta_json         JSONB NOT NULL DEFAULT '{}'::jsonb,
  PRIMARY KEY (pack_id, archetype_uid)
);

-- Spatial & downloadable asset metadata (actual bytes live in /packs/ or Vercel Blob)
CREATE TABLE IF NOT EXISTS pack_assets (
  pack_id           TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  asset_path        TEXT NOT NULL,
  asset_kind        TEXT NOT NULL CHECK (asset_kind IN ('obj', 'svg', 'json', 'xlsx', 'png')),
  scope             TEXT NOT NULL CHECK (scope IN ('vehicle', 'equipment', 'bay', 'yard', 'tool', 'icon', 'manifest')),
  archetype_uid     TEXT,
  sha256            TEXT NOT NULL,
  byte_size         INTEGER NOT NULL CHECK (byte_size >= 0),
  lod_level         SMALLINT CHECK (lod_level BETWEEN 0 AND 3),
  storage_uri       TEXT NOT NULL,
  content_type      TEXT NOT NULL,
  meta_json         JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (pack_id, asset_path),
  FOREIGN KEY (pack_id, archetype_uid) REFERENCES archetypes(pack_id, archetype_uid) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_assets_pack_kind
  ON pack_assets (pack_id, asset_kind, scope);

-- Canonical inventory items / serialized assets & bulk lines
CREATE TABLE IF NOT EXISTS inventory_items (
  pack_id           TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  uid               TEXT NOT NULL,
  parent_sys        TEXT,
  archetype_uid     TEXT,
  item_kind         TEXT NOT NULL CHECK (item_kind IN ('equipment', 'vehicle', 'trailer', 'part', 'tool_family', 'consumable', 'sl3_bii')),
  nsn_pn            TEXT,
  label             TEXT NOT NULL,
  category          TEXT NOT NULL,
  location_zone     TEXT NOT NULL,
  auth_qty          NUMERIC(12,2) NOT NULL DEFAULT 1,
  on_hand_qty       NUMERIC(12,2),
  status            TEXT NOT NULL CHECK (status IN ('FMC', 'OK', 'NMCM', 'NMCS', 'HOLD', 'MISSING', 'SKIP', 'CALIBRATED', 'IN_STOCK')),
  cal_due_date      DATE,
  meter_type        TEXT NOT NULL DEFAULT 'none' CHECK (meter_type IN ('miles', 'hours', 'fuel', 'cycles', 'none')),
  meter_current     NUMERIC(12,2),
  meter_due         NUMERIC(12,2),
  ero_sr            TEXT,
  nmcs_eta          DATE,
  sl3_waiver        TEXT,
  version           BIGINT NOT NULL DEFAULT 1,
  extra_json        JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (pack_id, uid),
  FOREIGN KEY (pack_id, archetype_uid) REFERENCES archetypes(pack_id, archetype_uid) ON DELETE SET NULL
);
CREATE INDEX IF NOT EXISTS idx_inv_pack_status
  ON inventory_items (pack_id, status);
CREATE INDEX IF NOT EXISTS idx_inv_pack_zone
  ON inventory_items (pack_id, location_zone);
CREATE INDEX IF NOT EXISTS idx_inv_pack_archetype
  ON inventory_items (pack_id, archetype_uid) WHERE archetype_uid IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_inv_pack_cal_due
  ON inventory_items (pack_id, cal_due_date) WHERE cal_due_date IS NOT NULL;

-- Work Packages (composable DAG + delta overrides)
CREATE TABLE IF NOT EXISTS work_packages (
  pack_id           TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  wp_uid            TEXT NOT NULL,
  name              TEXT NOT NULL,
  wp_type           TEXT NOT NULL,
  cadence           TEXT NOT NULL,
  lead_time_days    INTEGER NOT NULL DEFAULT 0,
  owner_role        TEXT NOT NULL,
  parent_wp_uid     TEXT,
  target_dates      JSONB NOT NULL DEFAULT '[]'::jsonb,
  default_scale     JSONB NOT NULL DEFAULT '{}'::jsonb,
  variant_overrides JSONB NOT NULL DEFAULT '[]'::jsonb,
  notes             TEXT NOT NULL DEFAULT '',
  version           BIGINT NOT NULL DEFAULT 1,
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (pack_id, wp_uid)
);

CREATE TABLE IF NOT EXISTS work_package_requirements (
  pack_id           TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  req_uid           TEXT NOT NULL,
  wp_uid            TEXT NOT NULL,
  kind              TEXT NOT NULL CHECK (kind IN ('sub_package', 'equipment', 'pool_archetype', 'part', 'tool_family', 'consumable', 'task_template')),
  ref_uid           TEXT NOT NULL,
  qty_req           NUMERIC(12,2) NOT NULL DEFAULT 1,
  min_status        TEXT NOT NULL DEFAULT 'FMC',
  criticality       TEXT NOT NULL DEFAULT 'go_no_go' CHECK (criticality IN ('go_no_go', 'degraded', 'nice_to_have')),
  selection_policy  TEXT CHECK (selection_policy IN ('lowest_usage_furthest_pm', 'alphabetical')),
  scale_rule_json   JSONB,
  meter_type        TEXT CHECK (meter_type IN ('miles', 'hours', 'fuel', 'cycles', 'none')),
  notes             TEXT NOT NULL DEFAULT '',
  sort_order        INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (pack_id, req_uid),
  FOREIGN KEY (pack_id, wp_uid) REFERENCES work_packages(pack_id, wp_uid) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_wpr_pack_wp
  ON work_package_requirements (pack_id, wp_uid, sort_order);

-- Saved Work Package Run evaluations & contention snapshots
CREATE TABLE IF NOT EXISTS work_package_runs (
  run_id            TEXT PRIMARY KEY,
  pack_id           TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  wp_uid            TEXT NOT NULL,
  target_date       DATE NOT NULL,
  ref_date          DATE NOT NULL,
  scale_params      JSONB NOT NULL DEFAULT '{}'::jsonb,
  verdict           TEXT NOT NULL CHECK (verdict IN ('GO', 'AT_RISK', 'NO_GO')),
  ready_count       INTEGER NOT NULL,
  total_count       INTEGER NOT NULL,
  contention_count  INTEGER NOT NULL DEFAULT 0,
  base_hash_ref     TEXT NOT NULL,
  result_json       JSONB NOT NULL,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_wprun_pack_date
  ON work_package_runs (pack_id, target_date DESC);

-- MMP Kanban & Calendar tasks
CREATE TABLE IF NOT EXISTS mmp_tasks (
  pack_id           TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  task_uid          TEXT NOT NULL,
  title             TEXT NOT NULL,
  category          TEXT NOT NULL CHECK (category IN ('PMCS', 'CAL', 'FSMAO', 'INVENTORY', 'TURN_IN', 'SAFETY', 'FACILITY')),
  cadence           TEXT NOT NULL,
  status            TEXT NOT NULL CHECK (status IN ('BACKLOG', 'THIS_DRILL', 'IN_PROGRESS', 'HOLD_PARTS', 'DONE_VERIFIED')),
  priority          TEXT NOT NULL CHECK (priority IN ('P1_CRIT', 'P2_HIGH', 'P3_NORM', 'P4_LOW')),
  owner_role        TEXT NOT NULL,
  due_date          DATE,
  asset_uid         TEXT,
  location_zone     TEXT,
  meter_type        TEXT,
  meter_due         NUMERIC(12,2),
  dedupe_key        TEXT,
  version           BIGINT NOT NULL DEFAULT 1,
  meta_json         JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (pack_id, task_uid)
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_mmp_pack_dedupe
  ON mmp_tasks (pack_id, dedupe_key) WHERE dedupe_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_mmp_pack_status_due
  ON mmp_tasks (pack_id, status, due_date);

-- Triage & Hold records (deadlined vehicles, missing SL-3 waivers, calibration holds)
CREATE TABLE IF NOT EXISTS triage_holds (
  hold_id           TEXT PRIMARY KEY,
  pack_id           TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  asset_uid         TEXT,
  hold_type         TEXT NOT NULL CHECK (hold_type IN ('NMCM', 'NMCS', 'CAL_OVERDUE', 'SL3_SHORTAGE', 'SAFETY_LOCKOUT', 'MLSR_REVIEW')),
  severity          TEXT NOT NULL CHECK (severity IN ('P1_CRIT', 'P2_HIGH', 'P3_NORM')),
  status            TEXT NOT NULL CHECK (status IN ('OPEN', 'IN_REVIEW', 'WAIVED', 'CLOSED')),
  ero_sr            TEXT,
  parts_eta         DATE,
  owner_role        TEXT NOT NULL,
  summary           TEXT NOT NULL,
  evidence_note     TEXT NOT NULL DEFAULT '',
  version           BIGINT NOT NULL DEFAULT 1,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  resolved_at       TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS idx_triage_pack_open
  ON triage_holds (pack_id, status, severity) WHERE status IN ('OPEN', 'IN_REVIEW');
