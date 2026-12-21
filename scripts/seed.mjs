#!/usr/bin/env node
/**
 * Idempotent CLI seed script for EAF Tracker v3.1.0 multi-pack Postgres DB.
 * Seeds both 'eaf' and 'motor-t' (612 canonical rows, 7 archetypes, WP DAG, 6 MMP tasks, triage holds).
 * Usage: DATABASE_URL_UNPOOLED=postgres://... npm run seed
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const connStr = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!connStr) {
  console.error("ERROR: Set DATABASE_URL_UNPOOLED (or DATABASE_URL) before running npm run seed.");
  process.exit(1);
}

function hashState(obj) {
  const hex = createHash("sha256").update(JSON.stringify(obj)).digest("hex").slice(0, 16);
  return { baseHash: `sha256:${hex}`, etag: `"${hex}"` };
}

function readJson(p) {
  return existsSync(p) ? JSON.parse(readFileSync(p, "utf-8")) : null;
}

const client = new pg.Client({
  connectionString: connStr,
  ssl: connStr.includes("sslmode=require") || connStr.includes("ssl=true") || process.env.PGSSLMODE === "require"
    ? { rejectUnauthorized: true }
    : undefined,
});

try {
  await client.connect();
  await client.query("BEGIN");

  // 1. Seed 'eaf' pack metadata & empty snapshot
  const eafState = { pack_id: "eaf", mos_id: "EAF", register_ver: "reg-2026.12.20", assets_ver: "assets-143-v3.0.0", items: [] };
  const eafHash = hashState(eafState);
  await client.query(
    `INSERT INTO packs (pack_id, mos_id, display_name, register_ver, labeling_ver, assets_ver, asset_base_url)
     VALUES ('eaf', 'EAF', 'USMC EAF 7011 Baseline', 'reg-2026.12.20', 'lbl-v2.5', 'assets-143-v3.0.0', '/packs/eaf')
     ON CONFLICT (pack_id) DO UPDATE SET updated_at = now()`,
  );
  await client.query(
    `INSERT INTO pack_states (pack_id, state_key, version, base_hash, etag, state_json, updated_by)
     VALUES ('eaf', 'default', 1, $1, $2, $3::jsonb, 'seed')
     ON CONFLICT (pack_id, state_key) DO NOTHING`,
    [eafHash.baseHash, eafHash.etag, JSON.stringify(eafState)],
  );

  // 2. Seed 'motor-t' pack
  const mtDir = join(ROOT, "packs", "motor-t");
  const manifest = readJson(join(mtDir, "manifest.json"));
  const archetypes = readJson(join(mtDir, "archetypes.json")) ?? [];
  const inv = readJson(join(mtDir, "inventory_seed.json"))?.rows ?? [];
  const wpPack = readJson(join(mtDir, "work_packages.json")) ?? { work_packages: [], requirements: [] };
  const mmp = readJson(join(mtDir, "mmp_tasks.json"))?.tasks ?? [];
  const holds = readJson(join(mtDir, "triage_holds.json"))?.holds ?? [];

  await client.query(
    `INSERT INTO packs (pack_id, mos_id, display_name, register_ver, labeling_ver, assets_ver, asset_base_url, manifest_json)
     VALUES ('motor-t', 'MOTOR-T', $1, $2, $3, $4, '/packs/motor-t', $5::jsonb)
     ON CONFLICT (pack_id) DO UPDATE
       SET register_ver = EXCLUDED.register_ver,
           assets_ver = EXCLUDED.assets_ver,
           manifest_json = EXCLUDED.manifest_json,
           updated_at = now()`,
    [
      manifest?.display_name ?? "Motor Transport / HMMWV Fleet Showcase",
      manifest?.register_ver ?? "mt-reg-2026.12.20-cots",
      manifest?.labeling_ver ?? "mt-lbl-v3.1",
      manifest?.assets_ver ?? "mt-assets-154-v3.1.0",
      JSON.stringify(manifest ?? {}),
    ],
  );

  const mtState = {
    pack_id: "motor-t",
    mos_id: "MOTOR-T",
    register_ver: manifest?.register_ver ?? "mt-reg-2026.12.20-cots",
    assets_ver: manifest?.assets_ver ?? "mt-assets-154-v3.1.0",
    items: [],
  };
  const mtHash = hashState(mtState);
  await client.query(
    `INSERT INTO pack_states (pack_id, state_key, version, base_hash, etag, state_json, updated_by)
     VALUES ('motor-t', 'default', 1, $1, $2, $3::jsonb, 'seed')
     ON CONFLICT (pack_id, state_key) DO NOTHING`,
    [mtHash.baseHash, mtHash.etag, JSON.stringify(mtState)],
  );

  for (const a of archetypes) {
    await client.query(
      `INSERT INTO archetypes
         (pack_id, archetype_uid, label, family, tamcn_syn, mesh_path, svg_path, curb_wt_lb, gvw_lb, payload_lb, tow_rating_lb, pm_interval_mi, pm_interval_hr, meta_json)
       VALUES ('motor-t', $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13::jsonb)
       ON CONFLICT (pack_id, archetype_uid) DO UPDATE SET label = EXCLUDED.label, meta_json = EXCLUDED.meta_json`,
      [
        a.archetype_uid, a.label, a.family, a.tamcn_syn ?? null, a.mesh_path ?? null, a.svg_path ?? null,
        a.curb_wt_lb ?? null, a.gvw_lb ?? null, a.payload_lb ?? null, a.tow_rating_lb ?? null,
        a.pm_interval_mi ?? null, a.pm_interval_hr ?? null, JSON.stringify(a),
      ],
    );
  }

  for (const r of inv) {
    await client.query(
      `INSERT INTO inventory_items
         (pack_id, uid, parent_sys, archetype_uid, item_kind, nsn_pn, label, category, location_zone,
          auth_qty, on_hand_qty, status, cal_due_date, meter_type, meter_current, meter_due, ero_sr, nmcs_eta, sl3_waiver, extra_json)
       VALUES ('motor-t', $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19::jsonb)
       ON CONFLICT (pack_id, uid) DO UPDATE
         SET label = EXCLUDED.label, status = EXCLUDED.status, on_hand_qty = EXCLUDED.on_hand_qty,
             location_zone = EXCLUDED.location_zone, extra_json = EXCLUDED.extra_json, updated_at = now()`,
      [
        r.uid, r.parent_sys, r.archetype_uid, r.item_kind, r.nsn || r.part_number || r.nsn_pn || "",
        r.label, r.category, r.location_zone, r.auth_qty, r.on_hand_qty, r.status,
        r.cal_due_date || null, r.meter_type || "none", r.meter_current, r.meter_due,
        r.ero_sr, r.nmcs_eta || null, r.sl3_waiver,
        JSON.stringify({ manufacturer: r.manufacturer, model: r.model, part_number: r.part_number, nsn: r.nsn, catalog_ref_type: r.catalog_ref_type }),
      ],
    );
  }

  for (const wp of wpPack.work_packages ?? []) {
    await client.query(
      `INSERT INTO work_packages
         (pack_id, wp_uid, name, wp_type, cadence, lead_time_days, owner_role, parent_wp_uid, target_dates, default_scale, variant_overrides, notes)
       VALUES ('motor-t', $1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9::jsonb, $10::jsonb, $11)
       ON CONFLICT (pack_id, wp_uid) DO UPDATE SET name = EXCLUDED.name, notes = EXCLUDED.notes`,
      [
        wp.wp_uid, wp.name, wp.wp_type, wp.cadence, wp.lead_time_days ?? 0, wp.owner_role,
        wp.parent_wp_uid ?? null, JSON.stringify(wp.target_dates ?? []),
        JSON.stringify(wp.default_scale ?? {}), JSON.stringify(wp.variant_overrides ?? []), wp.notes ?? "",
      ],
    );
  }

  for (let i = 0; i < (wpPack.requirements ?? []).length; i++) {
    const q = wpPack.requirements[i];
    await client.query(
      `INSERT INTO work_package_requirements
         (pack_id, req_uid, wp_uid, kind, ref_uid, qty_req, min_status, criticality, selection_policy, scale_rule_json, meter_type, notes, sort_order)
       VALUES ('motor-t', $1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10, $11, $12)
       ON CONFLICT (pack_id, req_uid) DO NOTHING`,
      [
        q.req_uid, q.wp_uid, q.kind, q.ref_uid, q.qty_req ?? 1, q.min_status ?? "FMC",
        q.criticality ?? "go_no_go", q.selection_policy ?? null,
        q.scale_rule ? JSON.stringify(q.scale_rule) : null, q.meter_type ?? null, q.notes ?? "", i,
      ],
    );
  }

  for (const t of mmp) {
    await client.query(
      `INSERT INTO mmp_tasks
         (pack_id, task_uid, title, category, cadence, status, priority, owner_role, due_date, asset_uid, location_zone, dedupe_key)
       VALUES ('motor-t', $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       ON CONFLICT (pack_id, task_uid) DO NOTHING`,
      [
        t.task_uid, t.title, t.category, t.cadence, t.status, t.priority,
        t.owner_role, t.due_date ?? null, t.asset_uid ?? null, t.location_zone ?? null, t.dedupe_key ?? null,
      ],
    );
  }

  for (const h of holds) {
    await client.query(
      `INSERT INTO triage_holds
         (hold_id, pack_id, asset_uid, hold_type, severity, status, ero_sr, parts_eta, owner_role, summary, evidence_note)
       VALUES ($1, 'motor-t', $2, $3, $4, $5, $6, $7, $8, $9, $10)
       ON CONFLICT (hold_id) DO NOTHING`,
      [
        h.hold_id, h.asset_uid, h.hold_type, h.severity, h.status, h.ero_sr, h.parts_eta,
        h.owner_role, h.summary, h.evidence_note ?? "",
      ],
    );
  }

  await client.query("COMMIT");
  console.log(`[PASS] Seeded eaf + motor-t (${archetypes.length} archetypes, ${inv.length} inventory rows, ${wpPack.work_packages.length} WPs, ${mmp.length} MMP tasks, ${holds.length} triage holds).`);
} catch (err) {
  await client.query("ROLLBACK").catch(() => undefined);
  console.error("[FAIL] Seed failed:", err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
