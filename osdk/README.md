<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/ssot — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-ssot-v1`
- **Display Name**: SSOT FSM DSL Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ssotFsmOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ssotFsmOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FsmDefinition` (PK: `entityId`) — A declarative Finite State Machine specification authored in the .ssot DSL, serving as the single source of truth for state logic.
- `FsmStateNode` (PK: `entityId`) — An individual state within an FSM definition, including entry/exit actions and transition targets.
- `FsmEvent` (PK: `entityId`) — An event declaration that triggers transitions between states in an FSM definition.
- `GeneratedArtifact` (PK: `entityId`) — A code artifact produced by the fsm-codegen crate from an .ssot definition, targeting a specific language or schema format.
- `LintDiagnostic` (PK: `entityId`) — A diagnostic message produced by the ssot-linter when validating an .ssot file for correctness and style.
- `DslCrate` (PK: `entityId`) — A Rust crate within the workspace that participates in the FSM DSL toolchain (parser, codegen, linter, or example).
