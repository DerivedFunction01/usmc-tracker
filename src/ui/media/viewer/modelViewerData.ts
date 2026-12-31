/** Embedded-mesh data and viewer identity for the ModelViewer: the
 * mesh-pack hook, the viewer's prop and group-identity forms, and the
 * semantic vehicle fill rules, decomposed from ModelViewer.tsx along
 * its data seam. */
import { useMemo } from "react";
import primaryMeshesRaw from "virtual:embedded-meshes-primary";
import mtMeshesRaw from "virtual:embedded-meshes-mt";
import { useLazyPackData } from "../../../core/ports/facades/lazyPackData";
import type { Q5FamilyRecord } from "./zipHydrator";
import type { EmbeddedMesh, EmbeddedMeshPack } from "../viewerMath";

export type { EmbeddedMesh };

const EMPTY_MESH_PACK: EmbeddedMeshPack = {
  schema: "",
  zero_runtime_cdn: false,
  dimensional_claim: false,
  lod_0_3_fastener_ban_enforced: false,
  par12_obj_count: 0,
  model_count: 0,
  models: {},
};

/** The embedded mesh packs, resolved by carriage form: embedded
 * in the standalone builds, and on the hosted face fetched as the
 * split's data files on first use of a viewer surface (RP-308),
 * the packs standing empty until the files land. */
export function useEmbeddedMeshes(): {
  primary: EmbeddedMeshPack;
  secondary: EmbeddedMeshPack;
  modelList: EmbeddedMesh[];
} {
  const primary = useLazyPackData(
    primaryMeshesRaw as unknown as EmbeddedMeshPack,
    EMPTY_MESH_PACK,
  );
  const secondary = useLazyPackData(
    mtMeshesRaw as unknown as EmbeddedMeshPack,
    EMPTY_MESH_PACK,
  );
  const modelList = useMemo(() => Object.values(primary.models ?? {}), [primary]);
  return { primary, secondary, modelList };
}

export interface ModelViewerGroupIdentity {
  itemId: string;
  partNumber: string | null;
  nsn: string | null;
  name: string;
  locationId: string | null;
}

export interface ModelViewerProps {
  selectedModelId: string;
  onSelectModel: (id: string) => void;
  requestedPartName?: string | null;
  onClearRequestedPart?: () => void;
  onQ5FamiliesLoaded?: (families: Q5FamilyRecord[]) => void;
  polarity?: "light" | "dark" | "nvg";
  population?: string;
  /** OH-06 (MA-10): the register identity a mesh group carries, served
   * by the calling surface's port; a group the resolver does not know
   * reads as unbound on the face. */
  groupIdentity?: (groupName: string) => ModelViewerGroupIdentity | null;
  /** The record one act from a bound group's selection. */
  onGroupRecord?: (itemId: string) => void;
}

function amvToken(name: string): string {
  if (typeof document === "undefined") return "currentColor";
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "currentColor";
}

export function getSemanticVehicleFill(groupName: string, theme: string, fallback: string): string {
  const g = (groupName || "").toLowerCase();
  const isNvg = theme === "nvg";
  const isDark = theme === "dark";
  if (g.includes("tire") || (g.includes("wheel") && !g.includes("hub") && !g.includes("rim"))) {
    return amvToken(isNvg ? "--amv-tire-nvg" : isDark ? "--amv-tire-dark" : "--amv-tire-day");
  }
  if (g.includes("hub") || g.includes("rim") || g.includes("chassis") || g.includes("frame") || g.includes("bumper") || g.includes("shackle") || g.includes("bullbar") || g.includes("grille") || g.includes("winch") || g.includes("jack") || g.includes("lunette") || g.includes("outrigger")) {
    return amvToken(isNvg ? "--amv-chassis-nvg" : isDark ? "--amv-chassis-dark" : "--amv-chassis-day");
  }
  if (g.includes("glass") || g.includes("windshield")) {
    return amvToken(isNvg ? "--amv-glass-nvg" : isDark ? "--amv-glass-dark" : "--amv-glass-day");
  }
  if (g.includes("eng-") || g.includes("battery") || g.includes("cooling") || g.includes("intake") || g.includes("alt-belt")) {
    return amvToken(isNvg ? "--amv-frame-nvg" : isDark ? "--amv-frame-dark" : "--amv-frame-day");
  }
  if (g.includes("turret") || g.includes("shield") || g.includes("boom") || g.includes("gantry") || g.includes("hydraulic") || g.includes("recovery") || g.includes("bow") || g.includes("shelter") || g.includes("hvac") || g.includes("mast")) {
    return amvToken(isNvg ? "--amv-canvas-nvg" : isDark ? "--amv-canvas-dark" : "--amv-canvas-day");
  }
  if (g.includes("headlight")) {
    return amvToken(isNvg ? "--amv-light-nvg" : "--amv-light-std");
  }
  if (g.includes("hood") || g.includes("cab") || g.includes("body") || g.includes("fender") || g.includes("cargo") || g.includes("tailgate") || g.includes("bulkhead") || g.includes("spare") || g.includes("fording") || g.includes("mirror") || g.includes("armored") || g.includes("drawbar")) {
    return amvToken(isNvg ? "--amv-body-nvg" : isDark ? "--amv-body-dark" : "--amv-body-day");
  }
  return fallback;
}
