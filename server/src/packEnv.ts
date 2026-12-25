export function readConfiguredDefaultPackId(): string {
  return (process.env.DEFAULT_PACK_ID ?? "").trim().toLowerCase();
}

/** The deployment's payload-carriage scope (payload carriage
 * design, adoption refinement 1): the pack ids whose payloads the
 * hosted carriage publishes and serves, named by the deployment's
 * own configuration, never by code. Unset names no packs: carriage
 * is an adopted, scoped form, and an unconfigured deployment
 * serves no carriage index, its payloads standing by the import
 * act alone. */
export function readCarriagePackIds(): string[] {
  return (process.env.CARRIAGE_PACK_IDS ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}
