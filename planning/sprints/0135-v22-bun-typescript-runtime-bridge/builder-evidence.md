# Sprint 135 Builder Evidence

## Status

Execution status: IMPLEMENTED; focused verification complete on Windows x64
for root Bun 1.4.5 and Hutch-managed Bun 1.4.4. Product Owner disposition:
ACCEPTED/CLOSED WITH RECORDED RESIDUALS on 2026-11-29. S134 remains
ACCEPTED/CLOSED WITH RECORDED RESIDUALS. This evidence does not claim broader
platform support or release authority.

## Authorization and Baseline

- Product Owner authorization: explicit "Authorised. Proceed with the
	implementation" in the S135 handoff conversation, 2026-11-29; constrained by
	this packet's candidate change surface and stop conditions.
- Baseline: `6782364a1606fa95997a196ff3c593610e5cfd0d`, branch
	`feat/create-V0.22.0`.
- Worktree: `C:\Users\gamez\Programming\openamx`. Initial status was clean.
- Changed source/test paths: `src/typechecker/checkDocument.ts`,
	`src/runtime/typescriptBridge.ts`, `src/runtime/evaluateExpression.ts`,
	`src/runtime/evaluateDocument.ts`, `src/runtime/moduleLoader.ts`, and
	`tests/typescriptBlocks.test.ts`. Package metadata and lockfiles were not
	changed.
- Bun CLI: root Bun `1.4.5` at `C:\Users\gamez\.bun\bin\bun.exe`.
- Desktop lane: Hutch `0.30.0`, Electrobun `2.0.7`, cached Hutch-managed Bun
	`1.4.4` at `C:\Users\gamez\.hutch\toolchains\bun\1.4.4\windows-x64\bun.exe`.
- TypeScript: root production dependency `^5.9.3`; lock resolves `5.9.3` per
	accepted S134 evidence. Desktop worker bundle contains the compiler.
- Evidence/output root: `planning/sprints/0135-v22-bun-typescript-runtime-bridge/artifacts/run-01/`.
- Preserve S133/S134 accepted evidence and all S134 raw attempts unchanged.
	S135 raw failures and retries are recorded in this `run-01/` directory.
- Retry policy: no retry cap. Stop for out-of-scope package/engine changes,
	network activity, release-output mutation, or any need for imports, async
	execution, a sandbox/worker boundary, public module result changes, or a
	different record/enum representation.

## Changed Files

| Path | Reason | In authorized scope? |
| --- | --- | --- |
| `src/typechecker/checkDocument.ts` | Internal source-ordered runtime plans; public `ModuleCheckResult` shape unchanged | Yes |
| `src/runtime/typescriptBridge.ts` | Bun transpilation, synchronous per-block bridge, enum objects, writeback and source-located errors | Yes |
| `src/runtime/evaluateExpression.ts` | Reused and hardened recursive runtime validator | Yes |
| `src/runtime/evaluateDocument.ts` | Full analysis/transpile preflight and shared node execution | Yes |
| `src/runtime/moduleLoader.ts` | Prepares every module's TS blocks before graph evaluation and uses shared node walker | Yes; required for CLI/desktop runtime path |
| `tests/typescriptBlocks.test.ts` | Runtime, validation, mutability, source-order, import/input, and module-loader coverage | Yes |
| S135 `builder-evidence.md` and `artifacts/run-01/` | Commands, raw attempts, compiler/worker bundles, CLI smoke artifacts | Yes |

## Runtime Contract Decisions

- Internal plan: each TS node retains its node index/source/body origin,
	visible CheckedTypes and mutability/origin, visible record/enum declarations,
	and annotated output definitions with their declaration locations. The plan
	is separate from the public module-check result.
- API: `new Bun.Transpiler({ loader: 'ts' }).transformSync(source)`. Verified
	under Bun 1.4.4 and 1.4.5. Transform is synchronous, does not execute the
	source, leaves imports unresolved, and throws synchronously for malformed
	syntax. `sourcemap: 'inline'` emitted no source map in either probe.
- Preflight: complete document/module-graph static analysis, then transpile
	every TS node in every module before evaluating any AMX/TS node.
