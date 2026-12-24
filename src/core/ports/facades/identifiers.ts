/** Port facade for the domain identifier layer (DV-036: the shell
 * and views reach core only through src/core/ports). The identifier
 * recognizers and normalizers are defined in
 * src/core/domain/identifiers and surface to the UI through this
 * port. */
export * from "../../domain/identifiers";
