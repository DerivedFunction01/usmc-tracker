/** RP-397: the port serving the Register inspector's item-to-model
 * binding. The derivation stands in the domain
 * (domain/spatial/modelBinding); this port supplies its served
 * inputs: the mounted pack's vehicle-state payload (its register
 * join and vehicle archetypes) and the mesh catalogue's model ids
 * from both embedded mesh packs. The binding resolves through
 * those served joins in place of id identity between the register
 * item and the catalogue. */
import { useMemo } from "react";
import vehicleStateRawByPack from "virtual:pack-vehicle-state";
import primaryMeshesRaw from "virtual:embedded-meshes-primary";
import mtMeshesRaw from "virtual:embedded-meshes-mt";
import { useLazyPackData } from "../../lazyPackData";
import { store } from "../../instance";
import { normalizePackKey } from "../../packIsolation";
import {
  resolveItemModelBinding,
  vehicleStateModelJoin,
  type ModelBinding,
  type ModelBindingItem,
} from "../../domain/spatial/modelBinding";
import { useStoreVersion } from "../store/useStoreSubscription";

export type { ModelBinding } from "../../domain/spatial/modelBinding";

export interface ItemModelPort {
  /** The model a served item's record binds to, or null where no
   * served join names a standing model for it. */
  bindingFor: (item: ModelBindingItem) => ModelBinding | null;
}

const EMPTY_VEHICLE_STATE_BY_PACK: Record<string, unknown> = {};
const EMPTY_MESH_PACK: Record<string, unknown> = {};

function catalogueModelIds(pack: Record<string, unknown>): string[] {
  const models = pack.models;
  if (!models || typeof models !== "object") return [];
  return Object.keys(models as Record<string, unknown>);
}

export function useItemModel(): ItemModelPort {
  const version = useStoreVersion();
  const vehicleStateByPack = useLazyPackData(
    (vehicleStateRawByPack ?? {}) as Record<string, unknown>,
    EMPTY_VEHICLE_STATE_BY_PACK,
  );
  const primaryMeshes = useLazyPackData(
    primaryMeshesRaw as unknown as Record<string, unknown>,
    EMPTY_MESH_PACK,
  );
  const secondaryMeshes = useLazyPackData(
    mtMeshesRaw as unknown as Record<string, unknown>,
    EMPTY_MESH_PACK,
  );
  return useMemo(() => {
    void version;
    const packKey = normalizePackKey(store.population);
    const join = vehicleStateModelJoin(packKey ? vehicleStateByPack[packKey] : null);
    const modelIds: string[] = [
      ...catalogueModelIds(primaryMeshes),
      ...catalogueModelIds(secondaryMeshes),
    ];
    return {
      bindingFor: (item: ModelBindingItem) =>
        resolveItemModelBinding(item, join, modelIds),
    };
  }, [version, vehicleStateByPack, primaryMeshes, secondaryMeshes]);
}
