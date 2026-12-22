# Sprint 155 Builder Evidence — Stage 2B Runtime Completion (2026-12-22)

**Status:** ACCEPTED/CLOSED WITH RECORDED RESIDUALS by the Product Owner on
2026-12-22. Catalog, focused/root, diagram, portable Node, and desktop checks
passed. Two authorized VS Code host runs reported 31 passing and 1 failing on
Windows `EBUSY` while removing a temporary workspace directory; this remains
an accepted test-runner residual, not a pass. No release or visual acceptance
is claimed.

## Product Owner closeout

- The Product Owner directed: "Flag this sprint as completed and accepted."
- Sprint 155 is accepted and closed with the VS Code EBUSY result recorded.
  Preserve S153's matching 31/1 result and S154's distinct 32/0 baseline.
- No runner repair, release, publication, deployment, visual UI acceptance,
  or platform certification is implied.

## Stage 2B code gate and amendments

- The operator approved the Stage 2B runtime adapter, runtime tests, and
  portable Node smoke, together with Bun metadata, inventory, build, root,
  Node, desktop, and VS Code command scope.
- The operator subsequently approved `src/runtime/evaluateExpression.ts`
  narrowly to validate actual values against private
  `NativeResult<...>` categories; no public `CheckedType` union was added.
- The operator approved `scripts/check-native-api-catalog.ts`, generated
  `src/numeric/nativeApi.ts`, and `tests/nativeApi.test.ts` to preserve every
  result element category in dtype unions, plus
  `bun run scripts/check-native-api-catalog.ts --write-catalog`.
- The operator approved `src/typechecker/checkDocument.ts` to permit inferred
  lists containing private `NativeResult` leaves (while still blocking
  `NativeGenerator`, `NativeUnknown`, and `NativeObject` from lists/records,
  annotations, and exports), preserve ambiguous array overloads as private
  `NativeResult<array>`, and classify array results with explicit dtype
  arguments without changing public types.
- No package manifest, lockfile, package version, transpiler, module loader,
  desktop/VS Code integration source, or release surface was changed.

## Stage 2B implementation

- Completed the existing adapter in `src/runtime/nativeApiRuntime.ts`:
  fixed catalog lookup, scalar `ArrayInput` conversion, dtype validation,
  actual scalar/array/Complex normalization, safe explicit seed validation
  before package invocation, and physical-to-display Measurement
  reconstruction. Affine subtraction preserves the left scale without
  applying its offset.
- Measurement rule handling covers comparisons, dimensional arithmetic,
  dimensionless functions, unit-preserving operations, selection, aggregates
  and statistics, linear products/inverse/determinant/trace, copy,
  differences, seeded randomness, explicit rejection, and the amended FFT
  shift boundary. `fftshift`/`ifftshift` return the reordered original
  Measurement leaves; FFT Complex outputs stay Complex.
- Added runtime validation for private `NativeResult<...>` alternatives and
  inferred nested result leaves. Updated the catalog parser to retain all
  Boolean/Complex/Number dtype categories instead of collapsing a union to
  Boolean.
- Added focused runtime tests and the direct Node smoke script. The smoke
  registers a narrow Node ESM resolver for the extensionless imports in the
  built TypeScript output, then imports and evaluates the built root modules.
- The final generated diagram output came only from the approved root/desktop
  build scripts. It measures 83,556 bytes, Git blob
  `09126f86625592e71b025e88ad542e78195677cb`, SHA-256
  `2FBD331995C107E99A7CA688B4075E4D870D37D7282A26232C775B8212E8A89D`.
  Both root and desktop web builds reported 11 diagram inputs and no
  `numpy-ts`.

