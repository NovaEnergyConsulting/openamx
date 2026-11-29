# Sprint 136 Evaluation Surface and Diagnostic Contract

## Status

Architect-prepared S136 contract based on S134/S135 accepted behavior. It
defines parity and editor publication expectations; it does not authorize
implementation or alter the V0.22 language/runtime contract.

## Evaluation Surfaces

All actual document execution must reach the shared module-loading and
evaluation path, including S135's whole-graph static analysis, all-block
transpilation preflight, and source-ordered AMX/TS node execution.

| Surface | Required behavior | Evidence class |
| --- | --- | --- |
| Core evaluator/module loader | `loadEntryModule` and direct core evaluation run the accepted mixed contract | API/runtime tests |
| CLI `run` and render/export | Run, HTML render, PDF/DOCX report and named data export evaluate through the shared loader | CLI integration tests on local fixtures |
| Desktop run/job | Run, preview, report export, output discovery/validation paths use shared core behavior where evaluation is required | Worker/job tests and authorized packaged-app exercise |
| Desktop transpile operation | Remains code generation only; no source or generated TypeScript execution | Existing transpiler tests; S137 owns mixed-code generation parity |
| VS Code extension | Parses/checks reachable modules and publishes diagnostics only; never loads runtime evaluator or executes TS | Extension Host tests and packaged VSIX inspection |

The S135 generated worker artifact passed a Windows x64 local smoke but the
outer Electrobun application package was not rebuilt. S136 should exercise the
actual package path where authorized; if blocked, preserve that residual for
S138 rather than promoting bundle-only evidence to installed-app evidence.

## Extension Diagnostics

- Shared static analysis remains the source of AMX and TypeScript diagnostics.
  The extension does not reimplement TypeScript checking.
- A caught `AmxError` may contain `diagnostics[]`. Publish every diagnostic,
  preserving code/message/file/line/column and mapping each to the matching
  open document URI or a file URI for a closed dependency.
- Group diagnostics by target URI and track all target URIs published for an
  entry document. On document change/close or successful analysis, clear every
  stale target belonging to that entry without clearing diagnostics still
  owned by another open entry analysis.
- S134 TypeScript diagnostics (`TS####`) and output-contract diagnostics
  (`AMX3023`/`AMX3024` and applicable AMX codes) use the same source mapping
  already provided by the shared analyzer. Preserve distinct diagnostics at
  the same or different positions; do not silently keep only the first.
- Extension analysis must remain Node-hosted and static. A valid top-level
  TypeScript throw or side-effecting expression in an AMX document may be
  analyzed but must not run while diagnostics, completion, navigation, or
  symbols are computed.
- The current extension esbuild bundles dependencies and externalizes `vscode`.
  Inspect the generated VSIX to prove `typescript` compiler code is included
  or otherwise resolvable in the extension runtime. Do not assume the root
  production dependency is automatically available in the VSIX.

## Compatibility and Error Contract

- Exact backtick fence info string `ts` remains the only executable TypeScript
  fence. Non-matching forms such as `TS`, `typescript`, `tsx`, tilde-fenced
  `ts`, or a `ts` label with extra tokens remain narrative and produce no
  TypeScript diagnostics.
- Documents without `ts` retain existing AMX behavior and diagnostic
  locations.
- For an evaluation surface, preserve full static preflight before any
  execution. A static error in a later node must prevent an earlier runtime
  side effect. A runtime error stops subsequent blocks and reports the
  original AMX document and TS body/output location according to S135.
- User-facing CLI, desktop jobs, and extension diagnostics should agree on
  diagnostic code, message, file, line, and column for the same static error.
  Surface-specific wrapping may add context but must not discard the original
  diagnostic.
- No evidence in this sprint establishes sandboxing, rollback, resource
  guarantees, or platform certification.
