# Sprint 0158 Handoff Prompt: V0.27 Integrated Acceptance and Closeout

You are the Builder for OpenAMX Sprint 158. Produce direct integrated
acceptance evidence for the delivered V0.27 behavior and submit a closeout
recommendation. This is verification and planning-ledger work only.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`.
- `planning/plan-openamxV27MasterSprintPlan.md` and all four documents in
  `planning/sprints/0158-v27-integrated-acceptance-closeout/`.
- S152 closeout evidence, S153 qualification evidence, S155 runtime evidence,
  S156 editor evidence, and S157 closeout evidence.
- `scripts/smoke-native-api-node.mjs`, the native catalog check, and the
  package scripts for root, desktop, and VS Code.

## Task Contract

- **objective**: Produce a complete, direct PASS/FAIL/BLOCKED/NOT RUN matrix
  for V0.27 root/runtime/editor surfaces, preserve inherited residuals, and
  submit a closeout recommendation for separate Product Owner disposition.
- **owns**: After exact command authorization, this sprint's
  `builder-evidence.md`, approved S158-only evidence artifacts/inventories,
  and S158-specific `planning/state.md`, `planning/decisions.md`, and
  `planning/questions.md` entries.
- **must_not**: Do not change source, tests, scripts, applications, generated
  source, configuration, manifests/lockfiles, catalog scope, or prior sprint
  evidence/artifacts. Do not investigate, retry, or repair the S157 VS Code
  EBUSY result or desktop Playwright startup failure. Do not modify S155
  runtime behavior, run the S157 CLI file-output command, choose a new CLI
  destination, clean/restore output/cache/temp data, install dependencies,
  use the network, download/substitute runtimes, or claim visual acceptance,
  release, or platform certification.
- **acceptance**: Meet every condition in `acceptance.md`: run the
  authorized root/desktop/VS Code commands; directly exercise Node 22.23.2,
  Bun, desktop worker, current VS Code bundle, and browser/UI rows where
  prerequisites permit; compare with S152 and S157 without merging distinct
  results; preserve `an.allclose`, EBUSY, UI-startup, and CLI-output
  residuals; inventory outputs; and submit an evidence-backed closeout
  recommendation.
- **verification**: After explicit command/host/output authorization, run
  the exact commands below from the stated CWDs. Record versions, test
  arithmetic, first failures, pre/post inventories, diagram hashes, and raw
  evidence paths. Run each host/UI suite once; never retry to force green.

## Command and Output Gate

This pack is not command authorization. Before running write-capable builds,
tests, language generation, or host probes, obtain explicit approval for the
exact command set and inventory roots. Record the starting branch, commit,
worktree state, runtime versions, and pre-run inventories. Do not install or
restore dependencies.

`bun run generate:language`, builds, tests, and host probes may change
generated outputs, caches, or temp roots. If an unexpected tracked source or
protected output changes, stop and report it; do not silently accept,
restore, or delete it. Run the root build before transpiler tests so they use
the current `dist` declarations.

## Verification Commands

Run from repository root unless another CWD is stated.

- Repository root:
  - `bun run check:native-api-catalog`
  - `bun run generate:language`
  - `bun run build`
  - `bun test tests/nativeApi.test.ts tests/nativeApiRuntime.test.ts tests/transpiler.test.ts tests/examples.test.ts`
  - `bun test tests/parser.test.ts tests/listSemantics.test.ts tests/measurements.test.ts tests/v14MathLibrary.test.ts tests/transpiler.test.ts tests/examples.test.ts`
  - `bun test`
  - `bun run scripts/smoke-native-api-node.mjs`
  - `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe --version`
  - `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\scripts\smoke-native-api-node.mjs`
  - `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\vscode-node22\probe.cjs`
  - `bun .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\desktop-worker\probe.js`
- From `desktop-app/`:
  - `bun run typecheck`
  - `bun run test`
  - `bun test src/bun/jobWorker.test.ts`
  - `bun run build:web`
  - `bun run test:ui`
- From `vscode-extension/`:
  - `bun run compile`

After `bun run compile` completes, return to repository root and run the
current Node 22 server handshake:

- `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\planning\sprints\0152-v26-integrated-parity-closeout\artifacts\node22-lsp-probe.cjs vscode-extension/dist/server.js`

Then, from `vscode-extension/`, run:

- `bun run test`

After all authorized commands, from repository root run:

- `git diff --check`

The Node 22 executable and S152/S153 probes are pre-existing assets. Do not
download a runtime, rebuild the S153 bundles, overwrite prior artifacts, or
treat historical S153 browser-package evidence as a current desktop browser
pass. The current desktop browser row is `bun run test:ui`; classify it
BLOCKED if the runner fails before tests start. Do not invoke S153's
`probe:browser`, which writes profile/results under the prior sprint's
artifact tree.

## Builder Work

1. Establish the approved baseline and pre-run inventories.
2. Run the root catalog, generation, build, focused, and full-suite commands.
   Capture raw test counts, expectation arithmetic, and first failures.
3. Run the direct Bun and Node 22.23.2 smoke tests, the current VS Code
   Node 22 handshake, and the read-only S153 Node/worker package probes.
4. Run desktop typecheck/tests/worker tests/web build and one browser UI
   attempt; run VS Code compile and host tests once. Keep each evidence class
   separate.
5. Inspect the S155 `an.allclose` replan evidence. If it is not separately
   authorized and complete, record ATTENTION/NOT RUN without changing or
   probing the known failing call form.
6. Compare current results to S152's original/follow-up and S157 results as
   distinct baselines. Preserve all inherited host/UI residuals; no EBUSY
   diagnosis or repair is in scope.
7. Record post-run inventories, diagram hash/size, exact changed files,
   PASS/FAIL/BLOCKED/NOT RUN for each row, residual owners, and a Builder
   closeout recommendation. Product Owner disposition remains separate.