## Stage 2B exact validation commands and results

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun -e "for (const request of ['latest','1.8.0']) { const response=await fetch('https://registry.npmjs.org/numpy-ts/'+request); if(!response.ok) throw new Error(request+' registry status '+response.status); const data=await response.json(); console.log(JSON.stringify({request,version:data.version,license:data.license,engines:data.engines,exports:request==='1.8.0'?data.exports:undefined,integrity:data.dist?.integrity})); }"` | Repository root | Exit 0. Latest and pinned both `1.8.0`, MIT, Node `>=22`; exact integrity matches S153. Exact export map and output are in [`stage2b-package-metadata.jsonl`](./evidence/stage2b-package-metadata.jsonl). |
| `bun run scripts/check-native-api-catalog.ts --write-catalog` | Repository root | Exit 0; regenerated catalog data from 2,047 accepted inventory rows. |
| `bun run check:native-api-catalog` | Repository root | Exit 0; 406 canonical paths, 1,203 proposed rows, 844 exclusions, and 700 pinned package files verified. |
| `bun test tests/nativeApiRuntime.test.ts` | Repository root | Final exit 0; 8 passed, 0 failed, 91 expectations. |
| `bun test tests/nativeApiRuntime.test.ts tests/nativeApi.test.ts tests/measurements.test.ts tests/listSemantics.test.ts` | Repository root | Final exit 0; 54 passed, 0 failed, 910 expectations. |
| `bun test tests/diagram.test.ts` | Repository root | Exit 0; 28 passed, 0 failed, 297 expectations. |
| `bun run build` | Repository root | Exit 0; TypeScript build passed; `Offline diagram runtime PASS: 11 inputs; numpy-ts excluded.` |
| `bun test` | Repository root | Final exit 0; 869 tests across 59 files, 6,861 expectations; no failing tests. |
| `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe --version` | Repository root | Exit 0; `v22.23.2`. |
| `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\scripts\smoke-native-api-node.mjs` | Repository root | Final exit 0; `Native API Node smoke PASS: numeric, Measurement, Complex FFT, seeded Generator; handle excluded.` First run exposed Node's extensionless ESM resolution failure; the smoke script was narrowly updated and the authorized rerun passed. |
| `bun run typecheck` | `desktop-app/` | Exit 0; `electrobun prepare` and `vue-tsc --noEmit` completed. |
| `bun run test` | `desktop-app/` | Exit 0; 9 passed, 0 failed, 112 expectations; RPC, service, serialization, and workflow contracts passed. |
| `bun run build:web` | `desktop-app/` | Exit 0; 4,130 Vite modules built; generated diagram check again reported 11 inputs and no `numpy-ts`. Vite emitted a non-failing large-chunk warning; worker, guide, Sharp runtime, and PDF fonts staged. |
| `bun run test` | `vscode-extension/` | Two authorized runs, both exit 1; 31 passing, 1 failing. The same `resolves imports from nested files within the containing workspace folder` test failed with Windows `EBUSY` while removing a temporary `openamx-workspace-import-*` directory. S153 recorded the same 31/1 EBUSY; S154's separate baseline was 32/0. No runner repair or further retry was attempted. |
| `git diff --check` | Repository root | Exit 0; no whitespace errors. Git warned that `src/numeric/nativeApi.ts` and `src/renderer/diagramBrowserRuntime.ts` may be converted from LF to CRLF. |

## Stage 2B first failures and repairs

- The first focused run reported 46 passing / 5 failing. The new test used
  catalog-excluded `an.divmod`; a scalar array argument was not wrapped as a
  backend array; and actual private result alternatives were rejected by the
  runtime value boundary. Tests were corrected to use a proposed multi-array
  operation, scalar ArrayInput conversion was fixed, and the operator
  approved the narrow private `NativeResult` runtime validation addition.
- Subsequent runs exposed that the catalog parser kept only Boolean from
  FFT's Boolean/Complex/Number dtype union, and the checker rejected a private
  result category nested as an inferred list element. The operator approved
  the catalog generator/data/test and checker amendments; the catalog now
  records all three result element categories, and inferred private result
  leaves are accepted while internal annotations/exports remain forbidden.
- Additional focused failures found overload ambiguity collapsing a nested
  array output to `List<Number>`, explicit Boolean dtype output inferred as
  Number, a missing `operation` argument in dtype validation, and an
  `AmxError` assertion using an object matcher that does not inspect fields.
  The checker now preserves ambiguous array-only results privately, explicit
  dtype results are checked as private runtime alternatives, the guard was
  fixed, and assertions check source fields individually. Final focused
  validation passed.
- The first Node smoke failed on extensionless ESM imports in built output.
  The smoke now registers a narrow resolver for extensionless relative
  `.js` modules and passed on the existing portable Node 22.23.2 runtime.
- One final authorized VS Code revalidation after the checker refinement
  reproduced the same EBUSY failure (31/1); it is unrelated to S155 runtime
  behavior and S153 records the same result. The S154 32/0 result is preserved
  separately. No further retry or runner repair was attempted.

## Stage 2B inventory evidence

Pre-run snapshots:
[`stage2b-pre-run-inventory.csv`](./evidence/stage2b-pre-run-inventory.csv),
[`stage2b-pre-run-inventory-roots.csv`](./evidence/stage2b-pre-run-inventory-roots.csv),
and
[`stage2b-pre-run-metadata.json`](./evidence/stage2b-pre-run-metadata.json).
Post-run snapshots and root delta:
[`stage2b-post-run-inventory.csv`](./evidence/stage2b-post-run-inventory.csv),
[`stage2b-post-run-inventory-roots.csv`](./evidence/stage2b-post-run-inventory-roots.csv),
[`stage2b-post-run-delta-by-root.csv`](./evidence/stage2b-post-run-delta-by-root.csv),
and
[`stage2b-post-run-metadata.json`](./evidence/stage2b-post-run-metadata.json).

The pre-run inventory recorded 97,004 files across 17 roots and an 82,384-byte
diagram runtime. The final post-run inventory recorded 95,742 files across 18 roots;
the diagram runtime is 83,556 bytes and the build graph excludes `numpy-ts`.
The changed inventory includes Bun cache growth, generated root/desktop/VS
Code outputs, and OS-temp additions/removals by the test runners. The Builder
did not clean or restore any output/cache/temp roots. The VS Code log also
referenced `D:\AppData\Local\Temp`; that path was not included in the Stage
2B pre-run root list and was absent in the post-run root check (it was
previously observed absent in Stage 2A evidence). This limitation is recorded;
no files were created, removed, or restored there by the Builder. A separate
VS Code revalidation pre/post inventory is in
[`stage2b-vscode-revalidation-pre.csv`](./evidence/stage2b-vscode-revalidation-pre.csv),
[`stage2b-vscode-revalidation-pre-roots.csv`](./evidence/stage2b-vscode-revalidation-pre-roots.csv),
[`stage2b-vscode-revalidation-pre-metadata.json`](./evidence/stage2b-vscode-revalidation-pre-metadata.json),
[`stage2b-vscode-revalidation-post.csv`](./evidence/stage2b-vscode-revalidation-post.csv),
[`stage2b-vscode-revalidation-post-roots.csv`](./evidence/stage2b-vscode-revalidation-post-roots.csv),
[`stage2b-vscode-revalidation-delta.csv`](./evidence/stage2b-vscode-revalidation-delta.csv),
and
[`stage2b-vscode-revalidation-post-metadata.json`](./evidence/stage2b-vscode-revalidation-post-metadata.json).

## Stage 2B plan corrections

- The packet did not fully connect S154's private `NativeResult<...>` static
  alternatives to runtime-value validation, inferred nested arrays, or
  explicit dtype outputs. The operator approved narrowly scoped amendments
  to the evaluator, checker, catalog parser, generated metadata, and focused
  tests; the public `CheckedType` union remains unchanged.
- The catalog parser treated a dtype union containing `"bool"` as Boolean
  only, despite the same union allowing Complex and Number. The regenerated
  catalog now preserves each declared leaf category.
- The portable Node smoke needed to resolve extensionless relative imports
  emitted by the root TypeScript build. Its local Node module hook handles
  only those relative `.js` imports; the exact portable runtime passed.
- The VS Code host suite produced the historical Windows EBUSY temp-cleanup
  failure. One final revalidation reproduced it; the Product Owner accepted it
  as a recorded residual. The Builder did not modify the runner or retry again.

## Stage 2A isolation checkpoint (historical)

## Stage 2 stop condition

- The first `bun run build` after Stage 2 edits exited 2 with two TypeScript
  diagnostics in `src/runtime/nativeApiRuntime.ts` (TS2322 and TS2345).
- Before `tsc` failed, the build regenerated
  `src/renderer/diagramBrowserRuntime.ts`; its Git blob changed from
  `7bf9b08ff6b24b2333985afbc7b44a2da86f9158` (80,283 bytes) to
  `1406b1f622133e1072c5457af9e31f09f4f9088b` (8,782,086 bytes), SHA-256
  `B42948345B1EB447055B9B1F36623A86A01142952C241FD927B6551AB21EF45B`.
- Per the S155 stop condition, Builder did not retry the build, edit or restore
  the generated file, or run further tests. The Lead Developer chose a replan
  to isolate the numerical runtime from the diagram bundle. The changed output
  remains untouched and unaccepted.

## Stage 2A revalidation

- The approved isolation changes remove the static adapter import from the
  shared evaluator, inject the executor in normal document evaluation, and
  guard diagram frame expressions against direct/transitive native calls.
- The first authorized focused command
  `bun test tests/diagram.test.ts tests/nativeApi.test.ts tests/measurements.test.ts tests/listSemantics.test.ts`
  exited 1 with 71 passing and 2 failing tests. One test incorrectly relied on
  a function closing over a local binding; the other assertion expected an
  object matcher to inspect an `AmxError`.
- Repair attempt 1 passed the binding as an explicit function parameter and
  checked diagnostic fields individually. The rerun exited 1 with 72 passing,
  1 failing; the remaining assertion expected the transitive `an.size` token
  at line 2, column 44.
- Repair attempt 2 preferred the call's first `pathSources` location over its
  expression source. The rerun still exited 1 with 72 passing, 1 failing:
  the function-body AST provides line 2, column 1 (the function declaration
  start), not column 44. The source-located diagnostic is emitted before
  rendering, but the test's more precise location criterion remains unmet.
- Per the two-attempt limit, Builder stopped. No third test correction, root
  build, diagram-bundle proof, or Stage 2B runtime test was run.
- The Lead Developer then accepted the declaration-start location as
  sufficient source context and directed the Architect to amend the
  test/acceptance wording. This decision does not authorize a third repair;
  Builder remains paused for the amended packet and a revised code gate.
- The amended packet explicitly permits the declaration-start source location.
  The single authorized revalidation `bun test tests/diagram.test.ts` passed
  28/0 with 297 expectations. This is a revalidation, not a retry-budget reset.
- The subsequent authorized `bun run build` passed and reported
  `Offline diagram runtime PASS: 11 inputs; numpy-ts excluded.` The generated
  diagram bundle is now safe; Stage 2B remains separately gated.

## Policy and implementation summary

- The Lead Developer's policy is recorded in the amended S155 requirements,
  blueprint, acceptance, and handoff: reject Measurement inputs for every
  `an.fft.*` operation except value-preserving `fftshift` and `ifftshift`.
- Stage 1 added shared rule identifiers and assignments for all 406 proposed
  paths, catalog completeness checks, rule-based static Measurement logic,
  and focused catalog/static regressions.
- The S153 FFT Measurement ambiguity is resolved in the planning packet.
  Stage 2 runtime behavior remains gated for operator review and approval.

## Starting state and package

- Branch: `feat/create-v0.27`.
- Starting commit: `6f2c8bb708b092c6c251b154615fa2bdc9c4f038`.
- The Stage 2A starting commit is `5aaec47a14b4752beb9b9a7ec8bae0917cbe01bc`
  on `feat/create-v0.27`; the worktree was clean apart from the lifecycle
  marker update after gate approval. The original Stage 2 generated-output
  change is committed in the preceding baseline and remains unaccepted.
- Stage 1 changed files: `src/numeric/nativeApi.ts`,
  `scripts/check-native-api-catalog.ts`, `src/typechecker/checkDocument.ts`,
  and `tests/nativeApi.test.ts`.
- Stage 2A changed files before the stop: `src/runtime/environment.ts`,
  `src/runtime/evaluateExpression.ts`, `src/runtime/evaluateDocument.ts`,
  `src/runtime/diagramModel.ts`, `scripts/build-diagram-runtime.ts`,
  `tests/diagram.test.ts`, and the existing
  `src/runtime/nativeApiRuntime.ts`. No Stage 2B test or smoke file was added.
- Host: Windows `10.0.26300.0`, PowerShell `5.1.26100.10248`, Bun `1.4.5`,
  PATH Node `v24.13.1`, VS Code CLI `1.151.1` x64, portable Node `v22.23.2`.
- The root remains pinned to exact `numpy-ts@1.8.0` and S153 integrity
  `sha512-ZhVAy86NHvUoxYS2Kbl2tOODXTXLafyuZG5TpvgGiv8H67ObS8v78RlQHqG5DBpv3tEWUhcd8kTgqBLnFXKjig==`.
- `%TEMP%` and `%TMP%` both resolved to
  `C:\Users\gamez\AppData\Local\Temp`. No npm commands, install commands,
  cleanup, or restoration were performed.

## Exact validation commands and results

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun -e "for (const request of ['latest','1.8.0']) { const response=await fetch('https://registry.npmjs.org/numpy-ts/'+request); if(!response.ok) throw new Error(request+' registry status '+response.status); const data=await response.json(); console.log(JSON.stringify({request,version:data.version,license:data.license,engines:data.engines,exports:request==='1.8.0'?data.exports:undefined,integrity:data.dist?.integrity})); }"` | Repository root | Exit 0; both metadata records are version `1.8.0`, MIT, Node `>=22`; exact integrity matches S153. |
| `bun -e "for (const request of ['latest','1.8.0']) { const response=await fetch('https://registry.npmjs.org/numpy-ts/'+request); if(!response.ok) throw new Error(request+' registry status '+response.status); const data=await response.json(); console.log(JSON.stringify({request,version:data.version,license:data.license,engines:data.engines,exports:request==='1.8.0'?data.exports:undefined,integrity:data.dist?.integrity})); }` | Repository root | Stage 2 recheck exit 0; latest and pinned remain `1.8.0`, integrity unchanged. |
| `bun run check:native-api-catalog` | Repository root | Exit 0; 406 canonical paths, 1,203 proposed rows, 844 exclusions, and 700 pinned package files verified. |
| `bun test tests/nativeApi.test.ts` | Repository root | Final exit 0; 13 passed, 0 failed, 505 expectations. |
| `bun test tests/nativeApi.test.ts tests/measurements.test.ts tests/listSemantics.test.ts` | Repository root | Final exit 0; 45 passed, 0 failed, 816 expectations. |
| `bun run build` | Repository root | First exit 2 with TS18046 at `checkDocument.ts:1398` and TS2739 at `:1480`; one focused repair changed exponent narrowing and vector typing. Retry exit 0. |
| `bun run build` | Repository root | Stage 2 first attempt exit 2 with TS2322 and TS2345 in `nativeApiRuntime.ts`. The build also changed the protected diagram runtime, so the required stop condition prevented any repair retry. |
| `bun run check:native-api-catalog` | Repository root | Stage 2A exit 0; 406 paths, 1,203 proposed rows, 844 exclusions, 700 package files verified. |
| `bun test tests/diagram.test.ts tests/nativeApi.test.ts tests/measurements.test.ts tests/listSemantics.test.ts` | Repository root | Stage 2A initial runs: exit 1 with 71/2; repair 1 and 2 each exit 1 with 72/1. The failure was the superseded transitive column-44 expectation. |
| `bun test tests/diagram.test.ts` | Repository root | Amended-criterion revalidation exit 0; 28 passed, 0 failed, 297 expectations. |
| `bun run build` | Repository root | Stage 2A exit 0; `scripts/build-diagram-runtime.ts` reported 11 inputs and excluded `numpy-ts`; TypeScript build passed. |
| `git diff --check` | Repository root | Stage 2A exit 0; no whitespace errors (Git emitted its LF-to-CRLF warning for the generated diagram file). |
| `git diff --check` | Repository root | Exit 0; no whitespace errors. Git emitted the existing LF-to-CRLF warning for `src/numeric/nativeApi.ts`. |

