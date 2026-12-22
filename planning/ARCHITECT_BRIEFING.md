# ARCHITECT UPDATE — V0.27 Sprint 155 Planning (2026-12-22)

## Where things stand
Sprint 154 is accepted and closed with a private `NativeResult<...>` static
type and remaining S153-defined Measurement rules assigned to S155. The
candidate remains pinned at `numpy-ts@1.8.0`; no numerical execution is live
yet.

## Executive summary
**Business outcome**: S155 is planned to implement the interpreter-side
numerical runtime and Measurement adapter while preserving S154's static
result boundary.

**Current focus**: Builder handoff for S155, after its separate code gate and
command authorization.

**What is proven**: S154 root tests/build, desktop checks, and VS Code host
tests passed at its recorded scope.

**What is not live**: Numerical evaluation and Measurement arrays, random
execution, transpiler support, editor-surface wiring, visual acceptance, or
release/platform readiness.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| S154 syntax/catalog | passed | Product Owner accepted closeout; all 406 paths and exclusions retained. |
| S155 runtime contract | attention | `NativeResult<...>` remains private/conservative; S155 must complete the Measurement rule coverage. |
| Validation boundary | attention | Use Bun-native package metadata; inventory OS temp roots and generated diagram output before tests/builds. |

## Recommended next Architect action
**Do:** Hand off Sprint 155 for the Builder's file-by-file code gate and authorized runtime implementation.
**Owner:** Builder / Product Owner.
**Decision:** Preserve the exact `numpy-ts@1.8.0` pin and S154's accepted residual boundaries; no release authority follows.

---

# ARCHITECT BRIEFING — V0.27 Sprint 154 Builder Submission (2026-12-22)

## Where things stand
Sprint 154 added a safe way to write approved `an` calls and an approved call list used by the checker and editor. The root, desktop, and VS Code builds and test suites passed on this Windows machine. The Product Owner accepted and closed the sprint with recorded residuals; the Architect should carry those limitations into S155 planning.

## Executive summary
**Business outcome**: OpenAMX now has qualified `an` call syntax and one versioned static catalog derived from the accepted S153 inventory.

**Current focus**: S154 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS; this closeout is not release or platform-certification approval.

**What is proven**: `numpy-ts@1.8.0` is pinned at the repository root with the accepted integrity; all 406 proposed paths and 844 exclusions are catalogued; qualified calls receive source-located static checks; core completion/signature facts use the catalog; evaluation and transpilation reject native calls explicitly. Root tests/build, desktop validation, and the VS Code host suite passed.

**What is not live**: Numerical evaluation, Measurement/array conversion, random execution, transpiler output, desktop/VS Code UI wiring, visual acceptance, publication, deployment, and platform certification.

## Current status
S154 is **ACCEPTED/CLOSED WITH RECORDED RESIDUALS** by the Product Owner. The accepted limitations are a conservative private `NativeResult<...>` for scalar/array alternatives and static Measurement checks limited to the documented subset; both are carried forward for S155. See [Builder evidence](./sprints/0154-v27-qualified-namespace-static-catalog/builder-evidence.md). `planning/STATUS.json` remains unchanged per the S154 packet.

## Since last sprint
S153 qualified `numpy-ts@1.8.0` and produced the 2,047-row inventory; the Product Owner accepted that exact candidate for S154 planning. Preserve S153's root 845/0, desktop 9/0 plus RPC, desktop Windows `test:ui` startup failure, and VS Code 31/1 EBUSY as historical results. S154's current root suite is 855/0, desktop tests are 9/0 plus RPC, and the VS Code host suite is 32/0; none implies visual UI acceptance.

## Architecture / file map
- [S154 requirements](./sprints/0154-v27-qualified-namespace-static-catalog/requirements.md), [blueprint](./sprints/0154-v27-qualified-namespace-static-catalog/blueprint.md), [acceptance](./sprints/0154-v27-qualified-namespace-static-catalog/acceptance.md), and [Builder evidence](./sprints/0154-v27-qualified-namespace-static-catalog/builder-evidence.md).
- [Typed native API catalog](../src/numeric/nativeApi.ts) and [consistency checker](../scripts/check-native-api-catalog.ts); source inventory and package hashes remain in [S153](./sprints/0153-v27-numpy-ts-qualification/).
- Qualified-call grammar/AST is in [amx.langium](../src/language/amx.langium), [AST types](../src/ast/types.ts), and [Langium adapter](../src/parser/langiumAdapter.ts); static checking is in [checkDocument.ts](../src/typechecker/checkDocument.ts).
- Shared editor facts are in [completion.ts](../src/editor/completion.ts), [signatureHelp.ts](../src/editor/signatureHelp.ts), [highlighting.ts](../src/editor/highlighting.ts), and [symbols.ts](../src/editor/symbols.ts).
- Only explicit not-yet-supported guards were added to [evaluateExpression.ts](../src/runtime/evaluateExpression.ts) and [emit.ts](../src/transpiler/emit.ts). No desktop or VS Code source/configuration files changed.

