// OH-01 Bound Substrate Interface: StructureFamilyV1 (structure_catalog_v1.json)
// Layer: models (leaf package, zero runtime imports)
// Scope: 35 parametric families, 40 sizing_variants, 15 finish_variants

export type StructureFamilyStatus = "tracked_oh06" | "context_only" | "new_missing";

export type FinishCategory = "functional_safety" | "shop_finish";

export interface FinishColorTokensV1 {
  primary: string;
  secondary: string;
  accent: string;
  dusk_primary: string;
  stroke: string;
}

export interface FinishVariantV1 {
  finish_id: string;
  label: string;
  category: FinishCategory;
  material: string;
  standard_ref?: string;
  color_tokens: FinishColorTokensV1;
}

export interface DimensionsMetersV1 {
  width_m: number;
  depth_m: number;
  height_m: number;
}

export interface SizingVariantV1 {
  variant_id: string;
  label: string;
  dimensions_m: DimensionsMetersV1;
  parameters?: Record<string, string | number | boolean>;
  notes?: string;
}

export interface StructureFamilyV1 {
  family_id: string;
  group: string;
  label: string;
  status: StructureFamilyStatus;
  containment_class: string;
  dimensions_m: DimensionsMetersV1;
  clearance_m: Record<string, number>;
  parameters: Record<string, string | number | boolean | readonly (string | number)[]>;
  sizing_variants: SizingVariantV1[];
  finish_variants: string[];
  personas: string[];
  basis_tag: string;
  snap_class: string;
  overlay_default: boolean;
}

export interface StructureCatalogV1 {
  schema: "ops-structure-catalog-v1";
  schema_ref: "ops://schemas/structure-family/v1.json";
  title: string;
  source_spec: string;
  summary: {
    families_total: number;
    tracked_oh06: number;
    context_only: number;
    new_missing: number;
    sizing_variants_total: number;
    finish_variants_total: number;
  };
  finish_palette: FinishVariantV1[];
  families: StructureFamilyV1[];
}

export function isStructureCatalogV1(value: unknown): value is StructureCatalogV1 {
  if (!value || typeof value !== "object") return false;
  const r = value as Record<string, unknown>;
  return (
    r.schema === "ops-structure-catalog-v1" &&
    Array.isArray(r.finish_palette) &&
    Array.isArray(r.families)
  );
}
