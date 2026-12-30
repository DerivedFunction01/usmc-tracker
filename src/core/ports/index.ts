/** Headless ports barrel (G1 zero-SQL boundary for views and themes). */
export { useStoreVersion, initStore, useInitStore } from "./store/useStoreSubscription";
export { useHashRoute, type HashRoutePort } from "./store/useHashRoute";
export {
  useHoldBoard,
  type HoldBoardPort,
  type ShortfallResult,
  type BoardResult,
} from "./sessions/useHoldBoard";
export {
  useLocationTree,
  type LocationTreeNode,
  type LocationTreePort,
} from "./find/useLocationTree";
export { usePlateDetail, type PlateDetailPort } from "./media/usePlateDetail";
export {
  useDocuments,
  type DocumentsPort,
  type AnchoredProcedure,
  type DocumentSearchHit,
} from "./documents/useDocuments";
export {
  useCountSession,
  VARIANCE_REASON_CODES,
  VARIANCE_REASON_LABELS,
  type CountSessionPort,
  type CloseAccounting,
  type CountLineStanding,
  type CycleScopeStanding,
  type LineActResult,
  type CloseSummary,
  type SessionClosePacket,
  type SessionScope,
  type VarianceReasonCode,
} from "./sessions/useCountSession";
export { useIdentify, type IdentifyPort } from "./find/useIdentify";
export { useRecordsExport, type RecordsExportPort } from "./find/useRecordsExport";
export { usePacks, type PacksPort } from "./packs/usePacks";
export { useSettings, type SettingsPort } from "./settings/useSettings";
export {
  itemMatchesSearch,
  useRegister,
  type RegisterOptions,
  type RegisterPort,
} from "./find/useRegister";
export {
  useAnalytics,
  isDamagedCondition,
  type AnalyticsPort,
  type AnalyticsItemRow,
  type AnalyticsShortfallRow,
  type AnalyticsFacetOption,
} from "./find/useAnalytics";
export {
  useSpatialOverlay,
  entityKey,
  type SpatialOverlayPort,
  type SpatialEntity,
  type SpatialRole,
  type SpatialEdge,
  type SceneBinding,
} from "./spatial/useSpatialOverlay";
export {
  useSpatialModels,
  type SpatialModelsPayload,
  type StateSyncEnvelope,
  type DriveAnchor,
  type ReadOnlyStatusOverlay,
  type LayoutAssertion,
} from "./spatial/useSpatialModels";
export {
  useSpatialPlacement,
  PLACE_LAYERS,
  snapTargetsForFamily,
  type SpatialPlacementPort,
  type PlacementWithValidity,
  type PlaceLayer,
  type SnapTarget,
} from "./spatial/useSpatialPlacement";
export { useModelIdentity, type ModelIdentityPort } from "./spatial/useModelIdentity";
export { useItemModel, type ItemModelPort, type ModelBinding } from "./spatial/useItemModel";
export {
  useGroupedFamilies,
  type GroupedFamiliesPort,
  type Q5FamilyRecord,
  type Q5InstanceRow,
} from "./spatial/useGroupedFamilies";
export {
  useMediaMappings,
  type MediaMappingsPort,
  type MediaAssetKind,
  type MediaAssetExt,
  type MediaEntityKind,
  type ManualPageMeta,
  type PdfTextLayer,
  type PdfTextSpan,
  type MediaAssetRecord,
  type MediaMappingRecord,
  type MediaRelation,
  type NormalizedRegion,
  type CoverageGapRow,
} from "./media/useMediaMappings";
export {
  useTriageInbox,
  useFsmaoPacket,
  useCustodyAndTurnover,
  useChecklistExecutions,
  useChecklistTemplates,
  useItemCustodyEvents,
  useItemEvidence,
  useItemMovements,
  useContainerSealStanding,
  useKitSplits,
  useLifecycleActs,
  useLocationLevels,
  useShortfallEvidence,
  useDecisionActs,
  useRequisitions,
  requisitionNextStates,
  useDowntime,
  DOWNTIME_SEVERITY_LABELS,
  usePrintStudio,
  useProgrammeExposure,
  useQueueResolutions,
  generateQrSvg,
  exportWaveADeltasJson,
  importWaveADeltasJson,
  type TriageInboxPort,
  type FsmaoPacketPort,
  type CustodyAndTurnoverPort,
  type CustodyItemOption,
  type ItemCustodyEventsPort,
  type ItemMovementsPort,
  type LifecycleActsPort,
  type QueueResolutionsPort,
  type DecisionActsPort,
  type RequisitionsPort,
  type ChecklistExecutionsPort,
  type ChecklistTemplateStanding,
  type DowntimePort,
  type PrintStudioPort,
  type PrintLocationOption,
  type ShadowBoardItem,
  type ActiveLoanerRow,
  type CustodyEventKind,
  type CustodyEventRecord,
  type DowntimeBackfitProposal,
  type DowntimeClosingStanding,
  type DowntimePeriodRecord,
  type DowntimeRegisterLine,
  type DowntimeReservedRange,
  type DowntimeSeverity,
  type LifecycleActKind,
  type LifecycleActRecord,
  type LocationMovementRecord,
  type DecisionActKind,
  type DecisionActRecord,
  type RequisitionPipelineState,
  type RequisitionRecord,
  type FsmaoPacketData,
  type LoanerUrgencyBand,
  type PrintableLabelSpec,
  type TriageDecisionRecord,
  type TriageQueueItem,
  type TriageQueueSummary,
  type TriageStatus,
  type TurnoverDiff,
  type TurnoverSnapshotRecord,
  type WaveADeltaBundle,
} from "./waveA/waveAPort";
export type { HolderStanding } from "./waveA/useCustodyAndTurnover";
export type { HorizonEntry } from "../domain/horizonTimeline";
export { naturalCompare } from "../utils/naturalCompare";
export type { Row } from "../db";
export type { DowntimePacket, KitSplitSummary, LocationLevel, RecordsExportRow } from "../queries";
export type { ViewKey, ParsedRoute } from "../routing";
export { foldSeedForHash, readinessSeedForHash, locateLanding, type LocateLanding, type RegisterFoldSeed } from "../routing";
export { buildLocateRoute, type LocateRoute } from "../domain/locateRoute";
export { isPackManifestEntryName, parsePackManifest, readAndHashZip, verifySpatialZipManifest, type VerifiedZipPack, type SpatialZipIntakeResult } from "./packs/useZipPack";
