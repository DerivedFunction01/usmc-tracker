/** Port facade for the lazy pack-data layer (DV-036: the shell and
 * views reach core only through src/core/ports). The lazy data hooks
 * and loaders are defined in src/core/lazyPackData and surface to the
 * UI through this port. */
export * from "../../lazyPackData";
