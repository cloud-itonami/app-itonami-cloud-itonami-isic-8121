export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8121" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-812-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitybuildingcleaningops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8121" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Building Cleaning Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8121 general building-cleaning operations covering janitorial service orders, crew dispatch, robotics-assisted floor care, chemical handling, and compliance audit records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-building-cleaning-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CleaningServiceOrder": "entityId",
  "CleaningCrew": "entityId",
  "FloorCareRobot": "entityId",
  "ChemicalSupplyRecord": "entityId",
  "ComplianceAuditEntry": "entityId",
  "BuildingSite": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-cleaning-crew": {
    "objectType": "CleaningServiceOrder",
    "primaryKey": "entityId"
  },
  "deploy-floor-care-robot": {
    "objectType": "FloorCareRobot",
    "primaryKey": "entityId"
  },
  "restock-chemical-supplies": {
    "objectType": "ChemicalSupplyRecord",
    "primaryKey": "entityId"
  },
  "file-compliance-audit": {
    "objectType": "ComplianceAuditEntry",
    "primaryKey": "entityId"
  },
  "complete-service-order": {
    "objectType": "CleaningServiceOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
