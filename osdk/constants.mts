export const REPO_FULL_NAME = "com-junkawasaki/ssot" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-ssot-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.ssotfsmontology" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiSsot" as const;
export const ONTOLOGY_DISPLAY_NAME = "SSOT FSM DSL Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing Finite State Machine definitions authored in the .ssot DSL, their parsed AST representations, generated code artifacts, and linting diagnostics." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "ssotFsmOntologyToRepositoryAnchor",
    "fromObject": "FsmDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "ssotFsmOntologyToCanonicalParent",
    "fromObject": "FsmDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/ssot-fsm-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FsmDefinition": "entityId",
  "FsmStateNode": "entityId",
  "FsmEvent": "entityId",
  "GeneratedArtifact": "entityId",
  "LintDiagnostic": "entityId",
  "DslCrate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-fsm-definition": {
    "objectType": "FsmDefinition",
    "primaryKey": "entityId"
  },
  "regenerate-artifact": {
    "objectType": "GeneratedArtifact",
    "primaryKey": "entityId"
  },
  "lock-fsm-definition": {
    "objectType": "FsmDefinition",
    "primaryKey": "entityId"
  },
  "promote-state-node": {
    "objectType": "FsmStateNode",
    "primaryKey": "entityId"
  },
  "flag-stale-artifact": {
    "objectType": "GeneratedArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
