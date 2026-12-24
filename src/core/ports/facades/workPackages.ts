/** Port facade for work packages (DV-036: the shell and views reach core
 * only through src/core/ports). The schema and its run rollup are defined in
 * src/core/domain/plan/workPackageSchema and src/core/domain/plan/workPackageRollup
 * and surface to the UI through this port. */
export * from "../../domain/plan/workPackageSchema";
export * from "../../domain/plan/workPackageRollup";
