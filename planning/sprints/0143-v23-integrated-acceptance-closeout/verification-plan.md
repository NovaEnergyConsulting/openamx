# Sprint 143 Verification Plan

## Status and Authorization

Architect-prepared candidate. S139-S142 are ACCEPTED/CLOSED. This packet is
planning only; it does not authorize source edits, builds, verification,
network access, cache cleanup, or Product Owner disposition. Obtain separate
exact authorization for baseline, worktree, commands, test surfaces, output
roots, root build policy, network/cache policy, source-fix policy, retry/stop
rules, and closeout process.

## Baseline and Preservation

- Record branch/commit and `git status --short --untracked-files=all` before
  any command that can write. Record Bun, TypeScript, Node, VS Code Extension
  Host, Hutch/Electrobun, OS, architecture, root/desktop/extension dependency
  state, and timezone where DateTime local construction is exercised.
- Preserve S139-S142 Builder evidence, all earlier accepted artifacts,
  historical specs, user changes, root/desktop `dist`, VSIX outputs, Hutch
  devkit, and Vite caches.
- Use an authorized unique root at
  `planning/sprints/0143-v23-integrated-acceptance-closeout/artifacts/run-01/`.
  Configure `OPENAMX_S123_ARTIFACT_ROOT` and `OPENAMX_S141_ARTIFACT_ROOT`
  beneath it for every test that writes transpiler or output-test artifacts.
- Capture current Hutch devkit and Vite cache inventory read-only before and
  after applicable runs. Do not clean them. The exact S142 pre-run contents
  cannot be reconstructed; do not claim otherwise.
- Extension Host output in S142 logged GitHub API resource resolution, with
  network access explicitly authorized for those tests. S143 requires its
  own exact network authorization if tests may contact public endpoints.
  Record actual captured behavior; do not infer sent requests or no contact
  from logs that do not prove either.
- Preserve the first failure and every retry in chronological order. No
  retry cap applies while attempts remain within the authorized scope.

## Focused Root Matrix

After authorization, run the master-plan focused coverage from the repository
root, adding module tests because imported enum flow is an explicit criterion:

```powershell
$env:OPENAMX_S123_ARTIFACT_ROOT = "planning/sprints/0143-v23-integrated-acceptance-closeout/artifacts/run-01/transpiler-tests"
$env:OPENAMX_S141_ARTIFACT_ROOT = "planning/sprints/0143-v23-integrated-acceptance-closeout/artifacts/run-01/output-tests"
bun test tests/parser.test.ts tests/evaluator.test.ts tests/functionBodyTypeChecking.test.ts tests/listSemantics.test.ts tests/isTypeChecking.test.ts tests/modules.test.ts tests/v14MathLibrary.test.ts tests/inputData.test.ts tests/outputData.test.ts tests/valueSerialization.test.ts tests/transpiler.test.ts tests/editor.test.ts tests/numbered-guide.test.ts
```

The focused command is not a substitute for the full root suite. Confirm
those environment variables are inherited by child processes and point only
inside the authorized S143 root.

## Root Build and Full Tests

The master plan requires `bun run build` followed by `bun test`. The root
build may write to `dist` and run generated-runtime preparation. Before
running, inspect scripts/configuration and obtain explicit authorization for
the exact destination and preservation plan. Prefer an isolated worktree or
output directory if supported without changing product semantics. If the
build cannot be isolated and existing outputs are not explicitly authorized
to be replaced, mark the gate BLOCKED and ask for disposition.

When authorized, run from the repository root:

```powershell
bun run build
$env:OPENAMX_S123_ARTIFACT_ROOT = "planning/sprints/0143-v23-integrated-acceptance-closeout/artifacts/run-01/transpiler-tests-full"
$env:OPENAMX_S141_ARTIFACT_ROOT = "planning/sprints/0143-v23-integrated-acceptance-closeout/artifacts/run-01/output-tests-full"
bun test
```

Record build provenance, outputs, exact environment, and whether CLI guide
tests use the just-built `dist` or the current source path. Do not test a
stale `dist` and report current-source acceptance.

## VS Code and Desktop Gates

From `vscode-extension/`, run the configured provider/Extension Host suite:

```powershell
bun run test
```

Capture actual TextMate tokenization and host results. Apply only the
S143-authorized network policy and preserve the S142 AgentHost/cache
uncertainties; do not silently clean caches or claim offline execution.

From `desktop-app/`, run:

```powershell
$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = "../planning/sprints/0143-v23-integrated-acceptance-closeout/artifacts/run-01/desktop-typecheck"
bun run typecheck
bun run test:ui -- tests/ui/v12-language-editor.pw.ts
```

Use the configured isolated Playwright output directory if required by the
authorized harness. Record whether Hutch/Vite commands write any cache or
build outputs. A UI harness pass and worker bundle pass are not evidence of
outer Electrobun or installed-app behavior.

## Integrated Scenarios

1. Verify enum value flow across every S139 context, numeric/string
   same-primitive overlap, static incompatibility of distinct enums, and
   unchanged primitive runtime membership behavior.
2. Exercise DateTime valid/invalid forms, all five APIs, all six units,
   offset/fraction preservation, signed/truncated boundaries, anniversaries,
   clamping, negative amounts, output validation, and core/generated parity.
3. Revisit S140 DST gaps/ambiguities only with an authorized deterministic
   host/timezone setup; otherwise retain the residual explicitly.
4. Exercise Complex parsing, precedence, operators, real promotion, all
   functions, principal branches, domains, finite-result behavior, exact
   equality, normalized canonical text, JSON/CSV, and core/generated parity.
5. Strict-compile representative generated fixtures and separately execute
   them. Compare successful values, serialized outputs, and diagnostic code/
   source locations against the interpreter. Prove generation itself does
   not execute source.
6. Verify desktop parser facts and rendered decorations, actual VS Code
   TextMate scopes, and negative assertions for narrative/inert fences.
7. Review the V0.23 specification against all accepted contracts. Run
   examples 04 and 10 from source or verified current build, compare expected
   values, run guide navigation/support-closure assertions, and confirm prior
   specifications remain untouched.
8. Audit every prior residual from S140/S141/S142 and
   `planning/state.md`/`planning/decisions.md`. Mark each resolved only with
   direct evidence; retain unresolved items for separate Product Owner
   disposition.

## Stop Rules and Closeout

- Stop for an accepted-contract discrepancy, generated/interpreter mismatch,
  source execution during transpilation, editor leakage into inert regions,
  build writes outside approved roots, or unexpected public network activity.
  Preserve and report; do not make an unapproved source fix or cleanup.
- Do not infer clean S142 caches, offline test execution, non-Windows
  support, outer/installed desktop behavior, complete TypeScript support, or
  release readiness from narrower evidence.
- Run final `git diff --check`, worktree status, and protected-path audits.
  Record all criteria as `PASS`, `FAIL`, `BLOCKED`, or `NOT RUN` with direct
  evidence.
- Submit Builder recommendation and residual proposal; wait for separate
  Product Owner disposition. No release, publication, distribution, or
  platform certification is authorized.