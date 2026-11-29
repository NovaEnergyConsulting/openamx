# Sprint 137 Builder Evidence

## Status

Execution status: IMPLEMENTED; focused verification passes at the recorded
scope. Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
2026-11-30. S134/S135/S136 remain accepted/closed with their recorded
residuals. S137 tests do not establish S138 acceptance, complete TypeScript
coverage, release authority, or platform certification.

## Authorization and Baseline

- Product Owner authorization: “Authorised. Proceed with implementation” on
	2026-11-29. A subsequent exact recovery amendment authorized restoring the
	affected S123 fixtures to baseline, removing only the S127 files generated
	by the test run, and rerunning with an isolated S137 artifact root.
- Baseline: `91e162e01c46671e89632a7028fb6f66c1659c89`, branch
	`feat/create-V0.22.0`.
- Worktree: `C:\Users\gamez\Programming\openamx`. Initial
	`git status --short --untracked-files=all` was clean.
- Root toolchain: Bun `1.4.5`, TypeScript `5.9.3`; Windows x64.
- Generated strict-compile options: ES2022 target, ESNext module,
	bundler module resolution, `strict`, `skipLibCheck`, `noEmit`,
	`allowImportingTsExtensions`, and `types: []`.
- Root typecheck: `bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json`.
- Product paths: `src/transpiler/graph.ts`, `src/transpiler/emit.ts`,
	`tests/transpiler.test.ts`, `README.md`, additive
	`docs/language-spec-v0.22.md`, and additive
	`examples/17_TypeScript_Blocks.amx`.
- Evidence root: `planning/sprints/0137-v22-generated-typescript-spec-example/artifacts/run-01/`.
	The legacy test artifact override was set to
	`planning/sprints/0137-v22-generated-typescript-spec-example/artifacts/run-01/isolated-transpiler-regressions`.
- Retry policy: no retry cap. Raw first failures and each retry are retained.
	Stop conditions in the S137 packet remain controlling.

## Changed Files

| Path | Reason | In authorized scope? |
| --- | --- | --- |
| `src/transpiler/graph.ts` | Carry the internal runtime plan beside the unchanged `ModuleCheckResult` | Yes |
| `src/transpiler/emit.ts` | Emit source-ordered TS blocks through scoped bridges | Yes |
| `tests/transpiler.test.ts` | Plan handoff, mixed output, no-execution sentinel, strict compile/parity, and example coverage | Yes |
| `docs/language-spec-v0.22.md` | Additive V0.22 TypeScript block contract | Yes |
| `examples/17_TypeScript_Blocks.amx` | Focused source-order example with expected result 20 | Yes |
| `README.md` | Link V0.22 spec/example and note mixed graph emission | Yes |
| S137 `artifacts/run-01/` | Raw failures, focused-suite transcripts, generated modules, harnesses, compile logs, and parity output | Yes |
| S123/S127 artifacts | Temporarily written by an initial test run, then restored/removed under the explicit recovery amendment | Recovery only |

No historical V0.20 spec/example, S133-S136 evidence, S136 unrelated renderer
change, package output, or public transpiler result type was changed.

## Generation Contract and Decisions

- `prepareGraph` now calls `checkDocumentWithRuntimePlan` and stores its
	`typescriptBlocks` map in `PreparedModule`. `PreparedModule.check` remains
	the same `ModuleCheckResult`; public module-check and transpiler result
	contracts are unchanged.
- The emitter walks document nodes by index. For each checked TS node it
	emits the exact raw body inside a block-local IIFE, with source-level locals
	initialized from the current mangled AMX bindings. Only plan-visible
	bindings and types are synthesized into that scope.
- Mutable visible bindings are returned from the wrapper and written back to
	their generated locals. Supported annotated outputs are returned and
	declared at the surrounding initializer position. `const` outputs receive
	recursively readonly generated types; `let` outputs remain mutable.