- Bridge: validated identifiers are passed as per-block function parameters;
	only supported values and visible enum value objects are supplied. Mutable
	visible bindings and TS outputs are validated before successful writeback.
	TS `const` object/list outputs are copied and marked immutable so aliases do
	not make their source binding immutable.
- Validation: reuses the AMX validator for finite numbers, exact scalars,
	nullable values, dense ordinary arrays, plain exact-field records, enum
	membership, and RFC 3339 DateTime reassignment. Cycles, accessors, sparse
	arrays, unsupported array properties, and non-plain records are rejected.
- Enums: visible enum objects are null-prototype, frozen objects containing
	only resolved member names/values. Runtime representation remains primitive
	enum values and plain record/list data; no hidden tags were introduced.
- Mutability: S134 static analysis remains authoritative for assignment and
	read-only bindings; returned mutable bindings are recursively validated.
	Trusted code can still use casts or host capabilities; this is not a sandbox.
- Errors: runtime/transpilation failures use `AMX3025` at the TS body origin
	because the tested transform API supplied no source map. Validation failures
	use structured `AMX4003` diagnostics at output/binding locations. The
	`AMX3022` pre-execution rejection is removed from normal evaluation and
	remains only as an invariant error if a TS node lacks a prepared plan.
- Bun floor: Bun 1.4.4 is the oldest locally available and tested runtime and
	is the Hutch-managed desktop lane. The API's first historical release was
	not established because no earlier Bun binary was available and network
	access was not used. Root `engines.bun` remains `>=1.0.0`; no engine change
	was made without separate exact authorization. Earlier versions remain
	unverified.
- CLI: isolated root CLI output compiled under `artifacts/run-01/root-cli-dist`
	and rendered a local mixed-language document under Bun 1.4.4 and 1.4.5. The
	compiled CLI resolved root production TypeScript at runtime.
- Desktop worker: built from `desktop-app/src/bun/jobWorker.ts` with the
	Hutch-managed Bun 1.4.4 build command. The 17,917,807-byte bundle contains
	`typescript/lib/typescript.js` (`createProgram`) and completed a local
	mixed-language worker request. `electrobun.config.ts` copies this worker
	artifact to `bun/jobWorker.js`. The outer Electrobun application package was
	not rebuilt; existing `desktop-app/dist` and release outputs were untouched.
- Contract deviations: none to S134's type map or AMX value representation.
	Runtime exception source mapping falls back to the original TS body origin,
	as explicitly permitted when precise transformed mapping is unavailable.

## Verification Results

| Check | Exact command | Raw status | Result/evidence |
| --- | --- | --- | --- |
| Focused runtime tests, root Bun | `bun test tests/typescriptBlocks.test.ts` | PASS | 21 pass, 0 fail, 66 expectations on Bun 1.4.5 |
| Focused runtime tests, desktop Bun | `C:\Users\gamez\.hutch\toolchains\bun\1.4.4\windows-x64\bun.exe test tests/typescriptBlocks.test.ts` | PASS | 21 pass, 0 fail, 66 expectations |
| Parser/evaluator/module regressions | `bun test tests/parser.test.ts tests/evaluator.test.ts tests/modules.test.ts` from repository root | PASS | 235 pass, 0 fail, 1,039 expectations |
| Root no-emit typecheck | `bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json` | PASS | Exit 0, no output |
| Isolated root CLI compile | `tsc --project <root tsconfig> --outDir artifacts/run-01/root-cli-dist --declaration false --declarationMap false --sourceMap false` | PASS | Emitted CLI without touching root `dist` |
| Root CLI mixed-language smoke | Local compiled CLI render, Bun 1.4.4 and 1.4.5 | PASS | Exit 0, HTML produced; temporary output cleaned |
| Bun.Transpiler probes | Local probes under Bun 1.4.4 and 1.4.5 | PASS | `transformSync`, no execution, unresolved imports, syntax error behavior; no source map |
| Desktop worker bundle | `bun build src/bun/jobWorker.ts --target=bun --outfile=../planning/sprints/0135-v22-bun-typescript-runtime-bridge/artifacts/run-01/jobWorker-1.4.4.js` from `desktop-app`, using cached Bun 1.4.4 | PASS | SHA-256 `9D47498A9BF36C387A3BEC29946BD50DC272E871ACDA7859CFB9E4F411522B8A`; TypeScript compiler inlined |
| Desktop worker runtime smoke | Local `WorkerJobRequest` sent to generated bundle under Bun 1.4.4 | PASS | Results included `prior=4`, `result=8`, `final=9`; no diagnostics |
| VS Code diagnostics | `get_errors` on changed source/test files | PASS | No errors found |
| `git diff --check` | `git diff --check` | PASS | Exit 0, no output |
| Full Electrobun app container build | Not run | NOT RUN | Worker artifact itself was built/exercised; outer package was not rebuilt to avoid touching existing desktop outputs |
| Other OS/architecture lanes | Not run | NOT RUN | Windows x64 only; no platform certification claim |

