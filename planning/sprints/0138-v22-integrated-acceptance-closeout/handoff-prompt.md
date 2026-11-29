# Sprint 138 Handoff Prompt

You are the Builder for OpenAMX Sprint 138: V0.22 Integrated Acceptance and
Closeout.

## Read First

- `planning/state.md`, `planning/decisions.md`, and
  `planning/plan-openamxV22MasterSprintPlan.md`.
- All S138 packet documents, especially `requirements.md`,
  `integrated-matrix.md`, `acceptance.md`, and `verification-plan.md`.
- Accepted S133-S137 contracts and Builder evidence, including every raw
  failure/retry and the S137 artifact-recovery record.
- `docs/language-spec-v0.22.md`, `examples/17_TypeScript_Blocks.amx`, core
  parser/checker/runtime, CLI, desktop worker/service, extension diagnostics,
  and transpiler graph/emitter tests.

## Authority Gate

This packet is planning only. Obtain separate exact Product Owner
authorization before source edits, package builds, verification, or closeout
disposition. Record the initial worktree state and preserve all unrelated
changes.

Use a unique S138 evidence root and set `OPENAMX_S123_ARTIFACT_ROOT` beneath it
for transpiler tests. Do not write to S123/S127 artifacts, accepted sprint
outputs, existing desktop/extension bundles, or release directories. No
public network, release, publication, or platform certification work is
authorized.

## Builder Task After Authorization

- Execute the integrated matrix for exact parsing, full static-before-run,
  supported type/mutability behavior, runtime validation, source-located
  failure/stop semantics, and documented no-rollback behavior.
- Verify core/CLI and desktop worker parity across run, render/report/data and
  job surfaces. Keep worker, outer-app, installed-app, and OS evidence
  categories distinct.
- Test example 17 in the actual Extension Development Host. Determine whether
  `adjusted` is falsely diagnosed by the extension or only by the editor's
  inferred project tooling. Confirm static-only extension behavior and
  multi-file diagnostic ownership.
- Compile and execute generated mixed modules in a separate isolated harness;
  compare valid results and invalid/cast-value validator outcomes with core.
  Prove transpile does not execute source/generated code.
- Verify spec/example accuracy, no-TS and V0.20 compatibility, root CLI TS
  runtime, worker/VSIX compiler packaging, and authorized build/typecheck
  checks.
- Preserve every raw failure and retry. Complete `builder-evidence.md` with
  commands/CWDs, environment variables, versions, artifact hashes, protected
  path audits, host matrix, and residual-by-residual disposition proposal.
- Submit a Builder recommendation. Wait for a separate Product Owner
  closeout decision; do not claim V0.22 closed on Builder evidence alone.

## Stop Conditions

Stop and request an amendment for a real S137 editor diagnostic defect,
generated/core runtime-validation mismatch, changes to accepted language or
runtime contracts, unapproved source fixes, writes to protected historical
artifacts, user-data risk, external network/release activity, or claims beyond
direct host/package evidence. S138 grants no release or platform authority.