The first focused suite run found `ArrayInput` signatures classified as
objects and then one scalar-comparison result inferred as a list. Two focused
repairs normalized the array alias in catalog/checker metadata and made
Boolean inference follow actual scalar/list shape. The final focused suites
passed. No further retry was needed.

## First failures and repairs

- `bun test tests/nativeApi.test.ts` first exited 1 with two failures:
  measurement `fftshift` and numeric `fft` list arguments were rejected
  because `ArrayInput` had been classified as `object`. The first focused
  repair normalized that alias as `array` in the shared catalog and signature
  checker. Its rerun then exposed one separate failure: scalar comparison
  results were inferred as lists. A second focused repair made Boolean result
  shape follow scalar/list inputs; the final run passed 13/0.
- The first `bun run build` exited 2 with TS18046 (unknown exponent) and
  TS2739 (mutable Map expected from a ReadonlyMap). One focused repair used a
  narrowed numeric exponent and a ReadonlyMap variable; the authorized retry
  passed. No second retry was needed.
- The first Stage 2 build exited 2 with TS2322 and TS2345: the empty typed
  Measurement vector was a record instead of a `ReadonlyMap`. The build
  changed the protected generated diagram runtime before reporting these
  errors. Builder stopped immediately; no second attempt was made.

## Inventory evidence