## First Failures and Retries

Preserve attempts chronologically. These are fixture/harness/working-directory
corrections unless noted; successful reruns do not replace the first outputs.

| Attempt | Exact command | Raw output/status | Retry or disposition |
| --- | --- | --- | --- |
| Runtime plan 1 | `bun test tests/typescriptBlocks.test.ts` | FAIL: 15 pass, 1 fail; one-line AMX type fixture rejected at parse time. `runtime-plan-attempt-01.txt` | Rewrote only the fixture as multiline AMX; focused suite passed 16/0. |
| Typecheck 1 | Root no-emit `tsc` | FAIL: two optional `SourceLocation` writes. `runtime-bridge-typecheck-attempt-01.txt` | Guarded source-map writes; same typecheck passed. |
| Validator 1-4 | Focused TypeScript-block suite | FAILs: expected enum source line, nominal record assertion, top-level `dataPath` matcher, and sparse-array `dataPath` matcher. `runtime-validation-attempt-01.txt` through `runtime-validation-attempt-04.txt` | Corrected test locations/assertion/matchers; validator behavior was as required; final focused suite passed. |
| Runtime location 1 | Focused TypeScript-block suite | FAIL: test expected throw line 3; implementation reported body origin line 2. `runtime-location-attempt-01.txt` | Kept contract-permitted original TS body-origin fallback; corrected assertion. |
| Root CLI compile 1 | Relative `tsc --project tsconfig.json` from `desktop-app` | FAIL: picked desktop tsconfig and reported TS6133. `root-cli-build-attempt-01.txt` | Retried with absolute root tsconfig/compiler and artifact output; passed. |
| Root CLI smoke 1-2 | Compiled root CLI local render | FAIL: harness used undefined `Bun.execPath`; second attempt lacked sibling package metadata. `root-cli-smoke-attempt-01.txt`, `root-cli-smoke-attempt-02.txt` | Used explicit Bun path and staged the root manifest beside isolated output; smoke passed under 1.4.4 and 1.4.5. |
| Regression run 1 | Parser/evaluator/module tests | FAIL: 231 pass, 4 fail because command ran with `desktop-app` as CWD; relative fixture and CLI paths failed. `runtime-regressions-attempt-01.txt` | Reran the same group from repository root; 235 pass, 0 fail, 1,039 expectations. |

## S136/S137 Handoff and Residuals

- Accepted runtime/type contract: S134 ratified type map and plain AMX record,
	primitive enum, array, nullable, and DateTime representations are unchanged.
- Confirmed invariants: all static analysis and transpilation precede document
	execution; per-node values obey source-order visibility; runtime failures
	stop later nodes; prior host side effects are not rolled back; errors use
	original TS body/output/binding locations.
- Toolchain targets evidenced: Windows x64 root Bun 1.4.5, Hutch-managed Bun
	1.4.4, root TypeScript 5.9.3, and the generated desktop job worker artifact.
- S136 owns editor integration, preview/render/job UI routing and extension
	diagnostics without extension-side execution.
- S137 owns generated TypeScript parity, the V0.22 language specification,
	examples, and documentation.
- Residuals: Bun versions below 1.4.4 were unavailable and remain unverified;
	root engine metadata still declares `>=1.0.0` and was not changed; the outer
	Electrobun application container and non-Windows targets were not built.
- Builder recommendation: IMPLEMENTED; ACCEPTED/CLOSED WITH RECORDED
	RESIDUALS by Product Owner on 2026-11-29.
- Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
	2026-11-29, per explicit Product Owner instruction in this conversation.
- Release/platform authority: None follows from this sprint.
