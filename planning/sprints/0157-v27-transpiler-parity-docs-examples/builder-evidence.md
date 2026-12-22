# Sprint 157 Builder Evidence — Final Closeout

**Status:** Sprint 157 Builder implementation and validation are complete;
closeout is recorded with residuals. This is not a release, visual acceptance,
or separate Product Owner acceptance. The S155 `an.allclose` runtime defect
remains separately assigned and unchanged.

## Final validation and closeout (2026-12-22)

- Runtime versions: Windows `10.0.26300.0`, Bun `1.4.5`, Node `v24.13.1`,
  TypeScript `5.9.3`, and `numpy-ts` `1.8.0`. Working directory:
  `D:\Programming\openamx`.
- `bun run scripts/check-native-api-catalog.ts --write-catalog` exited 0 and
  generated metadata from 2,047 accepted inventory rows.
- `bun run check:native-api-catalog` exited 0: 406 paths, 1,203 proposed
  rows, 844 exclusions, and 700 pinned package files verified.
- `bun run build` exited 0; the offline diagram runtime reported 11 inputs
  and excluded `numpy-ts`.
- `bun test tests/transpiler.test.ts tests/nativeApiRuntime.test.ts tests/nativeApi.test.ts tests/examples.test.ts`
  passed 75/0 with 1,197 expectations across four files. The generated
  modules strict-compiled and executed.
- `bun test tests/examples.test.ts` passed 25/0 with 402 expectations.
  `bun test tests/numbered-guide.test.ts tests/examples.test.ts` passed 27/0
  with 860 expectations.
- Full `bun test` passed 875/0 with 6,954 expectations across 59 files.
- From `desktop-app/`, `bun run typecheck` exited 0, `bun run test` passed
  9/0, and `bun run build:web` exited 0. The web build bundled 4,130 modules
  and staged 28 guide resources, including the new example; Vite emitted its
  large-chunk advisory.
- From `vscode-extension/`, `bun run compile` exited 0. The authorized
  `bun run test` ran once and exited 1: 31 passed, 2 failed, both Windows
  `EBUSY` temporary-directory cleanup errors (`openamx-workspace-import-3vjocN`
  and `openamx-mixed-diagnostics-Fh24BB`). It was not retried.
- The authorized CLI command
  `bun run src/cli.ts transpile examples/18_Numerical_Computing_with_Native_API.amx --out-dir ./dist/v27-numerical-computing`
  exited 1 with AMX6001 because its output target already existed. No
  `--overwrite` was used. The existing target remained 26,397 bytes with
  SHA-256
  `03CAFE04E91119DAA33E746E3FBF4F8CE550B4C4F9E5F1E0FF11C1596454520F`.
- `git diff --check` exited 0. Git warned that LF in
  `src/numeric/nativeApi.ts` will be converted to CRLF on a later Git write.
- `src/renderer/diagramBrowserRuntime.ts` remained 83,556 bytes, Git blob
  `09126f86625592e71b025e88ad542e78195677cb`, SHA-256
  `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`.
- No cleanup or restoration occurred. `planning/ROADMAP.md` is absent.
  `bun run test:ui` was not run; preserve S156's desktop Playwright pre-start
  failure and VS Code 32/1 EBUSY result as historical residuals. The S157
  31/2 host result is separate and does not replace S156 evidence.

### Final pre/post inventories (files / bytes)

| Root | Before final validation | After final validation |
| --- | ---: | ---: |
| Root `dist` | 300 / 8,352,897 | 301 / 8,379,294 |
| Root `node_modules/.cache` | 4,471 / 9,818,292 | 4,885 / 10,851,944 |
| Desktop `build` | 99 / 304,951,431 | 99 / 304,951,431 |
| Desktop `.hutch` | 267 / 2,967,194 | 267 / 2,967,194 |
| Desktop `dist` | 76 / 47,461,490 | 77 / 47,477,448 |
| Desktop `artifacts` | 4 / 120,153,605 | 4 / 120,153,605 |
| Desktop `test-results` | 1 / 45 | 1 / 45 |
| Desktop `node_modules/.vite` | 76 / 57,387,266 | 76 / 57,387,266 |
| VS Code `out` | 48 / 20,362,021 | 48 / 20,379,160 |
| VS Code `dist` | 2 / 16,498,014 | 2 / 16,505,346 |
| VS Code `.vscode-test` | 4,748 / 1,479,112,267 | 4,749 / 1,479,151,705 |
| Resolved OS temp | 1,933 / 707,822,279 | 2,204 / 708,732,224 |

