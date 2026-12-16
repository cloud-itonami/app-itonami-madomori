export const REPO_FULL_NAME = "cloud-itonami/app-itonami-madomori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-madomori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.madomorifacaderobotics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMadomori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Madomori Façade Window-Cleaning Robotics Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for high-rise façade window-cleaning robotics covering coverage paths, wind/sway envelopes, adhesion states, water recovery, and social dispatch coordination." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "madomoriFacadeRoboticsToRepositoryAnchor",
    "fromObject": "MadomoriFacade",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "madomoriFacadeRoboticsToCanonicalParent",
    "fromObject": "MadomoriFacade",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/madomori-facade-robotics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MadomoriFacade": "entityId",
  "CoveragePath": "entityId",
  "WindEnvelope": "entityId",
  "AdhesionState": "entityId",
  "WaterRecoveryRecord": "entityId",
  "SocialPostDispatch": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "generate-boustrophedon-path": {
    "objectType": "CoveragePath",
    "primaryKey": "entityId"
  },
  "evaluate-wind-sway-envelope": {
    "objectType": "WindEnvelope",
    "primaryKey": "entityId"
  },
  "verify-cradle-adhesion": {
    "objectType": "AdhesionState",
    "primaryKey": "entityId"
  },
  "record-water-recovery": {
    "objectType": "WaterRecoveryRecord",
    "primaryKey": "entityId"
  },
  "dispatch-social-post": {
    "objectType": "SocialPostDispatch",
    "primaryKey": "entityId"
  },
  "emit-kotoba-datom-log": {
    "objectType": "MadomoriFacade",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
