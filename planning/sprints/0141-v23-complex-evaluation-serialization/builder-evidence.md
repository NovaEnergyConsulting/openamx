# Sprint 141 Builder Evidence

## Status and Recommendation

Implementation and authorized focused verification are complete at the evidence scope below. **Builder recommendation: IMPLEMENTED; RECOMMEND ACCEPTANCE/CLOSEOUT WITH RECORDED LIMITATIONS.** The Product Owner subsequently ACCEPTED/CLOSED Sprint 141; the separate disposition is recorded below. This evidence and disposition do not accept V0.23 as a whole and grant no release, publication, deployment, distribution, or platform-certification authority.

## Authorization and Baseline

- Product Owner authorized Sprint 141 implementation, bounded read-only dependency research, and then exact addition/installation of `complex.js@2.4.3` in root `package.json` and `bun.lock`, with isolated root/generated/desktop qualification.
- Initial repository root: `C:\Users\gamez\Programming\openamx`; branch `feat/create-v0.23`; commit `c6fbd32cb98eae3109aca4589df9cc6a6be71e5a`; `git status --short --untracked-files=all` was empty.
- Host/toolchain: Windows x64; Bun 1.4.5; Node v24.13.1; TypeScript 5.9.3. Root package version remains 0.22.0.
- Authorized source/test paths are the changed paths listed below. Dependency changes were limited to root `package.json` and `bun.lock`; no `desktop-app` manifest or lockfile change was required.
- Evidence root: `planning/sprints/0141-v23-complex-evaluation-serialization/artifacts/run-01/`. Transpiler tests used `OPENAMX_S123_ARTIFACT_ROOT=planning/sprints/0141-v23-complex-evaluation-serialization/artifacts/run-01/transpiler-tests`; output tests used `OPENAMX_S141_ARTIFACT_ROOT=planning/sprints/0141-v23-complex-evaluation-serialization/artifacts/run-01/output-tests`.
- Retry policy: no cap within the authorized scope. First failures and retries are recorded in [attempt-history.md](artifacts/run-01/attempt-history.md); raw transcripts and generated fixture logs remain under `artifacts/run-01/`.
- No version bump, release, full root suite, `dist` refresh, publication, deployment, distribution, certification, or post-implementation public network activity was performed. Public network use was limited to the separately authorized read-only package/license research.

## Dependency Qualification

