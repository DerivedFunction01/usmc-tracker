"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readConfiguredDefaultPackId = readConfiguredDefaultPackId;
exports.readCarriagePackIds = readCarriagePackIds;
exports.readCarriageBlobBaseUrl = readCarriageBlobBaseUrl;
function readConfiguredDefaultPackId() {
    return (process.env.DEFAULT_PACK_ID ?? "").trim().toLowerCase();
}
/** The deployment's payload-carriage scope (payload carriage
 * design, adoption refinement 1): the pack ids whose payloads the
 * hosted carriage publishes and serves, named by the deployment's
 * own configuration, never by code. Unset names no packs: carriage
 * is an adopted, scoped form, and an unconfigured deployment
 * serves no carriage index, its payloads standing by the import
 * act alone. */
function readCarriagePackIds() {
    return (process.env.CARRIAGE_PACK_IDS ?? "")
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
}
/** The payload object store's public base URL (payload carriage
 * design D-2, act M3): the store of record for the published
 * packs (inventory-tracker-payloads, public, created at M3),
 * against which every carriage index object URL stands absolute
 * from the M7 cutover. The deployment may name another base
 * through CARRIAGE_BLOB_BASE_URL (the design's fallback form:
 * the same content-addressed paths resolved against another
 * carriage home); unset names the store of record. */
const CARRIAGE_STORE_BASE_URL = "https://pfqsqd3vdglswhtt.public.blob.vercel-storage.com";
function readCarriageBlobBaseUrl() {
    const named = (process.env.CARRIAGE_BLOB_BASE_URL ?? "").trim();
    return (named || CARRIAGE_STORE_BASE_URL).replace(/\/+$/, "");
}
