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
  description: "Common governed interface for cloud-itonami/app-itonami-madomori under ADR-2608130100 and ADR-0093.",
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

export const objMadomoriFacade = defineObject({
  apiName: "MadomoriFacade",
  displayName: "Façade",
  pluralDisplayName: "Façades",
  description: "A high-rise building façade segment with pane grid geometry and cleaning constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildingName: str(),
    floorCount: int(),
    paneColumns: int(),
    paneRows: int(),
    totalPaneArea: dbl(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoveragePath = defineObject({
  apiName: "CoveragePath",
  displayName: "Coverage Path",
  pluralDisplayName: "Coverage Paths",
  description: "A boustrophedon S-shape path over the pane grid with per-pane water and agent budget.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pathLengthMeters: dbl(),
    waterBudgetLiters: dbl(),
    agentBudgetMinutes: int(),
    coverageRatio: dbl(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWindEnvelope = defineObject({
  apiName: "WindEnvelope",
  displayName: "Wind/Sway Envelope",
  pluralDisplayName: "Wind/Sway Envelopes",
  description: "Wind speed and sway envelope constraints for safe cradle operation at altitude.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    maxWindSpeedMs: dbl(),
    maxSwayAngleDeg: dbl(),
    gustThresholdMs: dbl(),
    envelopeStatus: str(),
    lastEvaluated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdhesionState = defineObject({
  apiName: "AdhesionState",
  displayName: "Adhesion State",
  pluralDisplayName: "Adhesion States",
  description: "Cradle adhesion and vacuum state tracking for fall-risk mitigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vacuumPressurePa: dbl(),
    adhesionForceN: dbl(),
    isAdhered: bool(),
    slipThresholdN: dbl(),
    lastCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPostDispatch = defineObject({
  apiName: "SocialPostDispatch",
  displayName: "Social Post Dispatch",
  pluralDisplayName: "Social Post Dispatchs",
  description: "State machine for dispatching social media posts about completed cleaning operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    postState: str(),
    mediaUrl: str(),
    scheduledAt: ts(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterRecoveryRecord = defineObject({
  apiName: "WaterRecoveryRecord",
  displayName: "Water Recovery Record",
  pluralDisplayName: "Water Recovery Records",
  description: "Record of water recovery and recycling metrics from the cleaning operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recoveredLiters: dbl(),
    recoveryEfficiency: dbl(),
    contaminationLevel: str(),
    reusedForNextCycle: bool(),
    recoveryTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFacadeHasCoveragePath = defineLink({
  apiName: "facadeHasCoveragePath",
  one: {
    object: objMadomoriFacade,
    metadata: {
      apiName: "coveragePaths",
      displayName: "coveragePaths",
      pluralDisplayName: "coveragePaths",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoveragePath,
    metadata: {
      apiName: "parentFacade",
      displayName: "parentFacade",
      pluralDisplayName: "parentFacade",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFacadeHasWindEnvelope = defineLink({
  apiName: "facadeHasWindEnvelope",
  one: {
    object: objMadomoriFacade,
    metadata: {
      apiName: "windEnvelopes",
      displayName: "windEnvelopes",
      pluralDisplayName: "windEnvelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWindEnvelope,
    metadata: {
      apiName: "parentFacade",
      displayName: "parentFacade",
      pluralDisplayName: "parentFacade",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoveragePathTriggersAdhesionCheck = defineLink({
  apiName: "coveragePathTriggersAdhesionCheck",
  one: {
    object: objCoveragePath,
    metadata: {
      apiName: "adhesionStates",
      displayName: "adhesionStates",
      pluralDisplayName: "adhesionStates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdhesionState,
    metadata: {
      apiName: "sourcePath",
      displayName: "sourcePath",
      pluralDisplayName: "sourcePath",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoveragePathProducesSocialPost = defineLink({
  apiName: "coveragePathProducesSocialPost",
  one: {
    object: objCoveragePath,
    metadata: {
      apiName: "socialPosts",
      displayName: "socialPosts",
      pluralDisplayName: "socialPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPostDispatch,
    metadata: {
      apiName: "sourcePath",
      displayName: "sourcePath",
      pluralDisplayName: "sourcePath",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoveragePathYieldsWaterRecovery = defineLink({
  apiName: "coveragePathYieldsWaterRecovery",
  one: {
    object: objCoveragePath,
    metadata: {
      apiName: "waterRecoveryRecords",
      displayName: "waterRecoveryRecords",
      pluralDisplayName: "waterRecoveryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterRecoveryRecord,
    metadata: {
      apiName: "sourcePath",
      displayName: "sourcePath",
      pluralDisplayName: "sourcePath",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionGenerateBoustrophedonPath = defineCreateObjectAction({
  objectType: objCoveragePath,
  apiName: "generate-boustrophedon-path",
  displayName: "Generate Boustrophedon Path",
  description: "Generate an S-shape coverage path over the pane grid for a given façade.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pathLengthMeters: reqDbl(),
    waterBudgetLiters: reqDbl(),
    agentBudgetMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateWindSwayEnvelope = defineCreateObjectAction({
  objectType: objWindEnvelope,
  apiName: "evaluate-wind-sway-envelope",
  displayName: "Evaluate Wind/Sway Envelope",
  description: "Re-evaluate wind speed and sway constraints against current conditions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    maxWindSpeedMs: reqDbl(),
    maxSwayAngleDeg: reqDbl(),
    gustThresholdMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCradleAdhesion = defineCreateObjectAction({
  objectType: objAdhesionState,
  apiName: "verify-cradle-adhesion",
  displayName: "Verify Cradle Adhesion",
  description: "Run adhesion verification check and update vacuum and force readings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vacuumPressurePa: reqDbl(),
    adhesionForceN: reqDbl(),
    isAdhered: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchSocialPost = defineCreateObjectAction({
  objectType: objSocialPostDispatch,
  apiName: "dispatch-social-post",
  displayName: "Dispatch Social Post",
  description: "Advance the social post state machine from draft to queued or published.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    postState: reqStr(),
    mediaUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordWaterRecovery = defineCreateObjectAction({
  objectType: objWaterRecoveryRecord,
  apiName: "record-water-recovery",
  displayName: "Record Water Recovery",
  description: "Log water recovery metrics and efficiency for a completed cleaning cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recoveredLiters: reqDbl(),
    recoveryEfficiency: reqDbl(),
    contaminationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitKotobaDatomLog = defineCreateObjectAction({
  objectType: objMadomoriFacade,
  apiName: "emit-kotoba-datom-log",
  displayName: "Emit Kotoba Datom Log",
  description: "Emit EAVT Datom log entries to the Kotoba knowledge graph for provenance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildingName: reqStr(),
    floorCount: reqInt(),
    paneColumns: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
