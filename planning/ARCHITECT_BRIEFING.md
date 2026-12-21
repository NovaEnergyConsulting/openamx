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