The original authorized pre-run snapshots are
[`pre-run-inventory.csv`](./evidence/pre-run-inventory.csv),
[`pre-run-inventory-roots.csv`](./evidence/pre-run-inventory-roots.csv), and
[`pre-run-metadata.json`](./evidence/pre-run-metadata.json). The post-baseline
snapshots and comparison are
[`post-preimplementation-inventory.csv`](./evidence/post-preimplementation-inventory.csv),
[`post-preimplementation-inventory-roots.csv`](./evidence/post-preimplementation-inventory-roots.csv),
[`post-preimplementation-metadata.json`](./evidence/post-preimplementation-metadata.json),
and
[`preimplementation-inventory-delta-by-root.csv`](./evidence/preimplementation-inventory-delta-by-root.csv).

The pre-run inventory included root `dist` and `node_modules`, Bun install
cache, generated Langium output, parser temp root, desktop artifacts/build/
dist/Hutch/test-results, VS Code out/dist/test roots, Playwright browser
cache, the resolved OS temp root, and the protected generated diagram runtime.
The parser temp root and user-profile VS Code cache path were absent; the
workspace VS Code test cache was present. `%TEMP%` and `%TMP%` were inventoried
once because they resolved to the same physical directory.

The only observed delta was two files / 72,741 bytes added under the OS temp
root during the authorized metadata and focused-test commands. All other
inventoried roots had no file, size, or timestamp changes. Nothing was
cleaned or restored.

