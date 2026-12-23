// OH-01 Bound Substrate Interface: StructureFamily (structure_catalog.json)
// Layer: models (leaf package, zero runtime imports)
// Scope: 35 parametric families, 40 sizing_variants, 15 finish_variants

export type StructureFamilyStatus = "tracked_oh06" | "context_only" | "new_missing";

export type FinishCategory = "functional_safety" | "shop_finish";

export interface FinishColorTokens {
  primary: string;
  secondary: string;
  accent: string;
  dusk_primary: string;
  stroke: string;
}

export interface FinishVariant {
  finish_id: string;
  label: string;
  category: FinishCategory;
  material: string;
  standard_ref?: string;
  color_tokens: FinishColorTokens;
}

export interface DimensionsMeters {
  width_m: number;
  depth_m: number;
  height_m: number;
}

export interface SizingVariant {
  variant_id: string;
  label: string;
  dimensions_m: DimensionsMeters;
  parameters?: Record<string, string | number | boolean>;
  notes?: string;
}

export interface StructureFamily {
  family_id: string;
  group: string;
  label: string;
  status: StructureFamilyStatus;
  containment_class: string;
  dimensions_m: DimensionsMeters;
  clearance_m: Record<string, number>;
  parameters: Record<string, string | number | boolean | readonly (string | number)[]>;
  sizing_variants: SizingVariant[];
  finish_variants: string[];
  personas: string[];
  basis_tag: string;
  snap_class: string;
  overlay_default: boolean;
}

export interface StructureCatalog {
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
  finish_palette: FinishVariant[];
  families: StructureFamily[];
}

export function isStructureCatalog(value: unknown): value is StructureCatalog {
  if (!value || typeof value !== "object") return false;
  const r = value as Record<string, unknown>;
  return (
    r.schema === "ops-structure-catalog-v1" &&
    Array.isArray(r.finish_palette) &&
    Array.isArray(r.families)
  );
}
