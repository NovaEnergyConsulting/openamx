# Sprint 138 Requirements: V0.22 Integrated Acceptance and Closeout

## Document Status

Architect-prepared closeout packet. S133-S137 are ACCEPTED/CLOSED WITH
RECORDED RESIDUALS. This packet authorizes planning only; obtain separate
exact Product Owner authorization before source changes, full app builds,
verification, or closeout disposition.

## Goal

Establish integrated evidence that V0.22's exact `ts` fence, source-ordered
mixed-language static analysis, Bun runtime bridge, evaluation surfaces,
extension diagnostics, generated TypeScript, specification, and example work
together as documented. Record remaining limitations accurately and submit a
Builder closeout recommendation for separate Product Owner disposition.

## Inputs and Authority

- V0.22 master scope and S138 acceptance sequence:
  [`plan-openamxV22MasterSprintPlan.md`](../../plan-openamxV22MasterSprintPlan.md).
- S133 fence/AST contract and evidence:
  [`fence-contract.md`](../0133-v22-typescript-fence-and-ast-contract/fence-contract.md)
  and [`Builder evidence`](../0133-v22-typescript-fence-and-ast-contract/builder-evidence.md).
- S134 mixed-language contract and evidence:
  [`mixed-language-contract.md`](../0134-v22-mixed-language-type-analysis/mixed-language-contract.md)
  and [`Builder evidence`](../0134-v22-mixed-language-type-analysis/builder-evidence.md).
- S135 runtime contract and evidence:
  [`runtime-bridge-contract.md`](../0135-v22-bun-typescript-runtime-bridge/runtime-bridge-contract.md)
  and [`Builder evidence`](../0135-v22-bun-typescript-runtime-bridge/builder-evidence.md).
- S136 evaluation-surface/diagnostic acceptance and evidence:
  [`acceptance.md`](../0136-v22-evaluation-surfaces-editor-diagnostics/acceptance.md)
  and [`Builder evidence`](../0136-v22-evaluation-surfaces-editor-diagnostics/builder-evidence.md).
- S137 generation contract, accepted specification/example, and evidence:
  [`generation-contract.md`](../0137-v22-generated-typescript-spec-example/generation-contract.md),
  `docs/language-spec-v0.22.md`, `examples/17_TypeScript_Blocks.amx`, and
  [`Builder evidence`](../0137-v22-generated-typescript-spec-example/builder-evidence.md).
- Integrated scope and evidence matrix:
  [`integrated-matrix.md`](integrated-matrix.md).

## In Scope

- Reconcile the accepted S133-S137 contracts and verify the feature end to
  end without reopening accepted sprint decisions or rewriting raw evidence.
- Verify parser exact-fence behavior, AST locations, complete source-ordered
  analysis, type mappings, mutability, collision rules, unsupported syntax,
  and original-source diagnostics.
- Prove static failures anywhere in a document prevent all AMX/TS execution;
  prove runtime failures stop later blocks at the correct source location and
  preserve the documented no-rollback limitation.
- Verify AMX-to-TS reads, annotated TS outputs to later AMX/TS, permitted
  mutation, runtime value validation, immutable values, enum objects, records,
  arrays/nullables, and DateTime reassignment.
- Verify core/CLI run, HTML/report/data exports and desktop worker/job
  evaluation produce consistent supported values and diagnostics.
- Verify Node-hosted VS Code diagnostics are static-only, cover multiple
  diagnostic entries/files, preserve stale-clear ownership, keep nonmatching
  fences inert, and correctly analyze example 17 in the actual Extension
  Development Host.
- Resolve the S137 `adjusted` unknown diagnostic discrepancy by reproducing
  it in the configured extension context. Distinguish VS Code inferred-project
  `get_errors` noise from actual OpenAMX Extension Host diagnostics. If the
  extension itself reports a false diagnostic, treat it as an acceptance
  blocker; make no corrective source edit unless separately authorized.
- Strict-compile representative generated graphs, compare separately executed
  generated outputs with core evaluation, and probe runtime-validation parity
  for unsafe/cast values. Verify transpile/graph preparation never executes
  source or generated modules.
- Validate `docs/language-spec-v0.22.md` and example 17 against accepted
  behavior; verify historical V0.20 specification/example contracts and
  representative no-TS generated outputs remain unchanged.
- Verify TypeScript 5.9.3 and Bun behavior in development, isolated root CLI
  runtime, and desktop worker/package paths to the exact available and
  separately authorized level. Record OS/architecture evidence individually.
- Run focused parser/checker/runtime/CLI/desktop/extension/transpiler tests,
  root typecheck/build and applicable package checks; retain raw failures,
  retries, commands, outputs, and residuals.
- Submit a Builder recommendation and proposed residual list. Product Owner
  disposition remains separate and authoritative.

## Out of Scope

- Reopening or silently changing accepted S133-S137 language, checker,
  runtime, editor, or generation contracts.
- Broad feature expansion or complete TypeScript compatibility claims.
- Sandboxing, resource limits, capability restrictions, cancellation,
  transactional rollback, or safe execution of untrusted documents.
- Release creation/publication, deployment, distribution, public network
  access, app identity/version changes, or platform certification.
- Unapproved source fixes. Any newly discovered defect requiring a contract
  or implementation change is recorded and routed for Product Owner decision
  or a corrective sprint, not absorbed into closeout by default.

## Critical Preservation and Isolation Constraints

- Use a unique S138 artifact/evidence root. When running transpiler tests,
  explicitly set `OPENAMX_S123_ARTIFACT_ROOT` to a child of that root.
- Do not write to S123 or S127 artifact directories. S137's initial combined
  test run touched those paths, followed by an explicitly authorized recovery;
  they are protected historical evidence during S138.
- Record initial `git status --short --untracked-files=all`; preserve all
  unrelated worktree changes. Do not overwrite S133-S137 evidence, existing
  desktop/extension bundles, prior VSIX packages, release outputs, or accepted
  artifacts.
- Do not run full app/package commands that write to existing outputs until an
  isolated destination and explicit authorization are established.
- A successful build or Windows x64 test is not platform certification and
  grants no release authority.
