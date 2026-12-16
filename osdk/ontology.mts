import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMadomoriFacade = defineObject({
  apiName: "MadomoriFacade",
  displayName: "Façade Structure",
  pluralDisplayName: "Façade Structures",
  description: "A high-rise building façade segment targeted for autonomous window-cleaning operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildingName: str(),
    floorCount: int(),
    surfaceAreaSquareMeters: dbl(),
    commissionedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoveragePath = defineObject({
  apiName: "CoveragePath",
  displayName: "Coverage Path",
  pluralDisplayName: "Coverage Paths",
  description: "A boustrophedon (ox-plowing) path pattern for systematic façade cleaning coverage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pathAlgorithm: str(),
    totalLengthMeters: dbl(),
    segmentCount: int(),
    generatedAt: ts(),
    isOptimized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWindEnvelope = defineObject({
  apiName: "WindEnvelope",
  displayName: "Wind/Sway Envelope",
  pluralDisplayName: "Wind/Sway Envelopes",
  description: "Environmental wind and structural sway constraints bounding safe cradle operation on a façade.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    maxWindSpeedMps: dbl(),
    maxSwayAngleDegrees: dbl(),
    gustThresholdKph: dbl(),
    measuredAt: ts(),
    isWithinEnvelope: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdhesionState = defineObject({
  apiName: "AdhesionState",
  displayName: "Adhesion State",
  pluralDisplayName: "Adhesion States",
  description: "Cradle-to-façade adhesion verification state ensuring safe attachment during operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adhesionForceNewtons: dbl(),
    vacuumPressurePa: dbl(),
    verifiedAt: ts(),
    isAdhered: bool(),
    cradleId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterRecoveryRecord = defineObject({
  apiName: "WaterRecoveryRecord",
  displayName: "Water Recovery Record",
  pluralDisplayName: "Water Recovery Records",
  description: "Record of recovered cleaning water and runoff management during façade operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recoveredLiters: dbl(),
    runoffLiters: dbl(),
    recoveryEfficiencyPercent: dbl(),
    recordedAt: ts(),
    isRecycled: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPostDispatch = defineObject({
  apiName: "SocialPostDispatch",
  displayName: "Social Post Dispatch",
  pluralDisplayName: "Social Post Dispatchs",
  description: "Social media post dispatch record for public communication of façade cleaning operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    platform: str(),
    postContent: str(),
    dispatchedAt: ts(),
    isPublished: bool(),
    engagementScore: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkCoveragePathConstrainedByWindEnvelope = defineLink({
  apiName: "coveragePathConstrainedByWindEnvelope",
  one: {
    object: objCoveragePath,
    metadata: {
      apiName: "constrainingWindEnvelopes",
      displayName: "constrainingWindEnvelopes",
      pluralDisplayName: "constrainingWindEnvelopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWindEnvelope,
    metadata: {
      apiName: "constrainedPath",
      displayName: "constrainedPath",
      pluralDisplayName: "constrainedPath",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdhesionStateBelongsToFacade = defineLink({
  apiName: "adhesionStateBelongsToFacade",
  one: {
    object: objMadomoriFacade,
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
      apiName: "parentFacade",
      displayName: "parentFacade",
      pluralDisplayName: "parentFacade",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoveragePathProducesWaterRecovery = defineLink({
  apiName: "coveragePathProducesWaterRecovery",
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

export const linkToRepositoryAnchor = defineLink({
  apiName: "madomoriFacadeRoboticsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "madomoriFacadeRoboticsGovernedRecords",
      displayName: "madomoriFacadeRoboticsGovernedRecords",
      pluralDisplayName: "madomoriFacadeRoboticsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMadomoriFacade,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "madomoriFacadeRoboticsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "madomoriFacadeRoboticsDomainItems",
      displayName: "madomoriFacadeRoboticsDomainItems",
      pluralDisplayName: "madomoriFacadeRoboticsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMadomoriFacade,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionGenerateBoustrophedonPath = defineCreateObjectAction({
  objectType: objCoveragePath,
  apiName: "generate-boustrophedon-path",
  displayName: "Generate Boustrophedon Path",
  description: "Generate an optimized boustrophedon coverage path for a façade segment, accounting for wind envelope constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pathAlgorithm: reqStr(),
    totalLengthMeters: reqDbl(),
    segmentCount: reqInt(),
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
  description: "Evaluate current wind and sway conditions against the safe operating envelope for cradle operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    maxWindSpeedMps: reqDbl(),
    maxSwayAngleDegrees: reqDbl(),
    gustThresholdKph: reqDbl(),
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
  description: "Verify and record the adhesion state of a cleaning cradle attached to the façade surface.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adhesionForceNewtons: reqDbl(),
    vacuumPressurePa: reqDbl(),
    verifiedAt: reqTs(),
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
  description: "Record the volume of water recovered and runoff during a façade cleaning operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recoveredLiters: reqDbl(),
    runoffLiters: reqDbl(),
    recoveryEfficiencyPercent: reqDbl(),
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
  description: "Dispatch a social media post communicating the status or completion of a façade cleaning operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    platform: reqStr(),
    postContent: reqStr(),
    dispatchedAt: reqTs(),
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
  description: "Emit a Kotoba EAVT Datom log entry recording the current state of a façade operation for provenance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildingName: reqStr(),
    floorCount: reqInt(),
    surfaceAreaSquareMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