## Decisions
- Keep the root dependency at exact `numpy-ts@1.8.0` with S153's matching integrity; do not add child-package copies or float the version.
- `an` is reserved; `np`, arbitrary member traversal, receiver-call syntax, and runtime invocation are not supported.
- `NativeGenerator` and ambiguous `NativeResult<...>` categories are internal only and cannot be named in AMX annotations or exported.
- No numerical execution, transpiler support, UI/RPC/LSP wiring, or release work was added. The generated diagram runtime was retained only after the user approved the build output.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Exact package pin and catalog provenance | passed | Version and integrity match S153; 406 paths, 1,203 proposed rows, 844 exclusions, and 700 package-file hashes verified. |
| Qualified parsing, static resolution, and explicit deferral | passed | Focused parser/checker cases pass; unknown/excluded calls and pre-runtime evaluation/transpilation fail explicitly. |
| Catalog-backed core editor facts | passed | Root/nested completion, incomplete prefixes, overload labels, active parameters, and legacy signature help pass focused tests. |
| Static result/Measurement completeness | attention | Ambiguous scalar/array results use internal `NativeResult<...>`; only basic Measurement families are accepted. |
| Root, desktop, and VS Code automated validation | passed | Root 855/0; desktop 9/0 plus RPC; VS Code host suite 32/0. No visual acceptance is inferred. |

## Risks / watch-items
- Sixty-five proposed paths contain multiple result categories. The current internal `NativeResult<...>` prevents invalid typed assignments, but does not model each scalar/array alternative as an AMX union.
- Measurement static rules cover dimensionless calls, basic arithmetic, `sqrt`, and `sum`/`mean`/`min`/`max`; other S153-permitted Measurement families currently fail with `AMX3007`.
- The initial metadata query preceded the first S154 cache inventory. After the user directed Bun-only commands, a fresh baseline was accepted; the npm cache later changed by one net file and 2,106,128 bytes despite no further npm commands. The change is unattributed and untouched.
- `%TEMP%` and `%TMP%` resolved to the same `C:\Users\gamez\AppData\Local\Temp`; `D:\AppData\Local\Temp` was absent in pre/post snapshots. Those aliases are duplicated in per-root summary counts.
- The root build regenerates tracked `src/renderer/diagramBrowserRuntime.ts`; the final retained hash and user approval are recorded in Builder evidence.
- Desktop `test:ui` was not run; its inherited S153 Windows startup failure remains historical. No visual desktop/VS Code pass is claimed.

## Open questions for the Architect
- No S154 Product Owner closeout decisions remain open. S155 planning should decide whether to improve scalar/array result typing and how to implement the remaining accepted Measurement families.
- Future candidate verification should use Bun-only metadata checks and a clearly isolated or re-baselined cache scope.

## Validation / test status
**Tests:** 896 passing, 0 failing.

Arithmetic: root `bun test` 855/0 + desktop `bun run test` 9/0 + VS Code host suite 32/0. The desktop RPC contract is an additional PASS outside that test-count sum. Desktop `build:web` passed with a Vite chunk-size warning. No UI test or visual application observation is claimed.

## Evidence