During Stage 1, the protected `src/renderer/diagramBrowserRuntime.ts` remained 80,283 bytes
with Git blob `7bf9b08ff6b24b2333985afbc7b44a2da86f9158` and SHA-256
`EFCA882D5477D7DDDC6BF8F6A0558F57412F90794A5B76BBAAF6FBC64AA3BECE`.

Stage 1-specific snapshots are
[`stage1-pre-run-inventory.csv`](./evidence/stage1-pre-run-inventory.csv),
[`stage1-pre-run-inventory-roots.csv`](./evidence/stage1-pre-run-inventory-roots.csv),
[`stage1-pre-run-metadata.json`](./evidence/stage1-pre-run-metadata.json),
[`stage1-package-metadata.jsonl`](./evidence/stage1-package-metadata.jsonl),
[`stage1-post-run-inventory.csv`](./evidence/stage1-post-run-inventory.csv),
[`stage1-post-run-inventory-roots.csv`](./evidence/stage1-post-run-inventory-roots.csv),
[`stage1-post-run-metadata.json`](./evidence/stage1-post-run-metadata.json),
[`stage1-inventory-delta-by-root.csv`](./evidence/stage1-inventory-delta-by-root.csv),
[`stage1-retry1-pre-run-inventory.csv`](./evidence/stage1-retry1-pre-run-inventory.csv),
[`stage1-post-build-inventory.csv`](./evidence/stage1-post-build-inventory.csv),
[`stage1-finaltest-pre-inventory.csv`](./evidence/stage1-finaltest-pre-inventory.csv),
[`stage1-finaltest-post-inventory.csv`](./evidence/stage1-finaltest-post-inventory.csv),
and
[`stage1-finaltest-inventory-delta.csv`](./evidence/stage1-finaltest-inventory-delta.csv).