- Candidate: `complex.js@2.4.3`, pinned exactly as a root runtime dependency. Bun lock entry integrity: `sha512-UrQVSUur14tNX6tiP4y8T4w4FeJAX3bi2cIv0pu/DTLFNxoq7z2Yh83Vfzztj6Px3X/lubqQ9IrPp7Bpn6p4MQ==`.
- License: MIT. Verified against the exact package artifact at [complex.js 2.4.3 LICENSE](https://unpkg.com/complex.js@2.4.3/LICENSE) and exact [package metadata](https://unpkg.com/complex.js@2.4.3/package.json); the npm package page also reports version 2.4.3 and MIT. The package exposes ESM at `dist/complex.mjs` and bundled TypeScript declarations; its package metadata lists no runtime dependencies.
- Numerical model: JavaScript Number / IEEE-754 double precision. The API provides add/subtract/multiply/divide/power, principal square root, natural complex log, exp, sin/cos, conjugate, and argument. `sqrt(-4+0i)=[0,2]`; `(-1+0i)^0.5` returned a real rounding residue near zero and imaginary component 1; `log(-1+0i)` returned `i*pi`.
- Adapter normalization required and implemented: use exact component comparison rather than the library's epsilon-based `equals`; normalize signed zero before branch-sensitive calls and map `arg` into `(-pi, pi]`; reject zero division, zero to a negative exponent, `arg(0)`, and `log(0)` before library sentinels escape; reject all non-finite results as `AMXSL002` and domain errors as `AMXSL001`, with source locations. Complex log scales the library's natural log by `1/ln(10)` to preserve the AMX base-10 contract.
- `complex.js` 2.4.3 `abs(1e-200)` returned zero, and its own argument for `-1-0i` returned `-pi`; the adapter uses `Math.hypot` for stable magnitude and normalizes signed zero/branch range. Results are immutable OpenAMX-branded values; third-party instances and exceptions do not escape.
- Availability: Bun ESM import/operation probe passed; strict-compiled generated-runtime parity passed against `src/transpilerRuntime.ts`; the desktop job worker bundled from `desktop-app` successfully to the isolated run root (934 modules, 17.97 MB), and the bundle contains the `complex.js` implementation and OpenAMX brand guard. This qualifies the adapter/package at the tested root, generated-source, and desktop-worker bundle scope; it is not a claim about a refreshed published `dist` package.

## Implementation

- Added frozen, finite, explicitly branded `ComplexValue` construction and a narrow `complex.js` adapter in `src/runtime/complex.ts`. Both signed zeros normalize to positive zero.
- Replaced interpreter/emitter S139 refusals. Added real promotion, unary signs, `+ - * /`, exact equality/inequality, principal powers with a real exponent, and the approved `abs`, `conjugate`, `arg`, `sqrt`, `exp`, `log`, `sin`, and `cos` overloads.
- Preserved Number-only behavior, including base-10 `log(Number)` and existing `sqrt(Number)` domain behavior. No parser/syntax change, new coercion, Complex exponent, ordering operator, or Complex string interpolation was added.
- Runtime function/record/type-test validation, generated runtime values/descriptors, and report-view snapshots recognize the private brand. Report/value display and CSV use canonical text. Typed JSON emits exactly `{real, imaginary}` at top level and nested locations, never the internal brand. Existing CSV quoting and output-shape checks remain in place.
- `tests/outputData.test.ts` now places its temporary files under the authorized S141 artifact root when configured, avoiding repository-root temporary output.

## Verification

All commands ran on Windows x64. Root commands ran from `C:\Users\gamez\Programming\openamx`; the desktop bundle command ran from `C:\Users\gamez\Programming\openamx\desktop-app`.

| Check | Command | Result |
| --- | --- | --- |
| Dependency installation | `bun add --exact complex.js@2.4.3` | PASS; root manifest and lockfile only |
| Root adapter ESM probe (repository root) | `bun -e "import Complex from 'complex.js'; const sqrt = new Complex(-4, 0).sqrt(); const power = new Complex(-1, 0).pow(0.5); const log = new Complex(-1, 0).log(); const dividedByZero = new Complex(1, 0).div(0); const smallMagnitude = new Complex(1e-200, 0).abs(); const negativeAxisArg = new Complex(-1, -0).arg(); console.log(JSON.stringify({ sqrt: [sqrt.re, sqrt.im], power: [power.re, power.im], log: [log.re, log.im], dividedByZero: [dividedByZero.re, dividedByZero.im], smallMagnitude, negativeAxisArg }));"` | PASS after the initial PowerShell-quoting failure; branch/domain observations recorded above and in attempt history |
| Adapter focused tests | `bun test tests/v14MathLibrary.test.ts` | PASS, 8/0 |
| Interpreter/checker/report/math slice | `bun test tests/evaluator.test.ts tests/functionBodyTypeChecking.test.ts tests/v14MathLibrary.test.ts` | PASS, 151/0 before report-view edge additions; later expanded coverage is included in the final suite |
| JSON/CSV/report value slice | `bun test tests/outputData.test.ts tests/valueSerialization.test.ts` with `OPENAMX_S141_ARTIFACT_ROOT` set | PASS, 13/0 |
| Generated parity slice | `bun test tests/transpiler.test.ts` with `OPENAMX_S123_ARTIFACT_ROOT` set | PASS, 23/0; strict TypeScript compile, values/functions/operators, JSON/CSV parity, source-located domain parity, and branded report-view parity |
| Final focused suite | `bun test --timeout=15000 tests/functionBodyTypeChecking.test.ts tests/evaluator.test.ts tests/v14MathLibrary.test.ts tests/outputData.test.ts tests/valueSerialization.test.ts tests/transpiler.test.ts` with both artifact-root variables set | PASS, 189 tests, 0 failures, 956 expectations |
| Root no-emit typecheck | `bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json` | PASS, exit 0 |
| Desktop worker bundle | `bun build src/bun/jobWorker.ts --target=bun --outfile=../planning/sprints/0141-v23-complex-evaluation-serialization/artifacts/run-01/desktop-jobWorker.js` | PASS, 934 modules, 17.97 MB; output stayed out of `desktop-app/dist` |
| Editor diagnostics | VS Code `get_errors` on changed source/test files | No errors in final scan |
| Whitespace | `git diff --check` | PASS; Git reported only its existing LF-to-CRLF working-copy warnings for `package.json` and `bun.lock` |

The full root suite, root build, desktop UI suite, editor suites, `dist` refresh, and release checks were not run; they are outside this S141 focused authorization or explicitly deferred. Generated parity uses the source runtime, preserving the S140 generated-build limitation.

## Changed Paths

- `package.json`, `bun.lock`
- `src/runtime/complex.ts` (new), `src/runtime/environment.ts`, `src/runtime/evaluateExpression.ts`, `src/runtime/outputData.ts`, `src/runtime/standardLibrary.ts`, `src/runtime/valueSerialization.ts`
- `src/transpiler/emit.ts`, `src/transpilerRuntime.ts`, `src/typechecker/checkDocument.ts`
- `tests/evaluator.test.ts`, `tests/functionBodyTypeChecking.test.ts`, `tests/outputData.test.ts`, `tests/transpiler.test.ts`, `tests/v14MathLibrary.test.ts`, `tests/valueSerialization.test.ts`
- `planning/sprints/0141-v23-complex-evaluation-serialization/builder-evidence.md`
- Raw attempt transcripts, generated parity fixtures, isolated output-test root, and desktop bundle under `planning/sprints/0141-v23-complex-evaluation-serialization/artifacts/run-01/`

No unrelated path, historical sprint evidence, accepted S139/S140/V0.22 record, desktop manifest, package version, or release artifact was changed.

## Criterion Recommendation

| Criterion | Evidence | Builder recommendation |
| --- | --- | --- |
| Finite branded runtime and real promotion | Adapter tests, evaluator suite, generated parity | PASS |
| Unary signs, arithmetic, exact equality, real-exponent principal powers | Evaluator and generated parity tests; epsilon-below exact inequality asserted | PASS |
| Approved functions and Number compatibility | Complex branch/domain tests and existing Number math regressions | PASS |
| Domain/non-finite diagnostics and source locations | Interpreter tests and generated invalid-call parity | PASS |
| Canonical display, report view, JSON, CSV, nested output | HTML table, value formatter, typed JSON/CSV and generated parity tests | PASS |
| Runtime output validation and no internal brand leakage | Plain-object rejection and exact `{real, imaginary}` serializer tests | PASS |
| Dependency license/numerics/adapter/runtime availability | Exact package metadata/license; adapter overrides; root Bun import; generated test; desktop bundle | PASS AT EVIDENCED SCOPE |
| Accepted syntax, static operator contract, and Number semantics unchanged | No parser edits; existing checker/math regression tests pass; interpolation rejection retained | PASS |
| S139/S140/V0.22 disposition and residual preservation | No historical files edited; S140 limits remain recorded below | PASS |
| Release authority boundary | No release/package build, version change, publication, deployment, distribution, or platform certification; the isolated desktop worker bundle was dependency qualification only | PASS |

## Limitations and Handoff

- Preserve S140 limitations unchanged: DST gap/ambiguity behavior was not exercised; generated parity used source runtime without a package build or `dist` refresh; and no post-recovery status/tests were run. These remain S140 evidence limits, not resolved S141 findings.
- Evidence is Windows x64 and the focused direct bundle/runtime scope only; no full root build, full test suite, alternate host, or released-package `dist` verification is claimed.
- The Product Owner accepted S141 as recorded below; this does not accept V0.23 as a whole. No release/version/publication/deployment/distribution/platform-certification authority follows from this work.

## Product Owner Closeout (2026-12-02)

The Product Owner stated: “This sprint is complete, accepted and can be
closed.” **Disposition: ACCEPTED/CLOSED for Sprint 141.** Accept this Builder
evidence with the recorded limitations above. This is S141 closeout only, not
V0.23-wide acceptance. Preserve S139/S140 and V0.22 dispositions and residuals
unchanged. No release, version bump, publication, deployment, distribution,
public network operation, or platform-certification authority follows.