"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStore = getStore;
exports.default = handler;
// @ts-nocheck: the wrapper imports the compiled server build (server/dist), which carries no .d.ts.
/** Vercel Serverless Function wrapper over server/src/router.ts (G-C4 v3.35.0-cp046-rc1). */
const node_os_1 = require("node:os");
const node_path_1 = require("node:path");
const pgStore_js_1 = require("../server/dist/server/src/pgStore.js");
const router_js_1 = require("../server/dist/server/src/router.js");
const store_js_1 = require("../server/dist/server/src/store.js");
let cachedStore = null;
function getStore() {
    if (cachedStore) {
        return cachedStore;
    }
    if (process.env.DATABASE_URL) {
        cachedStore = new pgStore_js_1.PostgresStateStore(process.env.DATABASE_URL);
        return cachedStore;
    }
    if (process.env.NODE_ENV === "production") {
        throw new Error("FATAL: DATABASE_URL is required when NODE_ENV=production. Refusing to fall back to ephemeral /tmp storage.");
    }
    // Local dev/test fallback only (guaranteed non-production)
    cachedStore = new store_js_1.FileStateStore((0, node_path_1.join)((0, node_os_1.tmpdir)(), "gc4-state-store.json"));
    return cachedStore;
}
async function handler(req, res) {
    await (0, router_js_1.handleApiRequest)(req, res, getStore());
}