### Changed-file ownership

Builder-owned implementation/documentation: `README.md`,
`desktop-app/README.md`, `desktop-app/src/bun/guideResources.test.ts`,
`desktop-app/src/bun/guideResources.ts`,
`desktop-app/src/mainview/components/help-content.json`,
`docs/language-spec-v0.27.md`, `examples/00_Table_of_Contents.amx`,
`examples/18_Numerical_Computing_with_Native_API.amx`,
`scripts/check-native-api-catalog.ts`, `src/numeric/nativeApi.ts`,
`src/transpiler/emit.ts`, `src/transpilerRuntime.ts`,
`src/typechecker/checkDocument.ts`, `tests/examples.test.ts`,
`tests/nativeApi.test.ts`, `tests/numbered-guide.test.ts`,
`tests/transpiler.test.ts`, and `vscode-extension/README.md`.

Builder-owned closeout records: `planning/STATUS.json`,
`planning/ARCHITECT_BRIEFING.md`, `planning/state.md`,
`planning/decisions.md`, and this evidence file. Architect-authored sprint
plan, questions, requirements, blueprint, acceptance, and handoff edits remain
separate from Builder implementation ownership.

## Revised Stage 1 checkpoint (2026-12-22)

**Status:** Stage 1 complete; awaiting the operator's checkpoint review before
starting transpiler parity work.

- The approved narrow catalog/checker result-shape implementation is in
  `src/numeric/nativeApi.ts`, `scripts/check-native-api-catalog.ts`, and
  `src/typechecker/checkDocument.ts`. Focused tests were added to
  `tests/nativeApi.test.ts`.
- `bun run scripts/check-native-api-catalog.ts --write-catalog` from the
  repository root exited 0 and generated metadata from 2,047 accepted
  inventory rows.
- `bun run check:native-api-catalog` from the repository root exited 0:
  406 paths, 1,203 proposed rows, 844 exclusions, and 700 pinned package
  files verified.
- `bun run build` from the repository root exited 0; the diagram build
  reported 11 inputs and excluded `numpy-ts`.
- `bun test tests/nativeApi.test.ts` from the repository root passed 16 tests,
  0 failed, with 522 expectations. This covers scalar/list result inference,
  omitted/numeric seeded-random size, conservative unresolved size, and
  generated catalog metadata consistency.
- The protected diagram runtime remains 83,556 bytes, blob
  `09126f86625592e71b025e88ad542e78195677cb`, SHA-256
  `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`.

Stage 1 pre/post inventories (files / bytes): root `dist` 300 / 8,334,629 →
300 / 8,343,788; root `node_modules/.cache` 3,506 / 7,551,686 unchanged;
desktop `build`, `.hutch`, `dist`, `artifacts`, `test-results`, and Vite cache
unchanged; VS Code `out`, `dist`, and `.vscode-test` unchanged; resolved OS
temp 1,924 / 707,664,876 unchanged. No cleanup or restoration occurred.

No transpiler parity, root full-suite, CLI output, desktop, or VS Code
validation has been run for the revised scope. No documentation/example
implementation or Sprint 157 closeout has occurred.

## Revised Stage 2 checkpoint (2026-12-22)

**Status:** Stage 2 implementation and focused validation passed; paused
before Stage 3 for Architect direction on the newly observed S155 runtime
defect.

- Completed the generated native helper call, per-run context propagation,
  private generated result types, and function closure/import handling in
  `src/transpiler/emit.ts` and `src/transpilerRuntime.ts`.
- `bun run build` from the repository root exited 0; the offline diagram
  builder reported 11 inputs and excluded `numpy-ts`.
- `bun test tests/transpiler.test.ts tests/nativeApiRuntime.test.ts tests/nativeApi.test.ts tests/examples.test.ts`
  from the repository root passed: 74 passing, 0 failing, 1,168 expectations
  (72 tests across 4 files). Generated modules strict-compiled and executed;
  the parity fixture compared scalar/list, Boolean, Measurement, seeded
  random, imported/local-function results, repeated runs, and Complex FFT
  output through the shared helper. Static native errors and a singular-matrix
  runtime error retained code/file/line/column parity.
- The test fixture initially used `an.allclose` with omitted optional
  tolerances. The interpreter path failed before assertions with
  `TypeError: undefined is not an object (evaluating 'node.type')` in
  `src/runtime/nativeApiRuntime.ts:404`, called while `getMeasurementInputs`
  indexed the absent optional tolerance arguments. This is outside the
  approved S155 runtime scope. The fixture now uses `an.array_equal`; no
  runtime change, retry, or claim about `an.allclose` was made.
