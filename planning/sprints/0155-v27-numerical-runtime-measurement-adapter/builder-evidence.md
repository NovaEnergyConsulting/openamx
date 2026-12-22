# Sprint 155 Builder Evidence — Stage 2 Halted on Protected Output

**Status:** STAGE 2 PAUSED pending separate approval for the protected
generated diagram runtime change. Stage 1 passed its review checkpoint and
Stage 2 code-gate approval was received. No source or generated file was
manually edited, restored, or cleaned after the build changed the protected
output; only planning evidence was recorded.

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
- The original worktree was clean at commit start. Current changes include
  Architect planning updates, the Stage 1 files below, and S155 evidence;
  Stage 2 runtime files changed as listed below, but runtime tests and smoke
  files have not been added.
- Stage 1 changed files: `src/numeric/nativeApi.ts`,
  `scripts/check-native-api-catalog.ts`, `src/typechecker/checkDocument.ts`,
  and `tests/nativeApi.test.ts`.
- Stage 2 changed files before the stop: `src/runtime/environment.ts`,
  `src/runtime/evaluateExpression.ts`, and new
  `src/runtime/nativeApiRuntime.ts`. No Stage 2 test or smoke file was added.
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

## Plan corrections

The S153 FFT Measurement rule cannot be represented by the current AMX
Measurement model for Complex results. The Architect amended the S155 packet
per Lead Developer decision. Stage 1 also exposed a stale `ArrayInput`
signature-category interpretation in S154's catalog checker; this was
corrected and covered by focused tests. The first Stage 2 build pulled the
native runtime into the protected diagram bundle and changed its generated
output substantially. The Lead Developer chose replan isolation and did not
accept the generated output. The Architect must revise the runtime boundary
before Builder work resumes.
