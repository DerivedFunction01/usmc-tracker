/** Headless ports barrel (G1 zero-SQL boundary for views and themes). */
export { useStoreVersion, useInitStore } from "./useStoreSubscription";
export { useHashRoute, type HashRoutePort } from "./useHashRoute";
export {
  useHoldBoard,
  type HoldBoardPort,
  type ShortfallResult,
  type BoardResult,
} from "./useHoldBoard";
export {
  useLocationTree,
  type LocationTreeNode,
  type LocationTreePort,
} from "./useLocationTree";
export { usePlateDetail, type PlateDetailPort } from "./usePlateDetail";
export {
  useCountSession,
  type CountSessionPort,
  type CloseSummary,
  type SessionScope,
} from "./useCountSession";
export { useIdentify, type IdentifyPort } from "./useIdentify";
export { useIntake, type IntakePort } from "./useIntake";
export { useTribunal, type TribunalPort } from "./useTribunal";
export { useCloseout, type CloseoutPort } from "./useCloseout";
export { useEvents, type EventsPort } from "./useEvents";
export { useGuardrails, type GuardrailsPort } from "./useGuardrails";
export { useBench, type BenchPort } from "./useBench";
export { useScan, type ScanPort } from "./useScan";
export { useTargets, type TargetsPort } from "./useTargets";
export { useMatrix, type MatrixPort } from "./useMatrix";
export { useAudit, type AuditPort } from "./useAudit";
export { useSolver, type SolverPort } from "./useSolver";
export { useLogicForm, type LogicFormPort } from "./useLogicForm";
export { usePacks, type PacksPort } from "./usePacks";
export { populationDisplayName } from "../packio";
export {
  useNavCounts,
  type NavExceptionCounts,
  type NavPopulation,
} from "./useNavCounts";
export {
  useRegister,
  type RegisterOptions,
  type RegisterPort,
} from "./useRegister";
export {
  useAnalytics,
  isDamagedCondition,
  type AnalyticsPort,
  type AnalyticsItemRow,
  type AnalyticsShortfallRow,
  type AnalyticsFacetOption,
} from "./useAnalytics";
export {
  useSpatialOverlay,
  entityKey,
  type SpatialOverlayPort,
  type SpatialEntity,
  type SpatialRole,
  type SpatialEdge,
  type SceneBinding,
} from "./useSpatialOverlay";
export {
  useSpatialModels,
  type SpatialModelsPayload,
  type StateSyncEnvelope,
  type DriveAnchor,
  type ReadOnlyStatusOverlay,
  type LayoutAssertion,
} from "./spatial/useSpatialModels";
export {
  useMediaMappings,
  type MediaMappingsPort,
  type MediaAssetRecord,
  type MediaMappingRecord,
  type MediaRelation,
  type NormalizedRegion,
  type CoverageGapRow,
} from "./useMediaMappings";
export {
  useTriageInbox,
  useFsmaoPacket,
  useCustodyAndTurnover,
  usePrintStudio,
  generateQrSvg,
  exportWaveADeltasJson,
  importWaveADeltasJson,
  type TriageInboxPort,
  type FsmaoPacketPort,
  type CustodyAndTurnoverPort,
  type CustodyItemOption,
  type PrintStudioPort,
  type PrintLocationOption,
  type ShadowBoardItem,
  type ActiveLoanerRow,
  type CustodyEventKind,
  type CustodyEventRecord,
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
} from "./waveAPort";
export { naturalCompare } from "../utils/naturalCompare";
export type { Row } from "../db";
export type { ViewKey, ParsedRoute } from "../routing";
