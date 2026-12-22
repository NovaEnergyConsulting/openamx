# Sprint 155 Builder Evidence — Stage 2 Halted on Protected Output

**Status:** STAGE 2A PAUSED after two focused repair attempts on a
transitive-call source-location test. The revised Stage 2A gate and command
scope were approved. No Stage 2A build was run, and the protected generated
diagram file was not changed during Stage 2A.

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

## Stage 2A test halt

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
| `bun test tests/diagram.test.ts tests/nativeApi.test.ts tests/measurements.test.ts tests/listSemantics.test.ts` | Repository root | Stage 2A first exit 1: 71/2; repair 1 exit 1: 72/1; repair 2 exit 1: 72/1. Remaining failure is the transitive native-call column expectation (actual 1, expected 44). |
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
has not yet been re-verified after isolation because the Stage 2A tests did
not pass.

## Plan corrections

The S153 FFT Measurement rule cannot be represented by the current AMX
Measurement model for Complex results. The Architect amended the S155 packet
per Lead Developer decision. Stage 1 also exposed a stale `ArrayInput`
signature-category interpretation in S154's catalog checker; this was
corrected and covered by focused tests. The first Stage 2 build pulled the
native runtime into the protected diagram bundle and changed its generated
output substantially. The Lead Developer chose replan isolation and did not
accept the generated output. The Architect must revise the runtime boundary
before Builder work resumes. Stage 2A now isolates the executor, but its
transitive diagnostic points to the function declaration start (line 2,
column 1) rather than the native call token (column 44). The Lead Developer
accepts that source context; the Architect must amend the S155 test/acceptance
wording before Builder work resumes.
