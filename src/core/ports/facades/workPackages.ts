/** Port facade for work packages (DV-036: the shell and views reach
 * core only through src/core/ports). The work-package schema and its
 * run rollup are defined in src/core/domain/workPackageSchema and
 * src/core/domain/workPackageRollup and surface to the UI through
 * this port. */
export * from "../../domain/workPackageSchema";
export * from "../../domain/workPackageRollup";