Across the first Stage 1 tests, the Bun cache added 8 files / 12,393,056
bytes and `%TEMP%` added 3 files / 26,884 bytes. The failed build and retry
increased root `dist` by 35,311 bytes; the final post-build inventory had no
additional cache/node_modules changes. The final focused test run added one
Bun cache file / 191,760 bytes; `%TEMP%` did not change. The protected diagram
runtime hash remained unchanged during Stage 1. No outputs, caches, or temp
files were cleaned or restored.

Stage 2 pre/post snapshots are
[`stage2-pre-run-inventory.csv`](./evidence/stage2-pre-run-inventory.csv),
[`stage2-pre-run-inventory-roots.csv`](./evidence/stage2-pre-run-inventory-roots.csv),
[`stage2-pre-run-metadata.json`](./evidence/stage2-pre-run-metadata.json),
[`stage2-package-metadata.jsonl`](./evidence/stage2-package-metadata.jsonl),
[`stage2-first-build-failure-post-inventory.csv`](./evidence/stage2-first-build-failure-post-inventory.csv),
[`stage2-first-build-failure-post-roots.csv`](./evidence/stage2-first-build-failure-post-roots.csv),
[`stage2-first-build-failure-post-metadata.json`](./evidence/stage2-first-build-failure-post-metadata.json),
and
[`stage2-first-build-failure-delta.csv`](./evidence/stage2-first-build-failure-delta.csv).