| Exact command | CWD | Result |
| --- | --- | --- |
| `bun -e "const paths=['latest','1.8.0']; const results=await Promise.all(paths.map(async p=>{const response=await fetch('https://registry.npmjs.org/numpy-ts/'+p); if(!response.ok) throw new Error(p+' registry status '+response.status); const data=await response.json(); return {request:p,version:data.version,license:data.license,engines:data.engines,exports:p==='1.8.0'?data.exports:undefined,integrity:data.dist?.integrity};})); console.log(JSON.stringify(results,null,2));"` | Repository root | Exit 0; latest and pinned are `1.8.0`, MIT, Node `>=22`, S153 integrity. |
| `bun add --exact numpy-ts@1.8.0` | Repository root | Exit 0; root dependency installed and lockfile saved. |
| `bun run generate:language` | Repository root | Exit 0; generated Langium files successfully. |
| `bun run scripts/check-native-api-catalog.ts --write-catalog` | Repository root | Exit 0; catalog generated from 2,047 inventory rows. |
| `bun run check:native-api-catalog` | Repository root | Exit 0; 406 paths, 1,203 proposed rows, 844 exclusions, 700 package files verified. |
| `bun run build` | Repository root | Final exit 0. Initial and later failed attempts and repairs are documented in Builder evidence. |
| `bun test tests/nativeApi.test.ts tests/parser.test.ts tests/editor.test.ts` | Repository root | Final exit 0; 114/0 and 749 assertions. |
| `bun test` | Repository root | Final exit 0; 855/0. |
| `bun run typecheck`; `bun run test`; `bun run build:web` | `desktop-app/` | All exit 0; test 9/0 plus RPC PASS; web build completed with chunk-size warning. |
| `bun run compile`; `bun run compile-tests`; `bun run bundle-tests`; `bun run test` | `vscode-extension/` | All exit 0; 32 host tests passed, 0 failed. Existing `vscode-oniguruma` externalization warning remained. |
| `git diff --check` | Repository root | Exit 0; no whitespace errors. |

Pre/post inventories and root deltas are in [S154 evidence](./sprints/0154-v27-qualified-namespace-static-catalog/evidence/). The baseline is post-metadata-query; no files or caches were manually cleaned or restored.

## Plan corrections
- The handoff's npm metadata commands conflict with the user's Bun-only command instruction. Future Builder packets should specify a Bun-native registry fetch; the two historical npm lookups are recorded only as a pre-correction event.
- The blueprint did not resolve scalar-or-array result unions in the existing checker. The first union design broke unrelated consumers, so the Builder kept the existing `CheckedType` shape and used a private conservative `NativeResult<...>`; the Architect should settle this before S155.
- The blueprint references Measurement rules but does not assign every path to a static rule. Only basic families were implemented; the Architect should decide whether to expand S154 or formally defer the remaining families.
- The build's generated `src/renderer/diagramBrowserRuntime.ts` side effect should be named in future file/output inventories.

## Recommended next Architect action
**Do:** Plan S155 while carrying forward the accepted `NativeResult<...>` and Measurement-coverage residuals.
**Owner:** Architect
**Decision:** Select the runtime/type behavior and verification cases needed to close those residuals in the planned sequence.

The Product Owner accepted S154 with recorded residuals. Keep numerical execution and transpiler implementation in their planned later sprints; do not infer release readiness from parser, static-analysis, build, or host-test results.

---

# ARCHITECT UPDATE — V0.27 Sprint 154 Planning (2026-12-22)

## Product Owner decision
The Product Owner accepted Sprint 153's GO recommendation for the exact
`numpy-ts@1.8.0` candidate for Sprint 154 planning. This updates the
recommendation's disposition; S153's original Builder evidence and residuals
remain unchanged. Sprint 154 implementation still requires the Builder code
gate, and no release or publication authority follows.

## Current Architect action
Sprint 154's pack plans qualified `an` syntax and the versioned static catalog
from the accepted S153 inventory. It carries forward S153's correction to
inventory OS temporary roots before host tests. Numerical execution remains
in Sprint 155.

---

# ARCHITECT BRIEFING — V0.27 Sprint 153 Builder Closeout (2026-12-21)

## Where things stand
The package passed sample calculations on all five required environments, and the proposed API behavior is written down. The next step is for the Product Owner to accept or reject the candidate. It has not been added to the product. Two existing test-runner issues remain visible in the evidence.

## Executive summary
**Business outcome**: OpenAMX has a version-specific callable inventory and numerical/Measurement contract for the V0.27 numerical API, plus direct runtime evidence for `numpy-ts@1.8.0`.

**Current focus**: Sprint 153 is closed by the Builder with a **GO recommendation**; Product Owner disposition and any production dependency adoption remain separate.

**What is proven**: The exact package release is MIT-licensed and declares Node `>=22`. Root Bun, direct Node 22.23.2, a VS Code-style CommonJS bundle, a desktop Bun worker, and an actual Chromium/Vite browser probe all passed. Nested-list conversion, `linalg.inv`, Measurement mean normalization, explicit seeded generators, a method-only ndarray operation, and one existing transpiler builtin boundary were exercised.

