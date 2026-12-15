export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5022" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-502-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.inlandfreightwatertransport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5022" as const;
export const ONTOLOGY_DISPLAY_NAME = "Inland Waterway Freight Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5022 inland freight water transport covering barge voyages, cargo manifests, dock scheduling, vessel maintenance, and river-worthiness safety governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/inland-freight-water-transport-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BargeVoyage": "voyageId",
  "CargoManifest": "manifestId",
  "DockSchedule": "scheduleId",
  "VesselMaintenanceRecord": "maintenanceId",
  "RiverWorthinessFlag": "flagId",
  "WaterwaySegment": "segmentId"
} as const;
export const ACTION_BINDINGS = {
  "file-cargo-manifest": {
    "objectType": "CargoManifest",
    "primaryKey": "manifestId"
  },
  "book-dock-slot": {
    "objectType": "DockSchedule",
    "primaryKey": "scheduleId"
  },
  "raise-river-worthiness-flag": {
    "objectType": "RiverWorthinessFlag",
    "primaryKey": "flagId"
  },
  "complete-vessel-maintenance": {
    "objectType": "VesselMaintenanceRecord",
    "primaryKey": "maintenanceId"
  },
  "update-waterway-navigation-status": {
    "objectType": "WaterwaySegment",
    "primaryKey": "segmentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