The first Stage 2 build changed the diagram runtime from 80,283 bytes to
8,782,086 bytes (Git blob `1406b1f622133e1072c5457af9e31f09f4f9088b`,
SHA-256 `B42948345B1EB447055B9B1F36623A86A01142952C241FD927B6551AB21EF45B`).
Root `dist` grew by 4 files / 17,497,424 bytes; `%TEMP%` grew by 4 files /
126,061 bytes. Bun cache and `node_modules` were unchanged. No cleanup or
restoration was performed.

Stage 2A pre/post-test snapshots are
[`stage2a-pre-run-inventory.csv`](./evidence/stage2a-pre-run-inventory.csv),
[`stage2a-pre-run-inventory-roots.csv`](./evidence/stage2a-pre-run-inventory-roots.csv),
[`stage2a-pre-run-metadata.json`](./evidence/stage2a-pre-run-metadata.json),
[`stage2a-package-metadata.jsonl`](./evidence/stage2a-package-metadata.jsonl),
[`stage2a-retry1-pre-inventory.csv`](./evidence/stage2a-retry1-pre-inventory.csv),
[`stage2a-post-tests-inventory.csv`](./evidence/stage2a-post-tests-inventory.csv),
[`stage2a-post-tests-inventory-roots.csv`](./evidence/stage2a-post-tests-inventory-roots.csv),
and
[`stage2a-post-tests-delta.csv`](./evidence/stage2a-post-tests-delta.csv).
The test runs added 7 Bun cache files / 355,331 bytes and one zero-byte temp
file. Root `dist`, `node_modules`, and the unaccepted diagram runtime were
unchanged during Stage 2A; nothing was cleaned or restored. The bundle graph
has since been re-verified by the successful isolated root build.

Stage 2A pre/post-build snapshots are
[`stage2a-prebuild-inventory.csv`](./evidence/stage2a-prebuild-inventory.csv),
[`stage2a-prebuild-inventory-roots.csv`](./evidence/stage2a-prebuild-inventory-roots.csv),
[`stage2a-prebuild-metadata.json`](./evidence/stage2a-prebuild-metadata.json),
[`stage2a-postbuild-inventory.csv`](./evidence/stage2a-postbuild-inventory.csv),
[`stage2a-postbuild-inventory-roots.csv`](./evidence/stage2a-postbuild-inventory-roots.csv),
[`stage2a-postbuild-metadata.json`](./evidence/stage2a-postbuild-metadata.json),
and
[`stage2a-postbuild-delta.csv`](./evidence/stage2a-postbuild-delta.csv).

The authorized build regenerated the diagram runtime from 8,782,086 bytes
(blob `1406b1f622133e1072c5457af9e31f09f4f9088b`) to 82,384 bytes
(blob `7616107ae4db92ccaeb663bd060e7381af390680`, SHA-256
`BB6C96142E4A784C6B43BFFE5209BB8D81BEBD0C9B704911BCB9D1232DAC6206`).
The metafile contains 11 inputs and zero `node_modules/numpy-ts` inputs.
Root `dist` file count remained 300 and decreased by 17,393,816 bytes;
Bun cache and `node_modules` were unchanged. `%TEMP%` had one file missing and
one size-changed entry, with a net increase of 265,028 bytes; nothing was
cleaned or restored.

## Stage 2A plan corrections (historical)

The S153 FFT Measurement rule cannot be represented by the current AMX
Measurement model for Complex results. The Architect amended the S155 packet
per Lead Developer decision. Stage 1 also exposed a stale `ArrayInput`
signature-category interpretation in S154's catalog checker; this was
corrected and covered by focused tests. The first Stage 2 build pulled the
native runtime into the protected diagram bundle and changed its generated
output substantially. The Lead Developer chose replan isolation and did not
accept the generated output. The Architect must revise the runtime boundary
before Builder work resumes. Stage 2A now isolates the executor; the Lead Developer accepted the
function-declaration start (line 2, column 1) for transitive native-call
diagnostics. The one amended-criterion diagram revalidation and isolated
build passed. Stage 2B's approved implementation and remaining EBUSY
disposition are recorded at the beginning of this evidence.
