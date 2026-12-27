/** RP-397: the item-to-model binding for the Register inspector's
 * Model standing. The binding never resolves by id identity between
 * the register and the mesh catalogue: the two namespaces are struck
 * in separate families in every served population, so an item id
 * equalling a model id is not a binding. The binding resolves
 * through the served joins instead:
 *
 * - the archetype join for end items: the pack's served
 *   vehicle-state payload carries its register join (each register
 *   end item with the archetypes presenting its system) and one
 *   archetype per served vehicle row; an end item binds to the
 *   first of its joined archetypes that stands in the mesh
 *   catalogue, and a vehicle row binds to its own archetype;
 * - the catalogue's binding for modeled assets: a catalogue model
 *   binds an item whose served record names the model, the model
 *   id standing as a whole token of the item's system or name.
 *
 * An item no served join names stands unbound, never guessed. */

export interface VehicleStateModelJoin {
  /** Register end item id to the archetypes its served join names,
   * in the join's own order. */
  archetypesByRegisterId: ReadonlyMap<string, readonly string[]>;
  /** Served vehicle uid to the archetype that vehicle stands under. */
  archetypeByVehicleUid: ReadonlyMap<string, string>;
}

const EMPTY_JOIN: VehicleStateModelJoin = {
  archetypesByRegisterId: new Map(),
  archetypeByVehicleUid: new Map(),
};

/** Read the model join out of one pack's served vehicle-state
 * payload (the vehicle-state derivation's register_join and vehicle
 * rows), or the empty join where the payload carries neither. */
export function vehicleStateModelJoin(raw: unknown): VehicleStateModelJoin {
  if (!raw || typeof raw !== "object") return EMPTY_JOIN;
  const payload = raw as { register_join?: unknown; vehicles?: unknown };
  const archetypesByRegisterId = new Map<string, readonly string[]>();
  if (Array.isArray(payload.register_join)) {
    for (const entry of payload.register_join) {
      if (!entry || typeof entry !== "object") continue;
      const row = entry as { register_id?: unknown; archetypes?: unknown };
      const registerId = String(row.register_id ?? "").trim();
      if (!registerId || !Array.isArray(row.archetypes)) continue;
      archetypesByRegisterId.set(
        registerId,
        row.archetypes.map((a) => String(a ?? "").trim()).filter(Boolean),
      );
    }
  }
  const archetypeByVehicleUid = new Map<string, string>();
  if (Array.isArray(payload.vehicles)) {
    for (const entry of payload.vehicles) {
      if (!entry || typeof entry !== "object") continue;
      const row = entry as { uid?: unknown; archetype_uid?: unknown };
      const uid = String(row.uid ?? "").trim();
      const archetype = String(row.archetype_uid ?? "").trim();
      if (uid && archetype) archetypeByVehicleUid.set(uid, archetype);
    }
  }
  return { archetypesByRegisterId, archetypeByVehicleUid };
}

export interface ModelBindingItem {
  id: string | null;
  systemOrKit: string;
  name: string;
}

export interface ModelBinding {
  modelId: string;
  via: "archetype_join" | "vehicle_archetype" | "catalogue";
}

/** The whole tokens a served field carries: whitespace-separated,
 * surrounding punctuation stripped, case folded. A hyphenated id
 * stands as one token. */
function fieldTokens(text: string): string[] {
  return text
    .split(/\s+/)
    .map((t) => t.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, "").toUpperCase())
    .filter(Boolean);
}

/** Resolve an item's model through the served joins, in their
 * standing order: the end item's archetype join, the vehicle row's
 * own archetype, then the catalogue's binding from the item's
 * served system and name. Only a model standing in the catalogue
 * binds. Returns null where no join names a standing model. */
export function resolveItemModelBinding(
  item: ModelBindingItem,
  join: VehicleStateModelJoin,
  catalogueModelIds: readonly string[],
): ModelBinding | null {
  const catalogue = new Set(catalogueModelIds);
  const id = (item.id ?? "").trim();
  if (id) {
    const joined = join.archetypesByRegisterId.get(id);
    if (joined) {
      for (const archetype of joined) {
        if (catalogue.has(archetype)) return { modelId: archetype, via: "archetype_join" };
      }
    }
    const ownArchetype = join.archetypeByVehicleUid.get(id);
    if (ownArchetype && catalogue.has(ownArchetype)) {
      return { modelId: ownArchetype, via: "vehicle_archetype" };
    }
  }
  const fields = [item.systemOrKit, item.name];
  let best: string | null = null;
  for (const field of fields) {
    const tokens = new Set(fieldTokens(field));
    for (const modelId of catalogueModelIds) {
      if (tokens.has(modelId.toUpperCase()) && (best === null || modelId.length > best.length)) {
        best = modelId;
      }
    }
    if (best !== null) break;
  }
  return best !== null ? { modelId: best, via: "catalogue" } : null;
}
