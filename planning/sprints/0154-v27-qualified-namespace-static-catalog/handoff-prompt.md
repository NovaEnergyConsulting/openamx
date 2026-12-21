# Sprint 154 Handoff Prompt: Qualified Namespace Syntax and Static API Catalog

You are the Builder for OpenAMX Sprint 154. Implement the qualified `an`
namespace syntax, static catalog, static checking, and shared editor facts
from the accepted Sprint 153 candidate. Do not implement numerical execution
or transpiler support; those are later sprints.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`, including the Architect update and
  `## Plan corrections`.
- `planning/plan-openamxV27MasterSprintPlan.md` and every file in
  `planning/sprints/0154-v27-qualified-namespace-static-catalog/`.
- Sprint 153's `builder-evidence.md`, `api-inventory.csv`,
  `api-inventory-notes.md`, and `numerical-contract.md`.

## Task Contract

- **objective**: Add safe, source-located qualified `an` call syntax and a
  versioned static catalog derived from the accepted S153 inventory, with
  checker/completion/signature support and no numerical execution.
- **owns**: After the separate Builder code gate, root `package.json` and
  `bun.lock`; `src/language/amx.langium` and generated language outputs;
  `src/ast/types.ts`, `src/parser/langiumAdapter.ts`,
  `src/typechecker/checkDocument.ts`, necessary shared language/linking
  services, `src/editor/completion.ts`, `src/editor/signatureHelp.ts`,
  narrowly required AST visitors, explicit unsupported-call guards in
  `src/runtime/evaluateExpression.ts` and `src/transpiler/emit.ts`, a
  versioned `src/numeric/` catalog, a catalog checker under `scripts/`,
  package scripts, focused files under `tests/`, and this sprint's
  `builder-evidence.md` plus S154-specific planning-ledger updates.
- **must_not**: Do not change package version from `numpy-ts@1.8.0` without
  new Product Owner approval; do not add child-package dependency copies;
  do not implement numerical execution, array/Measurement conversion,
  random generation, transpiling native calls, editor UI/RPC/LSP wiring,
  docs/examples, or release work. Do not expose arbitrary JS property access,
  `np`, receiver-call syntax, or backend constructors. Do not alter prior
  sprint evidence, existing language behavior, or clean/restore caches/temp
  roots. Generated Langium files must never be hand-edited.
- **acceptance**: Meet every criterion in `acceptance.md`: exact root
  dependency/lock pin, complete typed catalog for all 406 distinct proposed
  paths plus explicit exclusions, tested package/inventory drift check,
  qualified-call AST and conflict-safe resolution, source-located static
  diagnostics, catalog-backed core completion/signature help, explicit
  deferred execution/transpile errors, existing behavior preserved, and
  verification/evidence with OS temp-root inventory.
- **verification**: After approval of the file-by-file code-gate plan and
  separate exact command/network authorization, run the exact metadata,
  Bun dependency, language-generation, catalog-check, focused/full test,
  build, desktop, and VS Code commands below from their stated CWDs. Record
  actual outputs, first failures/retries, and pre/post repository and OS-temp
  inventories.

## Product Decision and Code Gate

The Product Owner accepted Sprint 153's GO recommendation for the exact
`numpy-ts@1.8.0` candidate on 2026-12-22. This permits the Architect to plan
the production dependency and catalog scope; it is not approval for you to
edit code. Before the first source, test, manifest, lockfile, or generated
file change, post a concrete file-by-file plan, scope guards, and acceptance
criteria, then stop and wait for explicit human approval of that Builder
code-gate plan. Approval of this handoff does not satisfy the code gate.

Before installing, check the latest stable release and pinned metadata. If
latest has moved beyond 1.8.0 or integrity/metadata differs from S153, do not
switch versions: stop and ask for a new Product Owner decision.

## Plan Correction: Inventory OS Temporary Roots

Sprint 153's VS Code suite ran without pre-inventorying OS temporary roots.
Before running any S154 host/test runner, resolve `%TEMP%` and `%TMP%` in the
current execution context and inventory every actual runner temp root. Check
the previously observed `C:\Users\gamez\AppData\Local\Temp` and
`D:\AppData\Local\Temp` when present. Record exact roots and per-run deltas;
preserve all contents and do not clean/restore. This does not reconstruct
S153's missing historical delta.

## Verification Commands

Run only after the code gate and separate command/network authorization.
Paths below are Windows style; commands are shown with their working
directory.

- Repository root:
  - `npm view numpy-ts@latest version license engines dist.integrity --json`
  - `npm view numpy-ts@1.8.0 version license engines exports dist.integrity --json`
  - `bun add --exact numpy-ts@1.8.0`
  - `bun run generate:language`
  - `bun run check:native-api-catalog`
  - `bun test tests/nativeApi.test.ts tests/parser.test.ts tests/editor.test.ts`
  - `bun run build`
  - `bun test`
  - `git diff --check`
- `desktop-app/`:
  - `bun run typecheck`
  - `bun run test`
  - `bun run build:web`
- `vscode-extension/`:
  - `bun run compile`
  - `bun run compile-tests`
  - `bun run bundle-tests`
  - `bun run test`

`check:native-api-catalog` is a Sprint 154 deliverable package script. The
focused `tests/nativeApi.test.ts` is also a Sprint 154 deliverable; combine
it with the existing parser and editor suites. Run dependency metadata before
`bun add`. Inventory the exact output/cache/temp roots before commands that
can write to them. Preserve the known desktop `test:ui` and VS Code EBUSY
baselines; no retry or result may be hidden.

## Builder Work

1. Establish code-gate approval and command authorization; capture the
   worktree/package/runtime baseline and repository plus OS-temp inventories.
2. Verify S153's accepted 1.8.0 package metadata and latest-version status.
   Stop if the registry presents a new candidate needing Product Owner
   approval.
3. Add only exact `numpy-ts@1.8.0` at root and update the root Bun lockfile.
4. Add qualified-call grammar, generated model, AST adapter/source locations,
   catalog, deterministic catalog check, static typechecking, namespace
   conflict handling, and core editor completion/signature support.
5. Add explicit evaluator/transpiler guards that reject native calls pending
   their later sprint. Do not call package functions or add actual runtime
   behavior.
6. Add focused regression tests for native paths, unknown/excluded/invalid
   calls, source locations, namespace conflicts, completion/signature help,
   and all preserved existing call/property behavior.
7. Run all authorized commands above, preserve exact first failures and
   retries, compare to the S153 baselines, and inventory output/temp roots
   after host tests.
8. Update only S154-specific evidence/planning records. Keep S153 Builder
   evidence and all earlier residuals unchanged. Submit the exact file list,
   test arithmetic, deviations, residuals, and evidence in
   `builder-evidence.md`.
