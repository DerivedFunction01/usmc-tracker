/** Port facade for the parts-request packet builder (DV-036: the
 * shell and views reach core only through src/core/ports). The
 * builder is defined in src/core/domain/governance and surfaces to
 * the UI through this port. */
export * from "../../domain/governance/partsRequestPacket";
