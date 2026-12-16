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

export const objFsmDefinition = defineObject({
  apiName: "FsmDefinition",
  displayName: "FSM Definition",
  pluralDisplayName: "FSM Definitions",
  description: "A declarative Finite State Machine specification authored in the .ssot DSL, serving as the single source of truth for state logic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    name: str(),
    filePath: str(),
    stateCount: int(),
    eventCount: int(),
    lastModified: ts(),
    isLocked: bool(),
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

export const objFsmStateNode = defineObject({
  apiName: "FsmStateNode",
  displayName: "FSM State Node",
  pluralDisplayName: "FSM State Nodes",
  description: "An individual state within an FSM definition, including entry/exit actions and transition targets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stateName: str(),
    isInitial: bool(),
    isFinal: bool(),
    entryAction: str(),
    exitAction: str(),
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

export const objFsmEvent = defineObject({
  apiName: "FsmEvent",
  displayName: "FSM Event",
  pluralDisplayName: "FSM Events",
  description: "An event declaration that triggers transitions between states in an FSM definition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventName: str(),
    guardExpression: str(),
    priority: int(),
    isExternal: bool(),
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

export const objGeneratedArtifact = defineObject({
  apiName: "GeneratedArtifact",
  displayName: "Generated Code Artifact",
  pluralDisplayName: "Generated Code Artifacts",
  description: "A code artifact produced by the fsm-codegen crate from an .ssot definition, targeting a specific language or schema format.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetLanguage: str(),
    outputPath: str(),
    lineCount: int(),
    generatedAt: ts(),
    isStale: bool(),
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

export const objLintDiagnostic = defineObject({
  apiName: "LintDiagnostic",
  displayName: "Lint Diagnostic",
  pluralDisplayName: "Lint Diagnostics",
  description: "A diagnostic message produced by the ssot-linter when validating an .ssot file for correctness and style.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    severity: str(),
    message: str(),
    lineNumber: int(),
    columnNumber: int(),
    ruleCode: str(),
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

export const objDslCrate = defineObject({
  apiName: "DslCrate",
  displayName: "DSL Crate",
  pluralDisplayName: "DSL Crates",
  description: "A Rust crate within the workspace that participates in the FSM DSL toolchain (parser, codegen, linter, or example).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crateName: str(),
    crateRole: str(),
    sourceFileCount: int(),
    lastBuildAt: ts(),
    hasTests: bool(),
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

export const linkContainsStateNode = defineLink({
  apiName: "containsStateNode",
  one: {
    object: objFsmDefinition,
    metadata: {
      apiName: "stateNodes",
      displayName: "stateNodes",
      pluralDisplayName: "stateNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFsmStateNode,
    metadata: {
      apiName: "parentDefinition",
      displayName: "parentDefinition",
      pluralDisplayName: "parentDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContainsEvent = defineLink({
  apiName: "containsEvent",
  one: {
    object: objFsmDefinition,
    metadata: {
      apiName: "events",
      displayName: "events",
      pluralDisplayName: "events",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFsmEvent,
    metadata: {
      apiName: "parentDefinition",
      displayName: "parentDefinition",
      pluralDisplayName: "parentDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducesArtifact = defineLink({
  apiName: "producesArtifact",
  one: {
    object: objFsmDefinition,
    metadata: {
      apiName: "generatedArtifacts",
      displayName: "generatedArtifacts",
      pluralDisplayName: "generatedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeneratedArtifact,
    metadata: {
      apiName: "sourceDefinition",
      displayName: "sourceDefinition",
      pluralDisplayName: "sourceDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportsDiagnostic = defineLink({
  apiName: "reportsDiagnostic",
  one: {
    object: objFsmDefinition,
    metadata: {
      apiName: "diagnostics",
      displayName: "diagnostics",
      pluralDisplayName: "diagnostics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLintDiagnostic,
    metadata: {
      apiName: "sourceDefinition",
      displayName: "sourceDefinition",
      pluralDisplayName: "sourceDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOwnsCrate = defineLink({
  apiName: "ownsCrate",
  one: {
    object: objFsmDefinition,
    metadata: {
      apiName: "crates",
      displayName: "crates",
      pluralDisplayName: "crates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDslCrate,
    metadata: {
      apiName: "primaryDefinition",
      displayName: "primaryDefinition",
      pluralDisplayName: "primaryDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ssotFsmOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ssotFsmOntologyGovernedRecords",
      displayName: "ssotFsmOntologyGovernedRecords",
      pluralDisplayName: "ssotFsmOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFsmDefinition,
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
  apiName: "ssotFsmOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ssotFsmOntologyDomainItems",
      displayName: "ssotFsmOntologyDomainItems",
      pluralDisplayName: "ssotFsmOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFsmDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionValidateFsmDefinition = defineCreateObjectAction({
  objectType: objFsmDefinition,
  apiName: "validate-fsm-definition",
  displayName: "Validate FSM Definition",
  description: "Runs the ssot-linter against the .ssot file and creates LintDiagnostic records for any issues found.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    name: reqStr(),
    filePath: reqStr(),
    stateCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegenerateArtifact = defineCreateObjectAction({
  objectType: objGeneratedArtifact,
  apiName: "regenerate-artifact",
  displayName: "Regenerate Code Artifact",
  description: "Re-runs fsm-codegen for the specified target language and updates the artifact's generatedAt timestamp and isStale flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetLanguage: reqStr(),
    outputPath: reqStr(),
    lineCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLockFsmDefinition = defineCreateObjectAction({
  objectType: objFsmDefinition,
  apiName: "lock-fsm-definition",
  displayName: "Lock FSM Definition",
  description: "Sets isLocked to true to prevent further edits, typically used before code generation or release.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    name: reqStr(),
    filePath: reqStr(),
    stateCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteStateNode = defineCreateObjectAction({
  objectType: objFsmStateNode,
  apiName: "promote-state-node",
  displayName: "Promote State Node",
  description: "Marks a state node as the initial state by setting isInitial to true and clearing it on any existing initial state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stateName: reqStr(),
    isInitial: reqBool(),
    isFinal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagStaleArtifact = defineCreateObjectAction({
  objectType: objGeneratedArtifact,
  apiName: "flag-stale-artifact",
  displayName: "Flag Stale Artifact",
  description: "Sets isStale to true when the source .ssot definition has been modified since the last generation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetLanguage: reqStr(),
    outputPath: reqStr(),
    lineCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
