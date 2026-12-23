#!/usr/bin/env node
/* One-shot CLI Postgres migration runner for Ops Tracker v3.8.0. */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const connStr = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!connStr) {
  console.error("ERROR: Set DATABASE_URL_UNPOOLED (or DATABASE_URL) before running npm run migrate.");
  process.exit(1);
}

const migrationsDir = join(ROOT, "db", "migrations");
const migrationFiles = readdirSync(migrationsDir)
  .filter((f) => f.endsWith(".sql"))
  .sort((a, b) => a.localeCompare(b));

if (migrationFiles.length === 0) {
  console.error(`ERROR: No .sql migrations found in ${migrationsDir}`);
  process.exit(1);
}

const client = new pg.Client({
  connectionString: connStr,
  ssl:
    connStr.includes("sslmode=require") ||
    connStr.includes("ssl=true") ||
    process.env.PGSSLMODE === "require"
      ? { rejectUnauthorized: true }
      : undefined,
});

try {
  await client.connect();
  for (const file of migrationFiles) {
    const sqlPath = join(migrationsDir, file);
    const sql = readFileSync(sqlPath, "utf-8");
    const hasOwnTx = /^\s*BEGIN\s*;/im.test(sql) && /\bCOMMIT\s*;\s*$/im.test(sql);
    if (hasOwnTx) {
      await client.query(sql);
    } else {
      await client.query("BEGIN");
      try {
        await client.query(sql);
        await client.query("COMMIT");
      } catch (innerErr) {
        await client.query("ROLLBACK").catch(() => undefined);
        throw innerErr;
      }
    }
    console.log(`[PASS] Applied db/migrations/${file} successfully.`);
  }
  console.log(`[PASS] Applied all ${migrationFiles.length} migration(s): ${migrationFiles.join(", ")}`);
} catch (err) {
  await client.query("ROLLBACK").catch(() => undefined);
  console.error("[FAIL] Migration failed:", err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
