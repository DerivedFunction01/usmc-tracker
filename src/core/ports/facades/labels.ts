/** Port facade for the domain label layer (DV-036: the shell and views
 * reach core only through src/core/ports). The served label functions
 * and constants are defined in src/core/domain/labels/humanLabels and surface
 * to the UI through this port. */
export * from "../../domain/labels/humanLabels";
