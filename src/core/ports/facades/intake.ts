/** Port facade for the intake and capture builds (DV-036: views reach
 * core only through src/core/ports). The transcription propose-and-
 * confirm loop, workbook diff intake, turnover snapshot, and spatial
 * zip intake are defined in src/core/domain/intake and surface to the
 * UI through this port. */
export * from "../../domain/intake/transcription";
export * from "../../domain/intake/workbookIntake";
export * from "../../domain/intake/turnover";
export * from "../../domain/intake/spatialZipIntake";
