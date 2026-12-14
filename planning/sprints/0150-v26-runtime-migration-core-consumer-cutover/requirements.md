# Sprint 150 Requirements: V0.26 Runtime Migration and Core Consumer Cutover

## Document Status

Architect-prepared Sprint 150 packet. Sprint 149 is ACCEPTED/CLOSED WITH
RECORDED RESIDUALS. This packet authorizes planning only; obtain separate
exact Product Owner authorization and Builder code-gate approval before
production edits, verification, builds, dependency/cache changes, or
closeout. Sprint 151 editor/provider migration remains separate.

## Goal

Move OpenAMX statement and expression evaluation onto the generated Langium
AST, consuming the accepted S149 linking/type services, while preserving
current execution semantics and public parser/checker/evaluator contracts.
Cut the CLI, module evaluation, TypeScript bridge, report/rendering,
formatting, and transpilation paths over to the stable internal facade without
changing AMX language behavior or module/filesystem security.

## Authority and Inputs

- [V0.26 Master Sprint Plan](../../plan-openamxV26MasterSprintPlan.md), as
  amended for the S147-S149 outcomes and the S149 service boundary.
- [Planning state](../../state.md), [planning decisions](../../decisions.md),
  [open questions](../../questions.md), and the current
  [Architect briefing](../../ARCHITECT_BRIEFING.md).
- [S149 Builder evidence](../0149-v26-langium-linking-typir-type-system/builder-evidence.md)
  is authoritative for Langium document creation/linking, Typir adapter,
  public checker results, service entry criteria, exact baseline failures,
  and the S149 cache-inventory limitation.
- [S148 Builder evidence](../0148-v26-langium-ast-complete-document-facade/builder-evidence.md)
  remains authoritative for the generated grammar/facade, source metadata,
  runtime versions, and approved VS Code ESM test-bundling path.
- Selected packages remain Langium 4.4.2, Langium CLI 4.4.1, and
  Typir-Langium 0.3.4. Do not add/change packages or lockfiles without a
  narrow authorization amendment.
- `moduleLoader.ts` remains the sole authority for filesystem access,
  canonical module identity, containment, symlinks, import cycles/order,
  and module limits. Evaluation consumes only sources and Langium models
  admitted by that boundary.

## In Scope

- Migrate statement/expression runtime visitors to generated Langium AST
  models for executable blocks, preserving OpenAMX source-order execution,
  final environment values, errors, diagnostic codes, and original source
  locations.
- Reuse S149-linked in-memory module documents, visible-name linking, Typir
  types, and private `{ moduleIdentity, blockIndex, sourceStart }` metadata.
  Add a private runtime context/accessor if required; do not reparse/relink
  each module independently without a demonstrated need.
- Keep `evaluateDocument`, `evaluateDocumentEnvironment`,
  `evaluateExpression`, `evaluateStatements` (where public/consumed), and
  `loadEntryModule` public/consumer contracts stable. Keep Langium generated
  node types internal; expose no new framework types through public exports.
- Preserve function declarations/call frames/returns/fallthrough, records and
  enums, loops/conditionals/match, assignment/list mutation, dimensions,
  units/measurements, DateTime/Complex, built-ins, inputs/outputs, and runtime
  validation semantics.
- Preserve TypeScript fence visibility, transpilation, execution, output
  writeback, cloning/immutability, type validation, and diagnostics in
  `typescriptBridge.ts`.
- Preserve table/chart/diagram evaluation and emission ordering, document and
  statement indexes, imported diagrams, renderer substitutions, report
  preparation, output serialization, and CLI behavior.
- Route formatter and transpiler parsing/evaluation/type facts through the
  compatibility/service facade where their current direct AST/parser use
  would bypass the Langium path. Preserve formatting and generated output
  contracts.
- Preserve the `moduleLoader` filesystem/security policy exactly. Changes to
  its internal orchestration are allowed only to pass/reuse the new runtime
  context; no canonicalization, containment, symlink, cycle, import-order, or
  limit policy changes.
- Run existing test files unchanged, including full root and applicable
  desktop/VS Code suites/builds. Do not add, modify, or remove test files.
- Document the S150 runtime/service boundary and explicit S151 handoff
  criteria in Builder evidence.

## Out of Scope

- AMX syntax or runtime-semantic changes, new exports or serialization
  formats, or changes to accepted parser/checker/module contracts.
- VS Code provider replacement, Langium LSP integration, signature help,
  semantic tokens, inlay hints, workspace symbols, folding, desktop language
  service/RPC adoption, and editor/help documentation. S151 owns these.
- Changes to module filesystem/import security or arbitrary workspace
  discovery; those policies remain in `moduleLoader.ts`.
- Unrelated root documentation/example failures, desktop RPC assertion,
  Windows desktop UI server startup, or VS Code EBUSY cleanup repairs.
- Dependency/lockfile changes, release/version publication, deployment,
  distribution, certification, or broader platform claims without a separate
  approved amendment.

## S149 Baseline and Residuals to Preserve

- Root `bun test`: 834 passing / 9 failing / 6,146 assertions; the nine
  failures match the inherited documentation/example group. Compare S150
  outcomes to this exact baseline and preserve first failures/retries.
- Desktop `bun run test`: guide/starter checks pass, but the RPC contract
  fails at the inherited V0.12 `AMX3002: Expected Number, got Status`
  assertion before graph assertions.
- Desktop `bun run test:ui`: the configured Windows webServer command fails
  before test execution. Retain the failure as a residual unless separately
  amended.
- VS Code `bun run test`: 31 passing / 1 failing due to the inherited Windows
  EBUSY temporary-workspace cleanup assertion. Keep the S148 provider test
  bundling and pinned 1.143.1 runner unchanged.
- S149 did not capture pre-run inventories of ignored outputs/caches. Record
  a fresh S150 baseline before write-capable verification; do not claim
  retroactive S149 deltas.
- Preserve S149 focused 223/0 and root build pass as prior-sprint evidence;
  do not represent them as S150 results.

## Constraints

- No changes to any test file. Do not weaken assertions, change fixtures, or
  add tests to ease the migration.
- Existing public `OpenAmxDocument`, `StatementNode`, `V02ExpressionNode`,
  checker results, runtime-plan results, diagnostics, and CLI/output contracts
  remain stable.
- Langium ASTs/documents stay private to internal runtime/service adapters.
  Keep module identity/source metadata correct for imported modules and
  multiple executable blocks.
- Preserve source order and all existing runtime value/diagnostic semantics;
  stop and request a product decision if satisfying Langium requires behavior
  changes.
- Preserve S149's `vscode-extension/tsconfig.test.json` Typir declaration
  mappings and S148's ESM provider bundler/runner. Any test infrastructure
  change requires separate approval.
- Preserve S149's first failures/retries and cache/artifact limitations. No
  cleanup/restoration of generated output or caches without exact approval.
- No release, publication, deployment, distribution, or platform
  certification authority follows from this packet.