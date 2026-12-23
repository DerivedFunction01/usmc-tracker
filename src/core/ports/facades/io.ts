/** Port facade for the IO catalog model (DV-036: the shell reaches
 * core only through src/core/ports). The IO catalog types and their
 * builders are defined in src/core/domain/ioTypes and surface to
 * the UI through this port. */
export * from "../../domain/ioTypes";