**What is not live**: No production dependency, `an` syntax, runtime adapter, editor support, or transpiler feature was implemented. The Product Owner has not yet accepted or rejected the candidate. No release or platform-certification claim is made.

## Current status
Builder closeout recommends GO for exact `numpy-ts@1.8.0`; the package remains isolated under the Sprint 153 spike. The inventory has 2,047 callable rows across `.`, `./node`, and `./core`: 1,203 proposed and 844 explicitly excluded, with no missing or undeclared runtime callables. See [Sprint 153 Builder evidence](./sprints/0153-v27-numpy-ts-qualification/builder-evidence.md).

## Since last sprint
S152 was accepted/closed with recorded residuals. Preserve its original root 834/9 result separately from the later authorized 844/0 follow-up; its initial desktop AMX3002/UI-runner failures separately from the later desktop 9/0 plus RPC pass; VS Code 31/1 EBUSY and S151's distinct 32/0; the direct Node 22.23.2 handshake PASS; and Builder UI rows NOT RUN/BLOCKED separate from the Product Owner's report.

## Architecture / file map
- [Sprint 153 Builder evidence](./sprints/0153-v27-numpy-ts-qualification/builder-evidence.md) — authorization, package provenance, five-host matrix, baseline commands, retries, cache inventories, recommendation, and residuals.
- [Callable inventory](./sprints/0153-v27-numpy-ts-qualification/api-inventory.csv) and [inventory rules](./sprints/0153-v27-numpy-ts-qualification/api-inventory-notes.md) — exact exports, overloads, source lines, proposed mappings, and exclusions.
- [Numerical contract](./sprints/0153-v27-numpy-ts-qualification/numerical-contract.md) — shape, dtype, Measurement, random-state, mutation, errors, and serialization behavior.
- [Isolated spike](./sprints/0153-v27-numpy-ts-qualification/spike/) — pinned package, reproducible inventory/contract/typecheck/probe/bundle scripts; no production installation.
- [S153 evidence](./sprints/0153-v27-numpy-ts-qualification/evidence/) — registry/package metadata, file hashes, raw commands, host results, and inventories.
- [V0.27 master plan](./plan-openamxV27MasterSprintPlan.md) — S153 candidate gate and subsequent syntax, runtime, and integration sequence.

## Decisions
- Latest stable package at execution is pinned to `numpy-ts@1.8.0` in the isolated spike. Registry integrity, MIT license, Node `>=22`, exports, package sizes, and 700 published-file hashes are recorded.
- The candidate root is `an`; no `np` alias or arbitrary JavaScript property access is proposed. AMX nested lists remain the public array representation and dtype is per call.
- BigInt-backed dtypes, global random state, path I/O, async-only functions, callbacks, unsupported backend objects, and mutators without an AMX-safe alias/error contract are excluded.
- The Builder recommends GO only for the candidate. A separate Product Owner decision is required before S154 adds a production dependency.

## Readiness signals

| Signal | Status | Evidence |
| --- | --- | --- |
| Package provenance and licensing | passed | Exact stable 1.8.0, MIT, Node `>=22`, registry integrity, package manifest, packed/unpacked sizes, and published-file hashes recorded. |
| Direct runtime matrix | passed | All five required host rows executed their probes directly; no host result was inferred from build output. |
| Callable inventory and numerical contract | passed | 2,047 version-specific callable rows, 406 distinct proposed AMX mappings, runtime cross-check clean, and explicit Measurement/default-rejection rules. |
| Existing suite and UI baselines | attention | Root 845/0, desktop 9/0 plus RPC pass; inherited VS Code 31/1 EBUSY and desktop Windows UI-runner startup failure remain. |

## Risks / watch-items
- Vite reports `node:fs` and `node:fs/promises` imports in the package browser bundle as externalized. The actual Chromium probe passed for the proposed in-memory numeric/random calls; file I/O remains excluded.
- The VS Code host test still fails one inherited EBUSY temp-workspace cleanup assertion. The desktop `test:ui` command still fails before tests start because its configured Windows webServer command is not recognized. Neither was repaired or retried.
- The OS temp roots used by the VS Code test were not pre-inventoried. The exact EBUSY directory was empty afterward and left untouched; no complete temp-root delta can be claimed.
- Bundle sizes are approximately 2.75–2.93 MB raw and 0.58–0.62 MB gzip for the qualified CJS/Bun/browser main bundles. No size threshold was specified by the sprint plan.
- The repository intentionally ignores `spike/` directories as local-only prototypes. S153 kept its isolated probe source/manifest/lock there without changing the ignore rule; durable inventories, contract, package hashes, transcripts, and host evidence remain in non-ignored sprint files.

