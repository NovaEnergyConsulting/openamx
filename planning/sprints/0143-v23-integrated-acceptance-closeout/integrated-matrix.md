# Sprint 143 Integrated Acceptance Matrix

## Status

Candidate matrix for a separately authorized S143 run. It validates accepted
S139-S142 behavior and records evidence boundaries. It does not authorize
source changes, package mutation, release activity, or Product Owner
closeout.

## Language and Runtime Matrix

| Area | Required positive evidence | Required negative/boundary evidence | Cross-surface oracle |
| --- | --- | --- | --- |
| Enum static identity | Arguments/returns, assignment, record/list fields, nullable values, branches, imported declarations; numeric and string enum fixtures | Distinct same-primitive enums remain statically incompatible | Checker fixtures and interpreter values; runtime enum representation remains primitive |
| Enum runtime compatibility | Existing enum values evaluate as their primitive values | Overlapping primitive values retain current multiple-membership behavior | Interpreter/runtime type tests; no runtime nominal tagging |
| `DateTimeUnit` environment | Exactly six members; static enum identity and primitive string runtime values | Unknown unit/member rejected | Checker and runtime values; TypeScript-block exposure remains rejected |
| DateTime format and construction | Valid `Z` and signed-offset values; 1-9 fractional digits; `now()` and `createDateTime()` produce explicit host-local offsets | Offset-free, malformed, impossible dates, invalid offsets, out-of-range fields, fractions beyond contract rejected | Literal/checker, input, interpreter, typed output, generated descriptor/runtime |
| DateTime differences | All six units, signed direction, exact and partial boundaries, truncation toward zero, differing offsets | Invalid arity/type/unit and non-finite/fractional integer arguments rejected | Interpreter/generated values and source-located errors |
| DateTime calendar arithmetic | Year/month anniversary in `from` offset; month-end/leap-day clamping; signed values | Range overflow fails without wrap or offset loss | Utility tests, interpreter, generated runtime, JSON/CSV strings |
| DateTime elapsed arithmetic | Days through seconds are elapsed durations; fractions retained | DST is not treated as elapsed-day calendar semantics | Both execution paths; preserve S140 host DST residual unless directly probed |
| Complex parsing and typing | `im` literals, precedence, spans, real promotion, accepted static operator matrix | Ordering, remainder, invalid assignment, and Complex exponent rejected | Parser/typechecker tests and interpreter execution |
| Complex arithmetic | Unary signs, `+ - * /`, equality/inequality, real-exponent powers | Zero division, zero negative power, non-finite components/results fail | Interpreter/generated numeric components and source locations |
| Complex functions | `abs`, `conjugate`, `arg`, `sqrt`, `exp`, `log`, `sin`, `cos`; principal branches and ranges | `arg(0)`, `log(0)`, invalid domains and non-finite outputs rejected | Interpreter/generated results; preserve Number overload behavior |
| Complex representation/output | Finite branded runtime values; canonical report/CSV text; JSON `{real, imaginary}` | No brand leakage, invalid object shape rejected, signed zero normalized | Value serialization, output validation, generated parity |
| Generated execution | Strict-compiled generated fixtures execute covered behavior | Transpilation itself does not execute source; failures match core | Separate generated harness, isolated artifacts, core oracle |

## Editor, Documentation, and Example Matrix

| Surface | Required evidence | Boundary/residual |
| --- | --- | --- |
| Desktop parser-derived facts | Exact ranges and kinds for `im`, Complex operators/types, `DateTimeUnit`, members, and five DateTime built-ins | Facts occur only in executable AMX AST ranges |
| VS Code TextMate | Actual `vscode-textmate`/Oniguruma tokenization and expected scopes for the same syntax and built-ins | Narrative and non-AMX fences remain inert; extension does not execute AMX/TS |
| Desktop editor UI | Rendered `.amx-token-*` decorations for V0.23 syntax | Assert absence in prose/inert regions; UI test is not outer-app certification |
| Specification | `docs/language-spec-v0.23.md` agrees with accepted S139-S141 contracts | Historical specs unchanged; no unsupported host/release claims |
| Examples | Lessons 04/10 run with documented enum, DateTime, and Complex results | Use source CLI or proven current build; do not rely on stale `dist` |
| Guide navigation | Index, lesson navigation, support closure, and expected values pass | No unapproved lesson/prerequisite changes |

## Toolchain and Surface Evidence

| Lane | Evidence required | Must not be inferred |
| --- | --- | --- |
| Root focused suite | Master-plan focused core/transpiler/editor tests with isolated S123/S141 output roots | Full suite/build success from focused tests alone |
| Root build | `bun run build` at explicitly authorized output scope | Release readiness, package certification, or untested platform support |
| Root full suite | `bun test` after current build/provenance is established | Passing tests if command was not run or outputs were stale |
| VS Code | `bun run test` in extension; actual provider/tokenization results recorded | No network activity from incomplete AgentHost logs |
| Desktop | `bun run typecheck` and focused language-editor Playwright test | Outer Electrobun/installed-app behavior from typecheck/UI harness |
| Host/platform | Exact OS, architecture, tool versions, cache state, and authorization | Support beyond directly exercised hosts |

## Inherited Residual Register

Do not silently edit or close these historical records. A residual may be
reclassified only with direct new evidence and separate Product Owner
disposition.

| Origin | Recorded limitation | S143 treatment |
| --- | --- | --- |
| S140 | Host DST gap/ambiguous-time behavior was not exercised | Probe only with an authorized deterministic host/timezone setup; otherwise retain as NOT RUN |
| S140 | Generated parity used source runtime without build/`dist` refresh | Build and test current outputs only at an authorized isolated scope; preserve historical evidence |
| S140 | No post-recovery status/tests after authorized cleanup of 11 temp paths | Do not reconstruct history; record current S143 baseline independently |
| S141 | Windows x64 only; no full root suite/build, desktop UI, editor suites, or refreshed `dist` | S143 directly covers required gates at its authorized host; retain untested platform/package scope |
| S141 | Generated parity used source runtime; dependency qualification was root Bun/generated source/isolated worker only | Record S143 build/package evidence separately; do not elevate prior source-runtime proof |
| S142 | Hutch bootstrap network provenance and exact initial Hutch/Vite cache contents are unknown; AgentHost logged GitHub API resource resolution with test network explicitly authorized | Preserve as historical uncertainty; capture S143 initial state and explicit network/cache authorization; do not claim clean/no-network provenance |
| V0.22 | All residuals recorded in `planning/state.md` and `planning/decisions.md`, including complete TypeScript coverage and platform/package limitations | Preserve disposition; only direct S143 evidence plus PO decision may resolve a named item |

## Closeout Evidence

For every row, record `PASS`, `FAIL`, `BLOCKED`, or `NOT RUN`, the artifact
or raw command proving it, host/tool scope, and any residual owner. A
discrepancy is an acceptance finding; this matrix does not authorize a fix.