- The Lead Developer directed a separate S155 runtime replan for this defect.
  Stage 3 remains paused pending that replan and any resulting S157 acceptance
  update.
- The protected diagram runtime remains 83,556 bytes, blob
  `09126f86625592e71b025e88ad542e78195677cb`, SHA-256
  `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`.

Stage 2 pre/post inventories (files / bytes): root `dist` 300 / 8,343,788 →
300 / 8,352,897; root `node_modules/.cache` 3,506 / 7,551,686 → 4,458 /
9,724,201; desktop `build`, `.hutch`, `dist`, `artifacts`, `test-results`,
and Vite cache unchanged; VS Code `out`, `dist`, and `.vscode-test` unchanged;
resolved OS temp 1,924 / 707,664,876 → 1,926 / 707,712,123. No cleanup or
restoration occurred.

Stage 3 documentation/example work, root full suite, CLI output, desktop and
VS Code checks remain not run. S156's 32/1 VS Code EBUSY and desktop Playwright
pre-start residuals remain unchanged. No Sprint 157 closeout or release claim.

## Revised Stage 3A checkpoint (2026-12-22)

**Status:** The example, TOC entry, and interpreter/generated example test
passed. Awaiting the operator checkpoint before Stage 3B documentation/help
edits.

- Added `examples/18_Numerical_Computing_with_Native_API.amx` and its
  standalone reference row in `examples/00_Table_of_Contents.amx`.
- Added `tests/examples.test.ts` coverage that executes the example with the
  interpreter, transpiles it, strict-compiles generated TypeScript, runs that
  module, compares exported values and table/chart data, verifies deterministic
  seeded output, and checks method-only `an.ndarray.slice` and Complex FFT
  values through the shared helper.
- `bun test tests/examples.test.ts` from the repository root passed 25 tests,
  0 failed, 389 expectations. The test compiled and executed the generated
  example module; the CLI `--out-dir` command remains for final verification.
- The example uses `an.array_equal` for verified Boolean output and documents
  the `an.allclose` omitted-tolerance limitation. It does not invoke the
  failing call form.
- Protected diagram output remains 83,556 bytes, blob
  `09126f86625592e71b025e88ad542e78195677cb`, SHA-256
  `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`.

Stage 3A pre/post inventories (files / bytes): root `dist` 300 / 8,352,897
unchanged; root `node_modules/.cache` 4,458 / 9,724,201 → 4,465 /
9,784,936; desktop `build`, `.hutch`, `dist`, `artifacts`, `test-results`,
and Vite cache unchanged; VS Code `out`, `dist`, and `.vscode-test` unchanged;
resolved OS temp 1,926 / 707,712,123 → 1,933 / 707,822,279. No cleanup or
restoration occurred.

Stage 3B specification/README/help changes and final catalog/root/CLI/
desktop/VS Code closeout commands remain not run. The S155 `an.allclose`
optional-argument issue remains separate and unmodified.

## Starting state and authorization

- Starting branch: `feat/create-v0.27`; starting commit:
  `c07dc81491a4fa9a033d71b45e1225a6e0ef4254`; initial worktree clean.
- Runtime: Windows `10.0.26300.0`, Bun `1.4.5`, PATH Node `v24.13.1`.
  `%TEMP%` and `%TMP%` both resolved to
  `C:\Users\gamez\AppData\Local\Temp`.
- The Lead Developer approved the Sprint 157 file-by-file code gate and root,
  desktop, VS Code, CLI-output, and inventory command categories. A separate
  narrow approval was obtained to update the stale native-transpilation
  expectation in `tests/nativeApi.test.ts`.
- No package manifest/lockfile, catalog, checker, S155 runtime adapter,
  diagram source, desktop/VS Code implementation, documentation, or example
  was changed.

## Partial implementation at halt

- `src/transpiler/emit.ts` now emits calls through `amxNativeCall`, represents
  private native result categories with generated safe types, creates a
  fresh native identity for each `run()`, and initializes user functions as
  closures inside the run-scoped module initializer.
- `src/transpilerRuntime.ts` now contains the shared-helper boundary that
  delegates to S155's `evaluateNativeApiCall`.
- `tests/transpiler.test.ts` contains a strict-compile/parity fixture for
  native calls, Measurement/Boolean/Complex/list values, local and imported
  functions, and Generator state. The fixture cannot pass document checking.