## Open questions for the Architect
- The Product Owner must accept or reject the Builder's GO recommendation before any production dependency adoption. No unresolved operation-level numerical or Measurement semantics remain within the proposed API contract.
- Future host-test handoffs should explicitly inventory OS temporary roots in addition to repository build/test caches.

## Validation / test status
**Tests:** 885 passing, 1 failing.

The arithmetic is root 845/0 + desktop 9/0 + VS Code 31/1. Root `bun run build`, desktop typecheck and `build:web`, VS Code compile/compile-tests/bundle-tests, and the spike TypeScript typecheck passed. Desktop `test:ui` failed before running tests. Exact commands, CWDs, test counts, exits, first failures, and retry history are in the Builder evidence and its linked transcripts.

## Evidence
| Exact command | CWD | Result |
| --- | --- | --- |
| `npm view numpy-ts@latest version license engines exports repository dist.integrity dist.unpackedSize deprecated --json` | Repository root | Exit 0; latest stable 1.8.0, MIT, Node `>=22`. |
| `npm view numpy-ts@1.8.0 version time.1.8.0 license engines dependencies optionalDependencies peerDependencies exports dist --json` | Repository root | Exit 0; exact exports, integrity, repository, engine, and package metadata recorded. |
| `npm pack numpy-ts@1.8.0 --dry-run --json` | S153 `spike/` | Exit 0; 700 files, 1,597,656 packed bytes / 6,790,222 unpacked bytes. |
| `bun install`; `bun install --frozen-lockfile` | S153 `spike/` | Final frozen check passed: 23 installs across 74 packages, no changes. |
| `bun run typecheck`; `bun run inventory`; `bun run contract`; `bun run probe:bun` | S153 `spike/` | All passed. Inventory: 2,047 rows, 1,203 proposed, 844 excluded, 406 distinct mappings, zero missing/undeclared runtime callables. |
| `bun run bundle:vscode-node22` | S153 `spike/` | Passed; one `numpy-ts` package root in the module graph. |
| `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe --version`; `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\vscode-node22\probe.cjs` | Repository root | `v22.23.2`; direct CJS probe passed. |
| `bun run bundle:desktop-worker` | S153 `spike/` | Passed; one `numpy-ts` package root. |
| `bun .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\desktop-worker\probe.js` | Repository root | Direct Bun `1.4.5` worker probe passed. |
| `bun run bundle:browser`; `bun run probe:browser` | S153 `spike/` | Vite build and actual Chromium `156.0.8078.4` probe passed, no page errors, one package root. Vite's package `node:fs` externalization warnings are recorded. |
| `bun test`; `bun run build` | Repository root | 845/0; build exit 0. |
| `bun run typecheck`; `bun run test`; `bun run test:ui`; `bun run build:web` | `desktop-app/` | Typecheck, 9/0 plus RPC, and web build passed; UI runner failed before tests on Windows. |
| `bun run compile`; `bun run compile-tests`; `bun run bundle-tests`; `bun run test` | `vscode-extension/` | First three passed; suite 31/1 at inherited EBUSY. |
| `git diff --check` | Repository root | PASS, exit 0, no output. |

Exact per-command transcripts, bundle sizes/hashes, and pre/post output/cache
inventories are in [Builder evidence](./sprints/0153-v27-numpy-ts-qualification/builder-evidence.md)
and its linked evidence files. No output or cache was cleaned or restored.

## Plan corrections
The plan held. Execution exposed an evidence-process gap: the OS temp roots used by the VS Code host suite were not pre-inventoried, so their exact before/after delta is unavailable. Future host-test handoffs should name those roots before suites run. No product-scope or sprint-order correction is proposed.

## Recommended next Architect action
**Do**: Ask the Product Owner to accept or reject the S153 GO recommendation; if accepted, plan S154 from the pinned inventory and numerical contract.
**Owner**: Product Owner / Architect.
**Decision**: Approve or decline `numpy-ts@1.8.0` for a separate production-integration sprint. No dependency adoption is authorized by S153.
