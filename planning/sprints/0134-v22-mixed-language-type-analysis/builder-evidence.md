# Sprint 134 Builder Evidence

## Status

Execution status: IMPLEMENTED; focused verification complete at the recorded
scope. Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
2026-11-29. Raw first failures and retries remain unchanged. No TypeScript
execution, transpilation, packaged-worker verification, release, or platform
claim is included.

## Authorization and Entry Gates

- S133 Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
	2026-11-29, selected by the user in this chat. S133 acceptance covers its
	fence/AST scope; TypeScript analysis/runtime remain S134/S135 work, and no
	release or platform authority follows.
- S134 Product Owner authorization: explicit "Authorised. Proceed with
	implementation" plus structured decisions on 2026-11-29. The user selected
	S133 acceptance, production compiler promotion in S134, the conservative
	type subset below, and the packet envelope.
- Dependency sequencing: TypeScript `^5.9.3` promoted to root production
	dependencies in S134. `planning/plan-openamxV22MasterSprintPlan.md` now
	assigns packaged Bun/runtime compatibility verification to S135.
- Approved type map: Number, String, Boolean, mutable arrays, one supported
	nullable base plus null, nominal visible AMX records/enums, and branded
	DateTime visibility. Optional-field records, DateTime outputs (including
	nested record outputs), measurements, and unsupported annotations are not
	exposed as outputs. Inherited fields use the effective AMX fields. Enum
	declarations retain member names and resolved literal values.
- Authorized baseline: `797d94a3a7408ced64612d15c65e8e18f3aa0796`, branch
	`feat/create-V0.22.0`.
- Worktree: `C:\Users\gamez\Programming\openamx`. Initial
	`git status --short --untracked-files=all` produced no output.
- Allowed product/test paths: `src/typechecker/checkDocument.ts`,
	`src/typechecker/typescriptAnalysis.ts`, `src/runtime/evaluateDocument.ts`,
	`package.json`, `bun.lock`, and `tests/typescriptBlocks.test.ts`. Allowed
	planning/evidence paths: this S134 packet, its `artifacts/run-01/`, and
	`planning/plan-openamxV22MasterSprintPlan.md` for the approved dependency
	amendment. S133 source and raw artifacts were preserved unchanged.
- Commands: the packet's focused mixed test, parser/evaluator/module
	regression, root no-emit typecheck, diff check, and changed-path audit;
	additionally `bun install --frozen-lockfile --dry-run` for the approved
	package move. No package install or release-output mutation was performed.
- Evidence/output root: `planning/sprints/0134-v22-mixed-language-type-analysis/artifacts/run-01/`.
- Retry/stop policy: no retry cap; preserve every first failure and retry.
	Stop for unresolved authority/type/dependency gates, confirmed unrelated
	defects, or out-of-allowlist work. Product Owner disposition remains
	separate from this Builder recommendation.

## Changed Files

| Path | Reason | In authorized scope? |
| --- | --- | --- |
| `src/typechecker/checkDocument.ts` | Ordered TS-node analysis hook, TS output state, AMX collision/mutability checks | Yes |
| `src/typechecker/typescriptAnalysis.ts` | Virtual compiler program, type declarations, diagnostics, output mapping | Yes |
| `src/runtime/evaluateDocument.ts` | Explicit pre-S135 TS execution guard after complete static preflight | Yes |
| `package.json`, `bun.lock` | Promote TypeScript `^5.9.3` to root production dependency | Yes |
| `tests/typescriptBlocks.test.ts` | Mixed visibility, mappings, diagnostics, mutability, restrictions, and no-execution coverage | Yes |
| `planning/sprints/0134-v22-mixed-language-type-analysis/requirements.md` | Record S133/S134 authority and dependency decision | Yes |
| `planning/sprints/0134-v22-mixed-language-type-analysis/mixed-language-contract.md` | Record ratified type map and S135 obligations | Yes |
| `planning/sprints/0134-v22-mixed-language-type-analysis/verification-plan.md` | Record resolved entry gates | Yes |
| `planning/sprints/0134-v22-mixed-language-type-analysis/builder-evidence.md`, `artifacts/run-01/*` | Execution evidence and raw attempts | Yes |
| `planning/plan-openamxV22MasterSprintPlan.md` | Amend compiler dependency ownership from S135 to S134 | Yes |