- TS helper declarations remain inside each wrapper, so repeated unannotated
	local names in different blocks do not collide. Record aliases use their
	effective inherited fields and a distinct per-record brand; they do not
	inherit a parent brand. Enum aliases preserve the visible enum value object
	and member values.
- AMX bindings continue to be mangled. A generated readonly helper name is
	reserved independently of source AMX names. Explicit AMX exports remain the
	only module boundary; TS locals/outputs are not automatically returned by
	`AMXRunExports` or imported across modules.
- Graph preparation and emission only analyze/lower source. The sentinel in
	both entry and dependency TS blocks remained `0` through `transpileDocument`.
	Separate explicit core and generated executions each advanced it to `3`.
- Deviations from `generation-contract.md`: none. Runtime-validation parity
	for deliberately invalid/cast TS values was not exercised; the parity claim
	below is limited to valid covered fixtures.

## Verification Results

All commands below ran from repository root unless stated otherwise.

| Check | Exact command | Raw status | Result/evidence |
| --- | --- | --- | --- |
| Focused transpiler/golden/graph/parser/runtime suite | `bun test tests/transpiler.test.ts tests/transpilerGolden.test.ts tests/transpilerGraph.test.ts tests/parser.test.ts tests/typescriptBlocks.test.ts` with `OPENAMX_S123_ARTIFACT_ROOT` set to the isolated S137 path | PASS | 138 passed, 0 failed, 573 expectations. Full output: `artifacts/run-01/focused-suite-isolated-attempt-02.log`. |
| No-TS compatibility | Included in `tests/transpilerGolden.test.ts` and the focused graph/transpiler suite | PASS | 3 golden tests pass; existing no-TS generation cases pass. Historical V0.20 spec/example are unchanged. |
| Generated mixed graph strict compile | Performed by the focused Bun test using TypeScript 5.9.3 `createProgram` and the options above | PASS | Entry and dependency modules compile with no diagnostics. `artifacts/run-01/parity-attempt-5Klgcj/strict-compile.log`. |
| Generated/core parity execution | Performed separately in the isolated Bun test harness; compares generated `run({})` with core `loadEntryModule` | PASS | Exit 0. Exports match: `result=48`, point `{x:11,y:2,label:"origin"}`, `arrayResult=5`, `nullableResult=null`. `parity.stdout.log` and `parity.exit-code.txt` under `parity-attempt-5Klgcj/`. |
| Side-effect sentinel | Same mixed graph test; sentinel asserted unchanged immediately after `transpileDocument` | PASS | Sentinel stayed `0` during graph transpilation; separate core and generated runs each produced `3`. |
| Example 17 core/generated check | `bun test ...` as above; test loads example with `loadEntryModule`, transpiles, strict-compiles, then separately runs generated module | PASS | Core and generated output both produce `finalScore=20`. Compile/parity logs and exit code are under `example-17-attempt-EXZuqW/`. |
| Root typecheck | `bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json` | PASS | Exit 0, no output. |
| Editor diagnostics | VS Code `get_errors` on changed source/docs/example files | MIXED | No errors in changed TS/README/spec files. The current view reports `Unknown identifier 'adjusted'` at the example's later AMX assignment, despite core parse/check/evaluation and generated parity passing. No S136 editor behavior was changed; carry this mismatch to S138. |
| Whitespace/path audit | `git diff --check`; protected-path `git status` and `git diff --exit-code <baseline> -- <S123 fixture paths>` | PASS | No diff-check errors. S123 fixtures match baseline; no S123/S127 worktree changes remain. S133-S136, historical V0.20 files, and `src/renderer/diagramBrowserRuntime.ts` remain untouched. |

Representative SHA-256 values:

| Artifact | SHA-256 |
| --- | --- |
| `parity-attempt-5Klgcj/generated/main.ts` | `F691F9E8A882BD51FE2DA469E8F38446BE275A2358544E58BEF38830A393EDB5` |
| `parity-attempt-5Klgcj/generated/model.ts` | `116A7F5E38018AC16AABC52A95CDE742E521DD5C9CAC069AC23EB12068A1B458` |
| `example-17-attempt-EXZuqW/17_TypeScript_Blocks.ts` | `94BC142430793A2CA39C95D32F72FE453D579E5D8BCDE8C6968521511A58CA6E` |

## First Failures and Retries

Preserve attempts chronologically; successful reruns do not replace failures.

| Attempt | Exact command | Raw output/status | Retry or disposition |
| --- | --- | --- | --- |
| Example arithmetic 1 | `bun test tests/transpiler.test.ts` | FAIL: 18 pass, 1 fail, 83 expectations. Core produced `{"result":20}` while the new assertion expected 18. Raw excerpt: `artifacts/run-01/example-17-attempt-01-failure.txt`. | Corrected the example explanation and assertion to 20; same focused suite passed. |
| Inherited-type fixture 1 | `bun test tests/transpiler.test.ts` | FAIL: 18 pass, 1 fail, 84 expectations; `TS2304 Cannot find name 'LabeledCoordinate'` in the entry TS block. Raw: `artifacts/run-01/mixed-graph-attempt-02-failure.txt`. | Added the missing explicit AMX type import; same focused suite passed. |
| Initial combined focused suite | Five-file focused command without `OPENAMX_S123_ARTIFACT_ROOT` | TESTS PASS: 138/0, 573 expectations, but existing tests wrote to accepted S123/S127 artifact paths. Transcript and readable copy: `focused-suite-attempt-01.log` and `focused-suite-attempt-01-readable.log`. | Stopped on the packet preservation rule. After explicit Product Owner amendment, restored nine tracked S123 fixture files from baseline and removed only twelve S127 outputs created by these runs. |
| Isolated launch 1 | Set artifact override and run the same five-file suite in one terminal operation | INTERRUPTED: terminal returned `^C` before Bun output. Raw: `artifacts/run-01/focused-suite-isolated-attempt-01-interrupted.txt`. | Set the environment variable separately, then reran the same suite. |
| Isolated focused suite 2 | `bun test tests/transpiler.test.ts tests/transpilerGolden.test.ts tests/transpilerGraph.test.ts tests/parser.test.ts tests/typescriptBlocks.test.ts` with isolated artifact root | PASS: 138/0, 573 expectations. Full transcript: `artifacts/run-01/focused-suite-isolated-attempt-02.log`. | Final focused run; no further retry required. |

## S138 Handoff and Residuals

- Additive spec: `docs/language-spec-v0.22.md`; example:
	`examples/17_TypeScript_Blocks.amx`, expected `finalScore=20`.
- Covered generated/core scenarios: AMX-to-TS visibility, TS-to-AMX values,
	mutable scalar writeback, repeated block-local helpers, nullable and array
	values, nominal record/enum references, inherited record fields, entry and
	dependency modules, and explicit AMX exports.
- Non-execution proof is limited to the tested sentinel and graph path.
	Generated execution was a separate explicit Bun test action after strict
	compile. Do not infer execution safety or sandboxing.
- Residuals: runtime-validation parity for invalid/cast TypeScript outputs is
	not covered; current VS Code `get_errors` reports `adjusted` unknown in the
	example while core and generated tests pass; complete TypeScript coverage is
	not claimed.
- Preserve S135 residuals: Bun versions below 1.4.4 are unverified, root
	`engines.bun` remains `>=1.0.0`, outer Electrobun package and non-Windows
	targets are unverified. Preserve S136's six unrelated full Extension Host
	Windows path-case/cleanup failures and its same package/platform residuals.
- Builder recommendation: implementation and focused S137 verification are
	complete with the listed residuals; S138 owns integrated acceptance.
- Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
	2026-11-30, per the Product Owner's explicit instruction: “This sprint is
	accepted and can be closed.”
- Release/platform authority: none follows from this sprint.
