-- 002_media_manual_pages.sql - Additive media, native PDF & selectable text-layer schema (checkpoint-010)
-- Requires: 001_init.sql (Postgres 15+ / Neon / Supabase)
-- Strictly additive: does NOT mutate or drop existing tables, rows, or checkpoint-009 constraints.
-- Run via `DATABASE_URL_UNPOOLED=... npm run migrate` (never inside serverless handlers).

-- 1. Expand pack_assets.asset_kind CHECK constraint to support native PDFs, raster photos, and manual pages.
DO $$
DECLARE
  con_name TEXT;
BEGIN
  FOR con_name IN
    SELECT c.conname
    FROM pg_constraint c
    JOIN pg_class t ON t.oid = c.conrelid
    WHERE t.relname = 'pack_assets'
      AND c.contype = 'c'
      AND pg_get_constraintdef(c.oid) ILIKE '%asset_kind%'
  LOOP
    EXECUTE format('ALTER TABLE pack_assets DROP CONSTRAINT IF EXISTS %I', con_name);
  END LOOP;
END $$;

ALTER TABLE pack_assets
  ADD CONSTRAINT pack_assets_asset_kind_check
  CHECK (asset_kind IN (
    'obj',
    'svg',
    'json',
    'xlsx',
    'png',
    'webp',
    'jpg',
    'jpeg',
    'pdf',
    'manual_page',
    'diagram',
    'photo'
  ));

-- Optional scope expansion for manual pages & photos while keeping all existing scopes valid
DO $$
DECLARE
  con_name TEXT;
BEGIN
  FOR con_name IN
    SELECT c.conname
    FROM pg_constraint c
    JOIN pg_class t ON t.oid = c.conrelid
    WHERE t.relname = 'pack_assets'
      AND c.contype = 'c'
      AND pg_get_constraintdef(c.oid) ILIKE '%scope%'
  LOOP
    EXECUTE format('ALTER TABLE pack_assets DROP CONSTRAINT IF EXISTS %I', con_name);
  END LOOP;
END $$;

ALTER TABLE pack_assets
  ADD CONSTRAINT pack_assets_scope_check
  CHECK (scope IN (
    'vehicle',
    'equipment',
    'bay',
    'yard',
    'tool',
    'icon',
    'manifest',
    'manual',
    'photo',
    'diagram'
  ));

-- 2. media_mappings table: links native PDFs, manual pages (with selectable text layer), and photos to entities.
-- Zero BLOBs stored in Postgres; actual PDF/raster bytes live in content-addressed Blob/CDN storage.
-- Hard privacy exclusions enforced: #18 (230200), #33 (230217), #36 (230220).
CREATE TABLE IF NOT EXISTS media_mappings (
  pack_id           TEXT NOT NULL REFERENCES packs(pack_id) ON DELETE CASCADE,
  mapping_id        TEXT NOT NULL,
  asset_path        TEXT NOT NULL,
  entity_kind       TEXT NOT NULL CHECK (entity_kind IN (
    'item',
    'location',
    'plate',
    'system',
    'archetype',
    'work_package_step',
    'nsn'
  )),
  entity_id         TEXT NOT NULL,
  relation          TEXT NOT NULL DEFAULT 'documents' CHECK (relation IN ('depicts', 'documents', 'evidences')),
  tier              TEXT NOT NULL DEFAULT 'view' CHECK (tier IN ('thumb', 'view', 'original')),
  page_num          INTEGER CHECK (page_num IS NULL OR page_num >= 1),
  page_count        INTEGER CHECK (page_count IS NULL OR page_count >= 1),
  doc_id            TEXT,
  figure_ref        TEXT,
  section_ref       TEXT,
  sha256            TEXT NOT NULL CHECK (sha256 ~ '^[0-9a-f]{64}$'),
  region_json       JSONB,
  text_layer_json   JSONB,
  search_text       TEXT,
  polarity_tag      TEXT NOT NULL DEFAULT 'day' CHECK (polarity_tag IN ('day', 'dusk', 'nvg', 'scan', 'all')),
  privacy_tag       TEXT NOT NULL DEFAULT 'public_demo' CHECK (privacy_tag IN ('public_demo', 'sanitized_exif_stripped', 'internal_only', 'restricted')),
  privacy_checked   BOOLEAN NOT NULL DEFAULT TRUE CHECK (privacy_checked = TRUE),
  photo_stand_in    BOOLEAN NOT NULL DEFAULT FALSE,
  provisional_proxy BOOLEAN NOT NULL DEFAULT FALSE,
  rendition_grade   TEXT NOT NULL DEFAULT 'provisional',
  confidence        TEXT NOT NULL DEFAULT 'unverified',
  note              TEXT NOT NULL DEFAULT '',
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (pack_id, mapping_id),
  CONSTRAINT media_mappings_page_bounds CHECK (
    page_num IS NULL OR page_count IS NULL OR page_num <= page_count
  ),
  CONSTRAINT media_mappings_no_excluded_assets CHECK (
    asset_path !~* '(^|[^0-9])(230200|230217|230220)([^0-9]|$)'
    AND mapping_id !~* '(^|[^0-9])(230200|230217|230220)([^0-9]|$)'
  )
);

CREATE INDEX IF NOT EXISTS idx_media_mappings_entity
  ON media_mappings (pack_id, entity_kind, entity_id);

CREATE INDEX IF NOT EXISTS idx_media_mappings_asset_path
  ON media_mappings (pack_id, asset_path);

CREATE INDEX IF NOT EXISTS idx_media_mappings_sha256
  ON media_mappings (pack_id, sha256);

CREATE INDEX IF NOT EXISTS idx_media_mappings_doc_page
  ON media_mappings (pack_id, doc_id, page_num)
  WHERE doc_id IS NOT NULL;

-- Full-text search index over extracted manual page text for server-side search
CREATE INDEX IF NOT EXISTS idx_media_mappings_search_fts
  ON media_mappings USING GIN (to_tsvector('english', coalesce(search_text, '')))
  WHERE search_text IS NOT NULL;
