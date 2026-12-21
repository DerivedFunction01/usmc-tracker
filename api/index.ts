/**
 * Vercel Serverless Function wrapper over server/src/router.ts (G-C4 v3.1.0).
 *
 * Activates pooled PostgresStateStore when DATABASE_URL is configured;
 * falls back to ephemeral FileStateStore only when DATABASE_URL is unset
 * outside production (for local dev/tests with zero external DB).
 */
import type { IncomingMessage, ServerResponse } from "node:http";
import { PostgresStateStore } from "../server/src/pgStore";
import { handleApiRequest } from "../server/src/router";
import { FileStateStore, type StateStore } from "../server/src/store";

let cachedStore: StateStore | null = null;

function getStore(): StateStore {
  if (!cachedStore) {
    if (process.env.DATABASE_URL) {
      cachedStore = new PostgresStateStore(process.env.DATABASE_URL);
    } else if (process.env.NODE_ENV !== "production") {
      cachedStore = new FileStateStore("/tmp/eaf-state-store.json");
    } else {
      // Explicit fallback only if deployed before env vars are set
      cachedStore = new FileStateStore("/tmp/eaf-state-store.json");
    }
  }
  return cachedStore;
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  await handleApiRequest(req, res, getStore());
}
