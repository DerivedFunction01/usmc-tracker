/** Port facade for the checklist module (DV-036: the shell and views
 * reach core only through src/core/ports). The checklist template and
 * execution contracts are defined in src/core/domain/plan/checklistSchema
 * and surface to the UI through this port. */
export * from "../../domain/plan/checklistSchema";