## Compiler and Type Contract

- TypeScript package: `^5.9.3` root production dependency; lock resolves
	`typescript@5.9.3`. Bun used for verification: `1.4.5`.
- Compiler options: strict checking, ES2022 target, ESNext module,
	bundler-resolution mode, `noResolve`, `types: []`, and no emit. A separate
	virtual declaration file contains only currently visible symbols; raw body
	text is compiled in its own virtual file so prelude offsets do not affect
	source mapping. No project ambient types or package resolution are loaded.
- Visible declarations: earlier AMX bindings, inputs/imports, prior TS
	outputs, and representable visible AMX record/enum types. Immutable bindings
	use recursively read-only array declarations; mutable bindings use mutable
	arrays. AMX functions, future declarations, measurements, unsupported
	record shapes, and host globals are not injected. Unannotated TS locals
	remain block-local.
- Accepted mappings: `number`/`string`/`boolean`; mutable `T[]` and
	`Array<T>`; a supported type plus `null`; visible named AMX records and
	enums. Anonymous objects, optional-field records, DateTime outputs,
	measurements, `any`, `unknown`, undefined-bearing unions, tuples, readonly
	arrays, unsupported unions/intersections, and unresolved output names are
	rejected.
- Records use unique-symbol nominal brands, effective inherited fields, and
	readonly fields. Enums use nominal declarations with the AMX member names
	and resolved literal values. Existing AMX DateTime values use a branded
	string type; DateTime outputs and record outputs containing DateTime are
	rejected. See `mixed-language-contract.md` for the ratified contract.
- AMX bindings and TS `let` outputs are mutable; inputs/imports and TS
	`const` outputs are immutable, including nested array mutation. TS output
	names collide with visible AMX names/types/declarations and earlier TS
	outputs; AMX redeclarations of TS outputs are rejected. This metadata
	remains internal to `checkDocument`; no public `ModuleCheckResult` fields
	were added.
- Imports, import types/calls, exports, async functions, top-level await,
	annotated `var`/destructuring outputs, unsupported annotations, and
	unsupported output shapes are diagnosed. TypeScript compiler errors retain
	`TS` code/message and original file/line/column in `AmxError.diagnostics`.
- S135 must implement runtime validation for finite numbers, exact scalar
	values, recursive arrays/nullables, nominal record shapes, enum identity and
	member values, and DateTime reassignment against the AMX RFC 3339 rule. It
	must provide the enum value object. None of these runtime checks or TS
	execution are implemented in S134.

## Verification Results

| Check | Exact command | Raw status | Result/evidence |
| --- | --- | --- | --- |
| Focused mixed-language tests | `bun test tests/typescriptBlocks.test.ts` | PASS | Final: 15 pass, 0 fail, 44 expectations. Covers source order, imports/inputs, mappings, collisions, mutability, diagnostics, unsupported constructs, and no-execution. |
| Parser/evaluator/module regressions | `bun test tests/parser.test.ts tests/evaluator.test.ts tests/modules.test.ts` | PASS | Final: 235 pass, 0 fail, 1,039 expectations. |
| Root no-emit typecheck | `bun node_modules/typescript/bin/tsc --noEmit -p tsconfig.json` | PASS | Exit 0; no output. |
| Dependency/lockfile check | `bun install --frozen-lockfile --dry-run` | PASS | Exit 0; reports root `typescript@5.9.3` as a production dependency; no install performed. |
| Editor diagnostics | VS Code `get_errors` on modified source/test files | PASS | No errors found. |
| `git diff --check` | `git diff --check` | PASS | Exit 0; no output after final evidence completion. |
| Changed-path audit | `git status --short --untracked-files=all` | PASS | Final paths are the product/test/plan/evidence files listed in `Changed Files`; eight raw attempt logs are under `artifacts/run-01/`. No release outputs or S133 artifacts changed. |

## First Failures and Retries

Preserve attempts in chronological order. Never replace an initial failure
with a later pass.

