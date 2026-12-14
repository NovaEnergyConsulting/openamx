  shadowing and duplicate/conflict rules, entry-module behavior,
# Sprint 149 Requirements: V0.26 Langium Linking, Validation, and Typir Type System

## Document Status

Architect-prepared Sprint 149 packet. Sprint 148 is ACCEPTED/CLOSED WITH
RECORDED RESIDUALS. This packet authorizes planning only; obtain separate
exact Product Owner authorization and Builder code-gate approval before
production edits, dependency changes, tests/builds, network/cache activity, or
closeout. The selected runtime/package boundary is already qualified at the
S148 evidence scope.

## Goal

Move AMX module indexing, scopes/cross-reference linking, semantic validation,
and type inference/assignability onto Langium and Typir-Langium while keeping
OpenAMX's existing public checker/module contracts, import visibility and
order, diagnostics, module security policies, and user-visible type behavior.
Deliver a stable shared service contract for the later S150 runtime and S151
editor work.

## Authority and Inputs

- [V0.26 Master Sprint Plan](../../plan-openamxV26MasterSprintPlan.md),
  including the S148 closeout amendments and the approved S149 sequence.
- [Planning state](../../state.md), [planning decisions](../../decisions.md),
  [open questions](../../questions.md), and the current
  [Architect briefing](../../ARCHITECT_BRIEFING.md).
- [S148 Builder evidence](../0148-v26-langium-ast-complete-document-facade/builder-evidence.md)
  is authoritative for the generated AST/facade, package/runtime set, direct
  VS Code host evidence, baseline failures, and the ESM test-bundling path.
- Runtime packages already adopted: Langium 4.4.2, Langium CLI 4.4.1,
  Typir-Langium 0.3.4. Preserve the supported Node intersection
  `^22.23.2 || ^24.15.0 || >=26` and the S148-supported VS Code floor
  `^1.143.1` unless a separate Product Owner decision changes it.
- Existing `src/language/amx-module.ts` and
  `src/parser/langiumAdapter.ts` provide the S148 Langium parser/AST boundary.
  Existing `src/typechecker/checkDocument.ts` and
  `src/runtime/moduleLoader.ts` remain the behavioral authority for checking,
  module semantics, and filesystem security at entry.

## In Scope

- Extend Langium services with declaration indexing, AMX-aware scope
  computation, cross-reference linking, and document validation for the
  generated S148 AST.
- Integrate Typir-Langium for inference and assignability, including explicit
  AMX types/rules for named primitives, lists, nullable values, records,
  enums, dimensions/units, measurements, and existing built-in values.
- Preserve AMX import/export and re-export visibility/order, explicit imported
  names, shadowing and duplicate/conflict rules, entry-module behavior,
  forward references, cycles, and error isolation across unrelated modules.
- Preserve `checkDocument`, `checkingActivated`, `CheckedType`,
  `ModuleCheckContext`, `ModuleCheckResult`, and
  `checkDocumentWithRuntimePlan` contracts. Adapt Typir/Langium results to
  these public structures rather than exposing framework types through the
  existing public API.
- Map validation/linking/type errors to existing AMX error/diagnostic codes,
  messages, file identity, and original-document source locations, including
  imported modules and LF/CRLF.
- Preserve analysis limits, cancellation/termination behavior where present,
  source-order semantics, and file-root containment. Coordinate with
  `moduleLoader` without transferring filesystem authority to Langium's
  workspace/index services.
- Define and document the stable service boundary and S150/S151 entry
  criteria, including how loaded module text is represented as Langium
  documents and how existing callers obtain checked types/results.
- Run existing test files unchanged. Do not add, modify, or remove test files.

## Out of Scope

- Evaluator visitor/runtime migration, CLI/renderer/transpiler/formatter
  cutover, or changes to runtime values, I/O, serialization, or execution
  semantics. These belong to S150.
- VS Code provider replacement, LSP integration, signature help, semantic
  tokens, inlay hints, workspace symbols, folding, desktop RPC service
  adoption, or editor/help documentation. These belong to S151.
- Changes to YAML/front-matter, Markdown, fence framing, the public parser
  AST, or generated grammar unless a compatibility defect blocks S149; stop
  and request a narrow amendment if one is required.
- Changes to `src/runtime/moduleLoader.ts` filesystem canonicalization,
  containment, symlink rejection, cycle handling, project-root policy, or
  analysis limits. S149 may add a narrow adapter but may not relax or replace
  these policies.
- Any test-file changes, unrelated documentation/example repair, S148
  residual cleanup, release/version publication, deployment, distribution,
  certification, or broader platform claims.

## S148 Baseline and Residuals to Preserve

- Root `bun test`: 834 passing / 9 failing; all nine are inherited
  documentation/example failures against the S147 baseline categories.
- Desktop `bun run test`: guide/starter tests pass, while the RPC contract
  fails at the inherited V0.12 `AMX3002: Expected Number, got Status`
  assertion before graph assertions.
- Desktop `bun run test:ui`: fails before tests start because the configured
  Windows webServer command is not recognized.
- VS Code `bun run test`: 31 passing / 1 failing due to the Windows EBUSY
  temporary-workspace cleanup assertion. Keep the approved ESM provider-test
  bundling path; test source and pinned runner are unchanged.
- Preserve that VS Code 1.143.1 is the minimum directly tested host, not a
  proven earliest historical runtime floor. Do not reopen or reclassify any
  residual without direct evidence and separate disposition.

## Constraints

- No changes to any test file. Existing tests are verification inputs, not
  permission to edit assertions or fixtures.
- Keep `moduleLoader` as the source of truth for canonical file identity,
  containment, symlink policy, cycles, and limits. Langium indexes only
  documents admitted by that boundary; no workspace-wide scan or path
  disclosure is permitted.
- Preserve existing public APIs and AMX diagnostic identities. Do not silently
  substitute generic Langium diagnostics for existing `AmxError` contracts.
- Treat root 834/9 and the named desktop/VS Code failures as inherited
  baselines. Preserve raw first failures/retries and report new regressions
  separately.
- No release, publication, deployment, distribution, or platform
  certification authority follows from this packet.