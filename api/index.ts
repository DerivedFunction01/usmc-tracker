// @ts-nocheck: the wrapper imports the compiled server build (server/dist), which carries no .d.ts.
/** Vercel Serverless Function wrapper over server/src/router.ts (G-C4 v3.36.0-cp047-rc1). */
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { PostgresStateStore } from "../server/dist/server/src/pgStore.js";
import { handleApiRequest } from "../server/dist/server/src/router.js";
import { FileStateStore, type StateStore } from "../server/dist/server/src/store.js";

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
  cachedStore = new FileStateStore(join(tmpdir(), "gc4-state-store.json"));
  return cachedStore;
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  await handleApiRequest(req, res, getStore());
}
