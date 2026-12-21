#!/usr/bin/env node
/**
 * One-shot CLI Postgres migration runner for EAF Tracker v3.1.0.
 * Uses DATABASE_URL_UNPOOLED (preferred for DDL) or DATABASE_URL.
 * Usage: DATABASE_URL_UNPOOLED=postgres://... npm run migrate
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const connStr = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!connStr) {
  console.error("ERROR: Set DATABASE_URL_UNPOOLED (or DATABASE_URL) before running npm run migrate.");
  process.exit(1);
}

const sqlPath = join(ROOT, "db", "migrations", "001_init.sql");
const sql = readFileSync(sqlPath, "utf-8");

const client = new pg.Client({
  connectionString: connStr,
  ssl: connStr.includes("sslmode=require") || connStr.includes("neon.tech") || connStr.includes("supabase.")
    ? { rejectUnauthorized: true }
    : undefined,
});

try {
  await client.connect();
  await client.query("BEGIN");
  await client.query(sql);
  await client.query("COMMIT");
  console.log("[PASS] Applied db/migrations/001_init.sql successfully.");
} catch (err) {
  await client.query("ROLLBACK").catch(() => undefined);
  console.error("[FAIL] Migration failed:", err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
