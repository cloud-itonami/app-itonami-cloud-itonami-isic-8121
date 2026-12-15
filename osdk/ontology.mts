import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8121 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCleaningServiceOrder = defineObject({
  apiName: "CleaningServiceOrder",
  displayName: "Cleaning Service Order",
  pluralDisplayName: "Cleaning Service Orders",
  description: "A janitorial or floor-care service request for a building, scoped to ISIC 8121 activities such as vacuuming, mopping, floor scrubbing, and restroom cleaning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    buildingName: str(),
    serviceScope: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCleaningCrew = defineObject({
  apiName: "CleaningCrew",
  displayName: "Cleaning Crew",
  pluralDisplayName: "Cleaning Crews",
  description: "A team of qualified cleaning operators dispatched to perform janitorial and floor-care tasks at a building site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    crewSize: int(),
    certificationLevel: str(),
    active: bool(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFloorCareRobot = defineObject({
  apiName: "FloorCareRobot",
  displayName: "Floor Care Robot",
  pluralDisplayName: "Floor Care Robots",
  description: "A robotics unit used for autonomous or semi-autonomous floor scrubbing, vacuuming, or waxing operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotModel: str(),
    capabilityProfile: str(),
    batteryLevel: dbl(),
    lastMaintenance: ts(),
    operational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChemicalSupplyRecord = defineObject({
  apiName: "ChemicalSupplyRecord",
  displayName: "Chemical Supply Record",
  pluralDisplayName: "Chemical Supply Records",
  description: "A record of cleaning chemicals and consumables used or stocked for a building-cleaning operation, including safety data and access scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productCode: str(),
    productType: str(),
    quantityLiters: dbl(),
    hazardClass: str(),
    restockedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditEntry = defineObject({
  apiName: "ComplianceAuditEntry",
  displayName: "Compliance Audit Entry",
  pluralDisplayName: "Compliance Audit Entrys",
  description: "An immutable audit-ledger entry recording safety, chemical-handling, or labor-compliance verification for a cleaning operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditType: str(),
    finding: str(),
    severity: str(),
    auditedAt: ts(),
    auditorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildingSite = defineObject({
  apiName: "BuildingSite",
  displayName: "Building Site",
  pluralDisplayName: "Building Sites",
  description: "A physical building or facility where general cleaning operations are performed, with access-scope and floor-plan metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    floorAreaSquareMeters: dbl(),
    accessScope: str(),
    cleaningFrequency: str(),
    siteActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServiceOrderAssignedToCrew = defineLink({
  apiName: "serviceOrderAssignedToCrew",
  one: {
    object: objCleaningServiceOrder,
    metadata: {
      apiName: "assignedOrders",
      displayName: "assignedOrders",
      pluralDisplayName: "assignedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningCrew,
    metadata: {
      apiName: "assignedOrders",
      displayName: "assignedOrders",
      pluralDisplayName: "assignedOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceOrderAtBuildingSite = defineLink({
  apiName: "serviceOrderAtBuildingSite",
  one: {
    object: objCleaningServiceOrder,
    metadata: {
      apiName: "siteOrders",
      displayName: "siteOrders",
      pluralDisplayName: "siteOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildingSite,
    metadata: {
      apiName: "siteOrders",
      displayName: "siteOrders",
      pluralDisplayName: "siteOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotDeployedForService = defineLink({
  apiName: "robotDeployedForService",
  one: {
    object: objFloorCareRobot,
    metadata: {
      apiName: "deployedOrders",
      displayName: "deployedOrders",
      pluralDisplayName: "deployedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningServiceOrder,
    metadata: {
      apiName: "deployedOrders",
      displayName: "deployedOrders",
      pluralDisplayName: "deployedOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChemicalUsedInService = defineLink({
  apiName: "chemicalUsedInService",
  one: {
    object: objChemicalSupplyRecord,
    metadata: {
      apiName: "usedInOrders",
      displayName: "usedInOrders",
      pluralDisplayName: "usedInOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningServiceOrder,
    metadata: {
      apiName: "usedInOrders",
      displayName: "usedInOrders",
      pluralDisplayName: "usedInOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryForService = defineLink({
  apiName: "auditEntryForService",
  one: {
    object: objComplianceAuditEntry,
    metadata: {
      apiName: "auditedOrders",
      displayName: "auditedOrders",
      pluralDisplayName: "auditedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningServiceOrder,
    metadata: {
      apiName: "auditedOrders",
      displayName: "auditedOrders",
      pluralDisplayName: "auditedOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDispatchCleaningCrew = defineCreateObjectAction({
  objectType: objCleaningServiceOrder,
  apiName: "dispatch-cleaning-crew",
  displayName: "Dispatch Cleaning Crew",
  description: "Assign a qualified cleaning crew to a service order and transition its status to dispatched.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    buildingName: reqStr(),
    serviceScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployFloorCareRobot = defineCreateObjectAction({
  objectType: objFloorCareRobot,
  apiName: "deploy-floor-care-robot",
  displayName: "Deploy Floor Care Robot",
  description: "Deploy a floor-care robot to an active service order and verify operational readiness.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotModel: reqStr(),
    capabilityProfile: reqStr(),
    batteryLevel: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestockChemicalSupplies = defineCreateObjectAction({
  objectType: objChemicalSupplyRecord,
  apiName: "restock-chemical-supplies",
  displayName: "Restock Chemical Supplies",
  description: "Record a chemical supply restock event and update inventory levels and safety documentation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productCode: reqStr(),
    productType: reqStr(),
    quantityLiters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileComplianceAudit = defineCreateObjectAction({
  objectType: objComplianceAuditEntry,
  apiName: "file-compliance-audit",
  displayName: "File Compliance Audit",
  description: "Create an immutable audit-ledger entry for a cleaning operation covering safety or labor compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditType: reqStr(),
    finding: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteServiceOrder = defineCreateObjectAction({
  objectType: objCleaningServiceOrder,
  apiName: "complete-service-order",
  displayName: "Complete Service Order",
  description: "Mark a service order as completed, triggering final compliance verification and crew debrief.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    buildingName: reqStr(),
    serviceScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
