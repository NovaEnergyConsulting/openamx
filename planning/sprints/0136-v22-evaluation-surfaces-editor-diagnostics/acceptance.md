# Sprint 136 Acceptance Criteria

Sprint 136 is complete when core/CLI and desktop evaluation surfaces use the
same S135 mixed-language runtime behavior and the VS Code extension publishes
live mixed-language diagnostics without executing TypeScript. Documents
without exact `ts` fences remain compatible. Remaining package/OS residuals
are explicitly recorded for S138.

## Entry and Authorization

- S135 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Its runtime contract and
  Builder evidence govern this sprint.
- Separate exact S136 authorization identifies baseline, worktree, files,
  core/CLI/desktop/extension commands, allowed package outputs, test targets,
  evidence roots, preservation, retry/stop policy, and disposition.
- Windows x64 is the only S135 runtime host evidence. S136 records each
  additional host only if directly built and exercised; no inherited
  platform-support claim is permitted.

## Core and CLI

- Core evaluation, CLI `run`, and CLI render/report/data export operations
  that execute documents pass through the accepted full static preflight and
  S135 source-ordered runtime bridge.
- A mixed-language local fixture produces equivalent supported outputs and
  failure diagnostics through core and applicable CLI surfaces.
- A static error in any later AMX/TS node causes no earlier block side effect.
  A runtime error stops later blocks and reports the original document/TS
  block location; earlier effects are not claimed to roll back.
- Documents with no TS nodes and ordinary TS Markdown fences preserve their
  existing behavior.

## Desktop

- Desktop run, preview, HTML, PDF/DOCX report, and evaluation-dependent data
  jobs route through the shared core/module loader and return the expected
  mixed-language result or source-located diagnostics.
- The actual desktop Bun worker package resolves/includes TypeScript and
  executes the local fixture. If the outer Electrobun application package is
  built and exercised, record that separately from a worker-only smoke.
- No existing accepted release output is overwritten. Unbuilt outer package
  or unavailable host lanes remain explicit residuals, not passes.

## VS Code Extension Diagnostics

- The extension reports TypeScript compiler and output-contract diagnostics
  with correct `TS####`/AMX codes, messages, file URIs, and original source
  ranges.
- All entries in `AmxError.diagnostics` are published, including diagnostics
  in imported files; stale diagnostics are cleared for every previous target
  URI without removing results still owned by another entry analysis.
- A valid TypeScript block containing a top-level throw or equivalent
  side-effect sentinel is analyzed without execution. Diagnostics,
  completion, navigation, and symbol analysis do not call the runtime
  evaluator or Bun transpiler.
- Exact backtick `ts` receives mixed-language diagnostics. Tilde fences,
  `TS`, `typescript`, `tsx`, and `ts` fences with extra info tokens remain
  inert. A no-TS AMX file retains current diagnostics.
- The Extension Development Host test suite passes. The packaged VSIX is
  inspected and shown to include or resolve TypeScript compiler code at its
  actual Node-hosted entry point.

## Verification and Residuals

- Focused root mixed-runtime, CLI, desktop worker/job, and extension tests
  pass, along with relevant typechecks and `git diff --check`.
- Builder evidence records exact CWD/commands, tool versions, raw first
  failures/retries, VSIX/worker artifact evidence, hosts exercised, and
  `BLOCKED/UNAVAILABLE` or `NOT RUN` outcomes.
- Preserve S135's residuals unless directly resolved: Bun versions below
  1.4.4 unverified, root engine still `>=1.0.0`, outer Electrobun app package
  not yet verified, and non-Windows targets unverified.
- S137 generated-TypeScript/specification/example work and S138 integrated
  acceptance remain outstanding. No release, publication, or platform
  certification follows from S136.
