# Sprint 136 Requirements: V0.22 Evaluation Surfaces and Editor Diagnostics

## Document Status

Architect-prepared sprint packet. Sprint 135 was ACCEPTED/CLOSED WITH
RECORDED RESIDUALS on 2026-11-29. This packet authorizes planning only;
obtain separate exact Product Owner authorization before implementation,
package builds, or verification.

## Goal

Make every supported evaluation surface use the S135 mixed-language runtime
contract consistently, and provide live TypeScript/output-contract
diagnostics in the Node-hosted VS Code extension without executing TypeScript
there. Preserve behavior for documents without exact `ts` fences and keep
ordinary TypeScript Markdown fences inert.

## Inputs and Authority

- V0.22 decisions and S136 sequence:
  [`plan-openamxV22MasterSprintPlan.md`](../../plan-openamxV22MasterSprintPlan.md).
- S135 accepted runtime bridge and residuals:
  [`S135 Builder evidence`](../0135-v22-bun-typescript-runtime-bridge/builder-evidence.md)
  and [`runtime bridge contract`](../0135-v22-bun-typescript-runtime-bridge/runtime-bridge-contract.md).
- S134 accepted mixed-language static contract:
  [`S134 mixed-language contract`](../0134-v22-mixed-language-type-analysis/mixed-language-contract.md).
- Core/CLI evaluation: `src/runtime/moduleLoader.ts`,
  `src/runtime/evaluateDocument.ts`, and `src/cli.ts`.
- Desktop evaluation: `desktop-app/src/bun/desktopService.ts`,
  `desktop-app/src/bun/jobWorker.ts`, and `desktop-app/electrobun.config.ts`.
- Extension analysis and diagnostics: `src/editor/moduleAnalysis.ts`,
  `vscode-extension/src/providers/moduleAnalysis.ts`,
  `vscode-extension/src/providers/diagnostics.ts`, and
  `vscode-extension/src/test/providers.host.ts`.
- Current extension bundling: `vscode-extension/esbuild.mjs` bundles the
  extension with only `vscode` external; `package-local.mjs` packages the
  generated extension bundle. Confirm the actual VSIX contents at S136.
- Detailed S136 surface/diagnostic contract:
  [`surface-contract.md`](surface-contract.md).

## In Scope

- Verify core evaluator entry points, root CLI run/render/report paths, and
  desktop run/preview/HTML/PDF/DOCX/data jobs use the shared S135 static
  analyzer and runtime bridge through the existing module-loading path.
- Add focused cross-surface fixtures proving AMX-to-TS reads, TS outputs,
  allowed mutation, runtime validation, source-ordered failures, and static
  preflight behavior are consistent at each evaluation surface.
- Exercise the actual packaged desktop application/worker path where
  authorized, not only a standalone generated worker bundle. Confirm the
  TypeScript compiler is available in the packaged Bun worker and that preview,
  report, run, and job error paths preserve useful source-located diagnostics.
- Extend Node-hosted VS Code analysis to report S134 TypeScript compiler and
  AMX-output-contract diagnostics. Publish every diagnostic in
  `AmxError.diagnostics`, including file/line/column, and clear stale
  diagnostics for all affected URIs when the analysis result changes.
- Keep extension analysis static-only. Do not call `evaluateDocument`,
  `loadEntryModule`, `Bun.Transpiler`, or the runtime bridge from extension
  diagnostics, completion, navigation, or module-analysis code.
- Verify the packaged VSIX includes/resolves the compiler code required by
  the shared analyzer. Prefer the existing esbuild bundle contract; change
  extension dependency classification only if package inspection shows it
  is required.
- Preserve every non-matching Markdown fence as narrative, including `TS`,
  `typescript`, `tsx`, tilde-fenced `ts`, and `ts` fences with extra info
  tokens. Exact trimmed lowercase `ts` on a backticks fence is executable
  under S133 and must receive mixed-language diagnostics/evaluation behavior.
- Add focused core/CLI/desktop/extension tests for matching diagnostics,
  behavior parity, source locations, compatibility, and no extension-side
  execution.

## Out of Scope

- New TypeScript syntax, AMX/TypeScript mappings, runtime bridge semantics,
  or changes to the accepted S134/S135 contract except through a separately
  approved amendment.
- Generated TypeScript graph behavior, V0.22 specification, examples, or
  transpiler documentation; S137 owns those deliverables.
- Integrated V0.22 closeout; S138 owns it.
- Executing TypeScript in the VS Code extension or introducing a Bun runtime
  into the extension host.
- Sandboxing, resource limits, capability restrictions, cancellation,
  rollback, or untrusted-code guarantees.
- Release creation/publication, app identity/version changes, distribution,
  or platform certification. S135 host and packaging residuals remain unless
  directly verified by S136.

## Constraints

- Keep one core execution contract. Avoid duplicating AMX or TypeScript
  checking/runtime logic in CLI or desktop presentation layers.
- Static errors anywhere in a document prevent all block execution. Runtime
  failures stop at the failing block; prior effects are not rolled back.
- VS Code extension diagnostics are analysis only. A syntactically valid TS
  block that would cause a runtime side effect must not execute while opening,
  editing, completing, navigating, or diagnosing the document.
- Preserve S135 root TypeScript production dependency and Bun compatibility
  decisions. Do not infer outer-app or OS compatibility from the S135 worker
  bundle alone.
- Record unavailable targets as `BLOCKED/UNAVAILABLE` or `NOT RUN`; do not
  imply cross-platform certification.

## Candidate Change Surface

- `src/editor/moduleAnalysis.ts` only if a shared diagnostic/result shape is
  required; do not add evaluation there.
- `vscode-extension/src/providers/diagnostics.ts` and
  `vscode-extension/src/providers/moduleAnalysis.ts` for full diagnostic
  publication and module URI handling.
- `vscode-extension/src/test/providers.host.ts` and focused extension tests.
- `desktop-app/src/bun/desktopService.ts`, `jobWorker.ts`, worker tests, and
  packaging tests only where evidence shows a routing or diagnostic gap.
- Root CLI/core tests for existing `loadEntryModule` evaluation surfaces.
- Extension bundling/package config only if VSIX inspection demonstrates a
  compiler resolution problem.
- S136 planning, Builder evidence, and authorized artifacts under this
  directory.
