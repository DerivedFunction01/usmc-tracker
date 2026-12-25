/** The shell title: the mounted pack's display name where one
 * stands registered, the population's own tracker name otherwise. */
function lookupRegisteredDisplayName(key: string): string | undefined {
  const reg =
    typeof __PACK_REGISTRY__ !== "undefined" && Array.isArray(__PACK_REGISTRY__) ? __PACK_REGISTRY__ : [];
  const norm = key.trim().toLowerCase().replace(/_/g, "-");
  const hit = reg.find((p) => p.pack_id.toLowerCase() === norm || p.mos_id.toLowerCase() === norm);
  return hit?.display_name;
}

export function formatShellTitle(ready: boolean, population: string, displayName?: string): string {
  if (!ready) return "Inventory Tracker";
  const explicit = displayName?.trim();
  if (explicit) return explicit;
  const key = population.trim().toLowerCase();
  if (!key) return "Inventory Tracker";
  return lookupRegisteredDisplayName(key) ?? `${population.trim()} Tracker`;
}