- `tests/nativeApi.test.ts` now expects valid catalog calls to lower through
  the runtime helper.
- Planning updates: `planning/STATUS.json`, `planning/state.md`,
  `planning/decisions.md`, and `planning/ARCHITECT_BRIEFING.md`.
- Not implemented: `docs/language-spec-v0.27.md`,
  `examples/18_Numerical_Computing_with_Native_API.amx`, examples TOC,
  README/help updates, and Sprint 157 closeout.

## Validation evidence

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun run build` | Repository root | Exit 0. Offline diagram runtime reported 11 inputs and excluded `numpy-ts`. |
| `bun test tests/transpiler.test.ts tests/nativeApiRuntime.test.ts tests/nativeApi.test.ts tests/examples.test.ts` | Repository root | Initial run: 64 passed / 6 failed (1,064 expectations). After the root build and focused changes, runs reported 69 passed / 1 failed (1,121 expectations). |
| `$ErrorActionPreference = 'Stop'; $file = 'src\renderer\diagramBrowserRuntime.ts'; Write-Output ('Bytes: ' + (Get-Item $file).Length); Write-Output ('SHA256: ' + (Get-FileHash $file -Algorithm SHA256).Hash); Write-Output ('Git blob: ' + (& git hash-object $file))` | Repository root | Before and after build: 83,556 bytes; SHA-256 `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`; Git blob `09126f86625592e71b025e88ad542e78195677cb`. |

Focused failure progression:

1. Initial run: an old catalog test expected transpilation rejection; the new
   fixture attempted an unsupported function capture; strict generated-code
   checks saw stale `dist/transpilerRuntime.d.ts`; and an imported-measurement
   test asserted the old static function-export layout.
2. After updating the directly related expectations/fixture and running the
   root build, focused tests reported 69/1. An imported function returning
   `an.random.random(an.random.default_rng(seed), count)` was rejected as
   `AMX3002: Expected Number[], got NativeResult<array|number>`.
3. The next fixture revision removed the random wrapper and used
   `an.multiply(value, 3)` in an imported `Number` function. Focused tests
   still reported 69/1: `AMX3002: Expected Number, got Number[]`.
4. Replacing the operation with `an.abs(value)` reproduced the same
   `Number[]` versus `Number` failure (69/1). This additional probe did not
   resolve the blocker; no further repair or validation was attempted.

The final blocker arises during `transpileDocument` document checking, before
generated code compilation or execution. The current S157 scope does not own
`src/typechecker/checkDocument.ts` or catalog result semantics, so the Builder
stopped for an Architect replan rather than changing those boundaries.

## Pre/post inventory

Read-only recursive inventories were taken for the authorized roots; no cache,
temp, or output cleanup/restoration occurred.

| Root | Pre-run files / bytes | Post-run files / bytes |
| --- | ---: | ---: |
| Root `dist` | 300 / 8,322,493 | 300 / 8,334,629 |
| Root `node_modules/.cache` | 3,235 / 6,913,525 | 3,506 / 7,551,686 |
| Desktop `build` | 99 / 304,951,431 | 99 / 304,951,431 |
| Desktop `.hutch` | 267 / 2,967,194 | 267 / 2,967,194 |
| Desktop `dist` | 76 / 47,461,490 | 76 / 47,461,490 |
| Desktop `artifacts` | 4 / 120,153,605 | 4 / 120,153,605 |
| Desktop `test-results` | 1 / 45 | 1 / 45 |
| Desktop `node_modules/.vite` | 76 / 57,387,266 | 76 / 57,387,266 |
| VS Code `out` | 48 / 20,362,021 | 48 / 20,362,021 |
| VS Code `dist` | 2 / 16,498,014 | 2 / 16,498,014 |
| VS Code `.vscode-test` | 4,748 / 1,479,112,267 | 4,748 / 1,479,112,267 |
| Resolved OS temp | 1,922 / 707,517,873 | 1,924 / 707,664,876 |

## Not run / residuals

- Not run after the halt: `bun run check:native-api-catalog`, full root
  `bun test`, CLI example transpilation, desktop typecheck/tests/web build,
  VS Code compile/test, and `git diff --check`.
- Preserve S156's VS Code 32/1 Windows EBUSY cleanup result and desktop
  Playwright pre-start failure. Neither runner was touched or reclassified.
- No release, publication, deployment, distribution, certification, clean
  host/UI, or Sprint 157 completion claim is made.