| Attempt | Exact command | Raw output/status | Retry or disposition |
| --- | --- | --- | --- |
| Fixture authoring 1 | `bun test tests/typescriptBlocks.test.ts` | FAIL before tests: 0 pass, 1 fail, 1 error. The first dynamic-fence test fixture over-escaped its backticks; Bun reported an unexpected escaped backslash at the template literal. Excerpt: `artifacts/run-01/typescriptBlocks-fixture-syntax-attempt-01.txt` (captured from the initial terminal output; PowerShell wrapper formatting is excluded). | Corrected only the fixture's template-literal escaping; reran the focused suite. |
| Preflight guard 1 | `bun test tests/typescriptBlocks.test.ts` | FAIL: 0 pass, 1 fail. Valid TS was silently skipped; evaluation returned `{ prior: 1 }`. Raw: `artifacts/run-01/typescriptBlocks-attempt-01.txt`. | Added evaluator guard after static checking. |
| Preflight guard 2 | `bun test tests/typescriptBlocks.test.ts` | Test output PASS: 1/1; PowerShell pipeline reported exit 1. Raw: `artifacts/run-01/typescriptBlocks-attempt-02.txt`. | Re-ran without pipeline; exit 0, 1/1 pass. |
| Mixed analysis 1 | `bun test tests/typescriptBlocks.test.ts` | FAIL: 4 pass, 3 fail, 19 expectations. Assertions assumed different TS diagnostic columns and the AMX fixture used invalid `remove` syntax. Raw: `artifacts/run-01/mixed-analysis-attempt-01.txt`. | Corrected expectations to compiler-provided spans and AMX syntax (`remove 2 from values`). |
| Mixed analysis 2 | `bun test tests/typescriptBlocks.test.ts` | FAIL: 9 pass, 1 fail, 26 expectations. Optional record correctly produced TS2304 first while AMX3023 remained in the full diagnostics list. Raw: `artifacts/run-01/mixed-analysis-attempt-02.txt`. | Asserted the full diagnostic list contains AMX3023. |
| Shadowing 1 | `bun test tests/typescriptBlocks.test.ts` | FAIL: 14 pass, 1 fail, 39 expectations. A local `type Point = string` spoofed the visible AMX Point annotation. Raw: `artifacts/run-01/shadowing-attempt-01.txt`. | Reject top-level declarations shadowing visible AMX and bridge-reserved type names. |
| Immutable array 1 | `bun test tests/typescriptBlocks.test.ts` | FAIL: 14 pass, 1 fail, 43 expectations. An AMX input array's `.push()` was accepted because a synthetic `const` only protected reassignment. Raw: `artifacts/run-01/immutable-array-attempt-01.txt`. | Emit recursively readonly arrays for immutable bindings; retain mutable arrays for mutable bindings. |
| Final focused run | `bun test tests/typescriptBlocks.test.ts` | PASS: 15 pass, 0 fail, 44 expectations. | No further retry required. |

## S135 Handoff and Residuals

- Final approved contract: `mixed-language-contract.md`, ratified by Product
	Owner on 2026-11-29 and amended with the concrete nominal record/enum
	declaration and S135 runtime obligations.
- Confirmed invariants: analysis follows `OpenAmxDocument.nodes` source order;
	only prior bindings/types are synthesized; failed TS blocks publish no
	outputs; TS diagnostics map from raw-body positions through `contentSource`;
	all static analysis completes before evaluator execution.
- Pre-S135 behavior: valid documents containing any TS node fail with
	`AMX3022` after static analysis and before AMX execution. No TS is
	transpiled or executed.
- Remaining gates: S135 must implement the runtime bridge and runtime
	validators, confirm the minimum Bun API version, and verify compiler
	availability in packaged CLI/desktop workers. Editor presentation and
	generated-TypeScript integration remain S136/S137.
- Builder recommendation: IMPLEMENTED; accepted/closed by the Product Owner
	with the S135/S136/S137/S138 residuals recorded above.
- Product Owner S134 disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS on
	2026-11-29.
- Release/platform authority: None follows from this sprint.
