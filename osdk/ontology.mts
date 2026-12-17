import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objBargeVoyage = defineObject({
  apiName: "BargeVoyage",
  displayName: "Barge Voyage",
  pluralDisplayName: "Barge Voyages",
  description: "A scheduled or completed inland-waterway freight voyage operated by a barge or towboat along a river or canal route.",
  primaryKeyPropertyApiName: "voyageId",
  titlePropertyApiName: "voyageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    voyageId: str(),
    originWaterway: str(),
    destinationWaterway: str(),
    departureTimestamp: ts(),
    arrivalTimestamp: ts(),
    cargoWeightTonnes: dbl(),
    voyageStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCargoManifest = defineObject({
  apiName: "CargoManifest",
  displayName: "Cargo Manifest",
  pluralDisplayName: "Cargo Manifests",
  description: "A detailed manifest of goods loaded onto a barge voyage, including commodity classification and handling requirements.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    commodityCode: str(),
    hazardousMaterialFlag: bool(),
    totalWeightTonnes: dbl(),
    manifestTimestamp: ts(),
    handlingInstructions: str(),
    voyageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDockSchedule = defineObject({
  apiName: "DockSchedule",
  displayName: "Dock Schedule",
  pluralDisplayName: "Dock Schedules",
  description: "A scheduled dock or lock slot allocation for a barge or towboat at a waterway terminal or lock station.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    dockStationId: str(),
    slotStartTimestamp: ts(),
    slotEndTimestamp: ts(),
    queuePosition: int(),
    slotConfirmed: bool(),
    voyageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVesselMaintenanceRecord = defineObject({
  apiName: "VesselMaintenanceRecord",
  displayName: "Vessel Maintenance Record",
  pluralDisplayName: "Vessel Maintenance Records",
  description: "A maintenance or repair work order for a barge, towboat, or canal cargo vessel, including contractor assignment.",
  primaryKeyPropertyApiName: "maintenanceId",
  titlePropertyApiName: "maintenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    maintenanceId: str(),
    vesselId: str(),
    maintenanceType: str(),
    contractorId: str(),
    estimatedCostEur: dbl(),
    completionTimestamp: ts(),
    voyageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiverWorthinessFlag = defineObject({
  apiName: "RiverWorthinessFlag",
  displayName: "River Worthiness Flag",
  pluralDisplayName: "River Worthiness Flags",
  description: "A safety or cargo-safety concern flag raised against a voyage, vessel, or waterway segment.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    severityLevel: int(),
    flagReason: str(),
    flagTimestamp: ts(),
    resolved: bool(),
    reporterId: str(),
    voyageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterwaySegment = defineObject({
  apiName: "WaterwaySegment",
  displayName: "Waterway Segment",
  pluralDisplayName: "Waterway Segments",
  description: "A defined stretch of river, canal, or lock system used for inland freight routing and scheduling.",
  primaryKeyPropertyApiName: "segmentId",
  titlePropertyApiName: "segmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    segmentId: str(),
    segmentName: str(),
    lengthKm: dbl(),
    maxDraftMeters: dbl(),
    lockCount: int(),
    navigationStatus: str(),
    voyageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVoyageCarriesManifest = defineLink({
  apiName: "voyageCarriesManifest",
  one: {
    object: objBargeVoyage,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCargoManifest,
    metadata: {
      apiName: "voyages",
      displayName: "voyages",
      pluralDisplayName: "voyages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "voyageId",
});

export const linkVoyageUsesDockSlot = defineLink({
  apiName: "voyageUsesDockSlot",
  one: {
    object: objBargeVoyage,
    metadata: {
      apiName: "dockSchedules",
      displayName: "dockSchedules",
      pluralDisplayName: "dockSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDockSchedule,
    metadata: {
      apiName: "voyages",
      displayName: "voyages",
      pluralDisplayName: "voyages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "voyageId",
});

export const linkVesselHasMaintenance = defineLink({
  apiName: "vesselHasMaintenance",
  one: {
    object: objBargeVoyage,
    metadata: {
      apiName: "maintenanceRecords",
      displayName: "maintenanceRecords",
      pluralDisplayName: "maintenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselMaintenanceRecord,
    metadata: {
      apiName: "voyages",
      displayName: "voyages",
      pluralDisplayName: "voyages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "voyageId",
});

export const linkVoyageTriggersSafetyFlag = defineLink({
  apiName: "voyageTriggersSafetyFlag",
  one: {
    object: objBargeVoyage,
    metadata: {
      apiName: "safetyFlags",
      displayName: "safetyFlags",
      pluralDisplayName: "safetyFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiverWorthinessFlag,
    metadata: {
      apiName: "voyages",
      displayName: "voyages",
      pluralDisplayName: "voyages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "voyageId",
});

export const linkVoyageTraversesSegment = defineLink({
  apiName: "voyageTraversesSegment",
  one: {
    object: objBargeVoyage,
    metadata: {
      apiName: "waterwaySegments",
      displayName: "waterwaySegments",
      pluralDisplayName: "waterwaySegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterwaySegment,
    metadata: {
      apiName: "voyages",
      displayName: "voyages",
      pluralDisplayName: "voyages",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "voyageId",
});

export const actionFileCargoManifest = defineCreateObjectAction({
  objectType: objCargoManifest,
  apiName: "file-cargo-manifest",
  displayName: "File Cargo Manifest",
  description: "Creates or updates a cargo manifest record associated with a barge voyage, validating commodity codes and hazardous-material declarations.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    commodityCode: reqStr(),
    hazardousMaterialFlag: reqBool(),
    totalWeightTonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBookDockSlot = defineCreateObjectAction({
  objectType: objDockSchedule,
  apiName: "book-dock-slot",
  displayName: "Book Dock Slot",
  description: "Reserves a dock or lock slot for a scheduled voyage at a specified terminal, checking queue position and confirming availability.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    dockStationId: reqStr(),
    slotStartTimestamp: reqTs(),
    slotEndTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseRiverWorthinessFlag = defineCreateObjectAction({
  objectType: objRiverWorthinessFlag,
  apiName: "raise-river-worthiness-flag",
  displayName: "Raise River Worthiness Flag",
  description: "Flags a safety or cargo-safety concern against a voyage or waterway segment, assigning severity and initiating review workflow.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severityLevel: reqInt(),
    flagReason: reqStr(),
    flagTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteVesselMaintenance = defineCreateObjectAction({
  objectType: objVesselMaintenanceRecord,
  apiName: "complete-vessel-maintenance",
  displayName: "Complete Vessel Maintenance",
  description: "Marks a maintenance work order as completed, recording the completion timestamp and actual cost against the estimate.",
  status: "active",
  parameterConfiguration: {
    maintenanceId: reqStr(),
    vesselId: reqStr(),
    maintenanceType: reqStr(),
    contractorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateWaterwayNavigationStatus = defineCreateObjectAction({
  objectType: objWaterwaySegment,
  apiName: "update-waterway-navigation-status",
  displayName: "Update Waterway Navigation Status",
  description: "Changes the navigability status of a waterway segment to open, restricted, or closed based on hydrological or operational conditions.",
  status: "active",
  parameterConfiguration: {
    segmentId: reqStr(),
    segmentName: reqStr(),
    lengthKm: reqDbl(),
    maxDraftMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
