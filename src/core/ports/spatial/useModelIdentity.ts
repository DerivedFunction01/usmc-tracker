/** OH-06 (MA-10, MA-11): the port serving the mesh-group to register
 * binding. The index is built in the domain from the population's
 * items; a group resolves to its item's identity (part number, NSN,
 * location, record) or stands unbound. */
import { useMemo } from "react";
import {
  buildGroupIdentityIndex,
  resolveGroupIdentity,
  type GroupIdentity,
} from "../../domain/spatial/modelIdentity";
import { useAnalytics } from "../find/useAnalytics";

export interface ModelIdentityPort {
  resolve: (groupName: string) => GroupIdentity | null;
  /** The model-level binding: the item whose identity the model
   * itself carries, where one stands (the instrument form of MA-11). */
  forItem: (itemId: string | null) => GroupIdentity | null;
  boundGroupCount: (groupNames: readonly string[]) => number;
}

export function useModelIdentity(): ModelIdentityPort {
  const analytics = useAnalytics();
  const index = useMemo(
    () =>
      buildGroupIdentityIndex(
        analytics.items.map((item) => ({
          id: item.id,
          partNumber: item.partNumber || null,
          nsn: item.nsn || null,
          name: item.label,
          locationId: item.locationId,
        }))
      ),
    [analytics.items]
  );
  const byItemId = useMemo(() => {
    const map = new Map<string, GroupIdentity>();
    for (const identity of index.values()) {
      if (!map.has(identity.itemId)) map.set(identity.itemId, identity);
    }
    return map;
  }, [index]);
  return useMemo(
    () => ({
      resolve: (groupName: string) => resolveGroupIdentity(index, groupName),
      forItem: (itemId: string | null) => (itemId ? byItemId.get(itemId) ?? null : null),
      boundGroupCount: (groupNames: readonly string[]) =>
        groupNames.filter((g) => resolveGroupIdentity(index, g) !== null).length,
    }),
    [index, byItemId]
  );
}
