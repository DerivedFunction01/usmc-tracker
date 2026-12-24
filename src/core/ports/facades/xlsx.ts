/** Port facade for the spreadsheet writer (DV-036: the shell and views
 * reach core only through src/core/ports). The xlsx writer and its
 * download acts are defined in src/core/domain/xlsx/xlsxWriter and surface
 * to the UI through this port. */
export * from "../../domain/xlsx/xlsxWriter";
