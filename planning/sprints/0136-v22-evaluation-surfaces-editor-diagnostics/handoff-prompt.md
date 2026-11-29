# Sprint 136 Handoff Prompt

You are the Builder for OpenAMX Sprint 136: V0.22 Evaluation Surfaces and
Editor Diagnostics.

## Read First

- `planning/state.md`, `planning/decisions.md`, and
  `planning/plan-openamxV22MasterSprintPlan.md`.
- All S136 packet files, especially `requirements.md`, `surface-contract.md`,
  `acceptance.md`, and `verification-plan.md`.
- S135 [`Builder evidence`](../0135-v22-bun-typescript-runtime-bridge/builder-evidence.md)
  and [`runtime bridge contract`](../0135-v22-bun-typescript-runtime-bridge/runtime-bridge-contract.md).
- `src/runtime/moduleLoader.ts`, `src/runtime/evaluateDocument.ts`,
  `src/cli.ts`, desktop `desktopService.ts`/`jobWorker.ts`, shared
  `src/editor/moduleAnalysis.ts`, extension diagnostics/module-analysis
  providers, extension bundler/package scripts, and focused tests.

## Authority Gate

S135 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS on 2026-11-29. This packet
authorizes planning only. Obtain separate exact Product Owner authorization
before edits, package builds, or verification.

Keep VS Code analysis static-only. Do not load/evaluate/transpile TypeScript
in the extension. Preserve S135's root production TypeScript dependency and
report Windows-only or worker-only evidence precisely; do not claim the outer
desktop package or other platforms passed without direct evidence.

## Builder Task After Authorization

- Prove core/CLI and desktop evaluation entry points share S135 behavior for
  run, render/preview, report, and evaluation-dependent jobs.
- Add cross-surface fixtures and assert matching values, diagnostics, source
  locations, no-execution-before-static-success, and stop-on-runtime-error.
- Extend VS Code diagnostics to publish all `AmxError.diagnostics` entries,
  group by file URI, preserve code/message/range, and clear stale multi-file
  results without disturbing diagnostics owned by other entry documents.
- Add Extension Development Host tests for TS/output-contract diagnostics,
  ordinary-fence compatibility, dependency URI mapping, refresh, and a valid
  top-level side-effect/throw sentinel proving no TS execution.
- Inspect the packaged VSIX for the TypeScript compiler bundle; use the
  existing esbuild strategy unless packaging evidence requires an approved
  change.
- Exercise the actual desktop worker and outer Electrobun application only
  within approved isolated output paths. Keep those evidence classes separate.
- Run focused root, desktop, and extension tests/typechecks. Preserve first
  failures/retries and complete `builder-evidence.md` with commands, CWDs,
  versions, artifact hashes, hosts, and residuals for S138.

## Stop Conditions

Stop and request an amendment if the work changes S134/S135 semantics,
executes TypeScript in the extension, requires external network/release
activity, overwrites accepted package outputs, risks user data, or expands to
platform certification. S136 does not authorize release, publication,
deployment, distribution, or app identity changes.
