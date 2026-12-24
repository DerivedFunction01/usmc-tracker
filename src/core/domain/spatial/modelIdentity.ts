// OH-06 (MA-10, MA-11): the binding between a mesh's groups and the
// register. A group carries the identity of the register item it names
// (part number or nomenclature, normalized); a group no item names
// reads as unbound, never as a guessed identity. The key
// normalization itself is owned by src/core/domain/identifiers
// (MO-01) and re-exported here for this module's standing consumers.
import { normalizeIdentityKey } from "../identifiers";

export { normalizeIdentityKey } from "../identifiers";
export interface GroupIdentityItem {
  id: string;
  partNumber: string | null;
  nsn: string | null;
  name: string;
  locationId: string | null;
}

export interface GroupIdentity {
  itemId: string;
  partNumber: string | null;
  nsn: string | null;
  name: string;
  locationId: string | null;
  matchedBy: "part_number" | "name";
}

export type GroupIdentityIndex = ReadonlyMap<string, GroupIdentity>;

/** Index the register's items by the keys a mesh group can name: part
 * number first (the stronger key), then nomenclature. A later item
 * never overwrites a part-number binding with a name binding. */
export function buildGroupIdentityIndex(
  items: readonly GroupIdentityItem[]
): GroupIdentityIndex {
  const index = new Map<string, GroupIdentity>();
  for (const item of items) {
    if (item.partNumber) {
      const key = normalizeIdentityKey(item.partNumber);
      if (key && !index.has(key)) {
        index.set(key, {
          itemId: item.id,
          partNumber: item.partNumber,
          nsn: item.nsn,
          name: item.name,
          locationId: item.locationId,
          matchedBy: "part_number",
        });
      }
    }
  }
  for (const item of items) {
    const key = normalizeIdentityKey(item.name);
    if (key && !index.has(key)) {
      index.set(key, {
        itemId: item.id,
        partNumber: item.partNumber,
        nsn: item.nsn,
        name: item.name,
        locationId: item.locationId,
        matchedBy: "name",
      });
    }
  }
  return index;
}

/** Resolve a mesh group to its register identity, or null where the
 * group stands unbound. */
export function resolveGroupIdentity(
  index: GroupIdentityIndex,
  groupName: string
): GroupIdentity | null {
  const key = normalizeIdentityKey(groupName ?? "");
  if (!key) return null;
  return index.get(key) ?? null;
}
