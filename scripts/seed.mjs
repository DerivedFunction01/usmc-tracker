#!/usr/bin/env node
/**
 * Idempotent CLI seed script for multi-pack Postgres DB.
 * Dynamically discovers every packs/<pack-id>/pack-manifest.json and seeds its data.
 * Usage: DATABASE_URL_UNPOOLED=postgres://... npm run seed
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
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

function discoverPacks() {
  const packsRoot = join(ROOT, "packs");
  if (!existsSync(packsRoot)) return [];
  const list = [];
  for (const name of readdirSync(packsRoot).sort()) {
    const dir = join(packsRoot, name);
    if (!statSync(dir).isDirectory()) continue;
    const pm = readJson(join(dir, "pack-manifest.json"));
    if (!pm) continue;
    list.push({
      dir,
      pack_id: String(pm.pack_id || name),
      mos_id: String(pm.mos_id || name.toUpperCase()),
      display_name: String(pm.display_name || name),
      pack_manifest: pm,
    });
  }
  return list;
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

  const packs = discoverPacks();
  const seededIds = [];

  for (const entry of packs) {
    const { dir, pack_id, mos_id, display_name, pack_manifest } = entry;
    const manifest = readJson(join(dir, "manifest.json")) ?? pack_manifest;
    const archetypes = readJson(join(dir, "archetypes.json")) ?? [];
    const inv = readJson(join(dir, "inventory_seed.json"))?.rows ?? [];
    const wpPack = readJson(join(dir, "work_packages.json")) ?? { work_packages: [], requirements: [] };
    const mmp = readJson(join(dir, "mmp_tasks.json"))?.tasks ?? [];
    const holds = readJson(join(dir, "triage_holds.json"))?.holds ?? [];

    const registerVer = manifest?.register_ver ?? "reg-v1";
    const labelingVer = manifest?.labeling_ver ?? "lbl-v1";
    const assetsVer = manifest?.assets_ver ?? "assets-v1";

    await client.query(
      `INSERT INTO packs (pack_id, mos_id, display_name, register_ver, labeling_ver, assets_ver, asset_base_url, manifest_json)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb)
       ON CONFLICT (pack_id) DO UPDATE
         SET register_ver = EXCLUDED.register_ver,
             assets_ver = EXCLUDED.assets_ver,
             manifest_json = EXCLUDED.manifest_json,
             updated_at = now()`,
      [pack_id, mos_id, display_name, registerVer, labelingVer, assetsVer, `/packs/${pack_id}`, JSON.stringify(manifest ?? {})],
    );

    const state = { pack_id, mos_id, register_ver: registerVer, assets_ver: assetsVer, items: [] };
    const hObj = hashState(state);
    await client.query(
      `INSERT INTO pack_states (pack_id, state_key, version, base_hash, etag, state_json, updated_by)
       VALUES ($1, 'default', 1, $2, $3, $4::jsonb, 'seed')
       ON CONFLICT (pack_id, state_key) DO NOTHING`,
      [pack_id, hObj.baseHash, hObj.etag, JSON.stringify(state)],
    );

    for (const a of archetypes) {
      await client.query(
        `INSERT INTO archetypes
           (pack_id, archetype_uid, label, family, tamcn_syn, mesh_path, svg_path, curb_wt_lb, gvw_lb, payload_lb, tow_rating_lb, pm_interval_mi, pm_interval_hr, meta_json)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb)
         ON CONFLICT (pack_id, archetype_uid) DO UPDATE SET label = EXCLUDED.label, meta_json = EXCLUDED.meta_json`,
        [
          pack_id, a.archetype_uid, a.label, a.family, a.tamcn_syn ?? null, a.mesh_path ?? null, a.svg_path ?? null,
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
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20::jsonb)
         ON CONFLICT (pack_id, uid) DO UPDATE
           SET label = EXCLUDED.label, status = EXCLUDED.status, on_hand_qty = EXCLUDED.on_hand_qty,
               location_zone = EXCLUDED.location_zone, extra_json = EXCLUDED.extra_json, updated_at = now()`,
        [
          pack_id, r.uid, r.parent_sys, r.archetype_uid, r.item_kind, r.nsn || r.part_number || r.nsn_pn || "",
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
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10::jsonb, $11::jsonb, $12)
         ON CONFLICT (pack_id, wp_uid) DO UPDATE SET name = EXCLUDED.name, notes = EXCLUDED.notes`,
        [
          pack_id, wp.wp_uid, wp.name, wp.wp_type, wp.cadence, wp.lead_time_days ?? 0, wp.owner_role,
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
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11, $12, $13)
         ON CONFLICT (pack_id, req_uid) DO NOTHING`,
        [
          pack_id, q.req_uid, q.wp_uid, q.kind, q.ref_uid, q.qty_req ?? 1, q.min_status ?? "FMC",
          q.criticality ?? "go_no_go", q.selection_policy ?? null,
          q.scale_rule ? JSON.stringify(q.scale_rule) : null, q.meter_type ?? null, q.notes ?? "", i,
        ],
      );
    }

    for (const t of mmp) {
      await client.query(
        `INSERT INTO mmp_tasks
           (pack_id, task_uid, title, category, cadence, status, priority, owner_role, due_date, asset_uid, location_zone, dedupe_key)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
         ON CONFLICT (pack_id, task_uid) DO NOTHING`,
        [
          pack_id, t.task_uid, t.title, t.category, t.cadence, t.status, t.priority,
          t.owner_role, t.due_date ?? null, t.asset_uid ?? null, t.location_zone ?? null, t.dedupe_key ?? null,
        ],
      );
    }

    for (const h of holds) {
      await client.query(
        `INSERT INTO triage_holds
           (hold_id, pack_id, asset_uid, hold_type, severity, status, ero_sr, parts_eta, owner_role, summary, evidence_note)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
         ON CONFLICT (hold_id) DO NOTHING`,
        [
          h.hold_id, pack_id, h.asset_uid, h.hold_type, h.severity, h.status, h.ero_sr, h.parts_eta,
          h.owner_role, h.summary, h.evidence_note ?? "",
        ],
      );
    }

    seededIds.push(`${pack_id} (${archetypes.length} arch, ${inv.length} inv, ${(wpPack.work_packages ?? []).length} wp, ${mmp.length} mmp, ${holds.length} holds)`);
  }

  await client.query("COMMIT");
  console.log(`[PASS] Seeded ${seededIds.length} pack(s): ${seededIds.join("; ")}.`);
} catch (err) {
  await client.query("ROLLBACK").catch(() => undefined);
  console.error("[FAIL] Seed failed:", err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
