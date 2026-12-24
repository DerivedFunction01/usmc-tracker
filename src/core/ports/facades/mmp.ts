/** Port facade for the MMP schema (DV-036: the shell and views reach
 * core only through src/core/ports). The MMP task schema, its calendar
 * and delimited forms, and its download act are defined in
 * src/core/domain/plan/mmpSchema and surface to the UI through this port. */
export * from "../../domain/plan/mmpSchema";
