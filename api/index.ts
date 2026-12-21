/**
 * Vercel Serverless Function wrapper over server/src/router.ts (G-C4 v3.8.0).
 *
 * Requires DATABASE_URL in production (fails loudly instead of falling back
 * to ephemeral /tmp storage). Falls back to FileStateStore only outside
 * production for local development and tests with no external DB.
 */
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { PostgresStateStore } from "../server/src/pgStore";
import { handleApiRequest } from "../server/src/router";
import { FileStateStore, type StateStore } from "../server/src/store";

let cachedStore: StateStore | null = null;

export function getStore(): StateStore {
  if (cachedStore) {
    return cachedStore;
  }
  if (process.env.DATABASE_URL) {
    cachedStore = new PostgresStateStore(process.env.DATABASE_URL);
    return cachedStore;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "FATAL: DATABASE_URL is required when NODE_ENV=production. Refusing to fall back to ephemeral /tmp storage.",
    );
  }
  // Local dev/test fallback only (guaranteed non-production)
  cachedStore = new FileStateStore(join(tmpdir(), "eaf-state-store.json"));
  return cachedStore;
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  await handleApiRequest(req, res, getStore());
}
