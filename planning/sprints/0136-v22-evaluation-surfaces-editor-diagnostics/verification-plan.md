# Sprint 136 Verification Plan

## Status and Authorization

Architect-prepared candidate. S135 was ACCEPTED/CLOSED WITH RECORDED
RESIDUALS on 2026-11-29. This packet does not authorize source edits, package
builds, installation, or verification. Obtain separate exact Product Owner
authorization for baseline, worktree, change/output allowlists, commands,
host targets, evidence roots, preservation, retry/stop policy, and
disposition.

## Baseline and Preservation

- Record commit/branch, initial `git status --short --untracked-files=all`,
  root/desktop/extension dependency state, Bun/Hutch/Electrobun/TypeScript
  versions, and available host/architecture.
- Preserve S133-S135 accepted evidence and every raw failure/retry.
- Keep edits within core/CLI surface tests, desktop job/worker integration,
  extension analysis/diagnostic provider/tests, and package files only if an
  approved inspection proves them necessary.
- Use a disposable/isolated artifact root. Do not overwrite accepted desktop
  outputs or create a release. No external network or marketplace access.

## Core and CLI Scenario Matrix

1. Valid AMX -> TS -> AMX value flow through direct core evaluation.
2. Same fixture through CLI `run`; compare values and success status.
3. Same supported mixed fixture through CLI HTML/render and report export
   routes; verify generated output reflects the evaluated TS values.
4. Static error in a later TS block with an earlier side-effect sentinel;
   assert the sentinel remains unchanged and CLI exits nonzero with the same
   code/file/line/column as core.
5. TS runtime throw or output validation failure; assert later blocks do not
   run and surfaced error identifies the original document/body location.
6. Exact backtick `ts` is analyzed/evaluated; `TS`, `typescript`, `tsx`,
   tilde-fenced `ts`, extra-info `ts`, and no-TS documents preserve their
   specified inert or AMX-only behavior.

## Desktop Scenario Matrix

- Exercise worker operations for `run`, `preview`, `html`, `pdf`, `docx`,
  output discovery, and any operation that evaluates the document.
- Assert shared value results and static/runtime diagnostics against core
  expectations. Confirm transpile-only operation remains non-executing.
- Build the Bun worker in an isolated artifact location, inspect compiler
  presence/resolution, and run a local mixed fixture using the actual worker
  request protocol.
- Where available and separately authorized, build/exercise the outer
  Electrobun application for preview/render/job operations. Record this as a
  distinct evidence lane from worker bundle tests.
- Preserve host/architecture distinctions. A Windows x64 run does not certify
  another target.

## Extension Host Scenario Matrix

1. Valid supported `ts` block with an annotated output: no diagnostics and no
   evaluator/runtime invocation.
2. TypeScript compiler syntax/type error and unsupported output annotation:
   exact TS/AMX codes and source ranges appear in the Extension Host.
3. Multiple diagnostics in one document and diagnostics in an imported
   dependency are all published to the corresponding URIs.
4. Edit entry/dependency to fix the errors; all stale diagnostics disappear
   without clearing diagnostics still owned by another open entry.
5. Valid top-level throwing/side-effect sentinel is analyzed but never
   executed while diagnostics/completion/navigation/symbol providers run.
6. Only exact backtick `ts` receives TypeScript diagnostics. Non-matching
   TypeScript fence variants and documents without exact `ts` do not gain TS
   diagnostics; existing AMX diagnostics remain unchanged.
7. Package the extension in an isolated output root; inspect the VSIX entry
   bundle for included/resolvable TypeScript compiler code and verify the
   Node-hosted extension loads/analyzes a mixed fixture.

## Candidate Commands

Run only after authorization. Root candidates:

```powershell
bun test tests/typescriptBlocks.test.ts tests/outputCli.test.ts tests/pdfCli.test.ts tests/docxCli.test.ts
bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json
git diff --check
git status --short --untracked-files=all
```

From `desktop-app/`, run the approved focused worker/job tests and desktop
typecheck; include the actual `jobWorker.ts` bundle plus local worker smoke.
From `vscode-extension/`, run `bun run test` for the Extension Development
Host and, if authorized, `bun run package` with a safe isolated destination.
Record exact commands and CWD. If existing scripts write to tracked or
accepted output paths, do not run them until an isolated route is approved.

## Stop Rules

- Stop if any extension path executes TS or imports the Bun runtime bridge.
- Stop if CLI/desktop routes bypass S134 full analysis, S135 transpile
  preflight, or shared source-ordered evaluation.
- Stop if diagnostic aggregation loses file/code/source information or
  clearing results removes another entry's diagnostics.
- Stop if package checks require public network access, release mutation,
  destructive user-data actions, or overwriting accepted outputs.
- Preserve initial failures and every authorized retry; no retry cap. Record
  blocked targets honestly and request amendment for out-of-scope changes.
