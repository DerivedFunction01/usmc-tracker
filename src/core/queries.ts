/** Shared query forms over the served register data. One home
 * per query shape: a form the surfaces and the act layer both
 * need is written here once and imported, never copied. All SQL
 * reads for the headless ports live here (G1 zero-SQL views).
 * The forms stand split by family under queries/ (schema,
 * locations, plates, items, identify, sessions, programme,
 * exports); this module is the family's one import surface. */
export { naturalCompare } from "./utils/naturalCompare";
export { guardedExpr, tableColumns } from "./queries/schema";
export {
  countItems,
  countNoLocationTray,
  getLocationById,
  getLocationName,
  itemsInLocationSubtree,
  listLocations,
  listNoLocationTray,
} from "./queries/locations";
export {
  findFigureRowsByIdentifier,
  getPlateById,
  listPlateCalloutIndex,
  listPlateCalloutRows,
  listPlateCallouts,
  listPlateIdsWithImages,
  listPlateParts,
  listPlatesWithCalloutCounts,
} from "./queries/plates";
export {
  ensureConditionColumns,
  getItemById,
  getItemCondition,
  getItemContainment,
  hasConditionColumns,
  listAllItems,
  listAllShortfalls,
  listAssetMappings,
  listItemHistory,
  listItemPhotos,
  listItemsBySystem,
  listPlatesForItem,
  listSystems,
  setItemCondition,
} from "./queries/items";
export { searchIdentifyCandidates } from "./queries/identify";
export {
  countAdjustmentsForSession,
  deriveCountLineStates,
  findOpenSessionForLocation,
  getCountPolicy,
  getCountSessionById,
  listCountAdjustments,
  listCountLineActs,
  listCountLines,
  listCountSessions,
  listLocationScopes,
  listRegisterItemOptions,
} from "./queries/sessions";
export type { CountLineStanding } from "./queries/sessions";
export {
  deriveCycleProgramme,
  deriveKitSplits,
  deriveLocationLevels,
  getProgrammeExposureSummary,
  listKits,
  listRequisitions,
} from "./queries/programme";
export type { CycleScopeStanding, KitSplitSummary, LocationLevel, LocationLevelStanding } from "./queries/programme";
export { deriveContainerSealStanding } from "./queries/containerSeal";
export type { ContainerSealStanding } from "./queries/containerSeal";
export { deriveDowntimePacket, listRecordsForExport } from "./queries/exports";
export type { DowntimePacket, RecordsExportRow } from "./queries/exports";
export {
  addKitMember,
  createRegisterItem,
  createRegisterKit,
  createRegisterLocation,
  updateRegisterItem,
} from "./queries/registerRecords";
export {
  deriveShortfallEvidence,
  listItemEvidenceAttachments,
} from "./queries/evidence";
export type { EvidenceAttachment, ShortfallEvidence } from "./queries/evidence";
