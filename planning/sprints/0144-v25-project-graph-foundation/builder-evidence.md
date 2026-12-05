# Sprint 144 Builder Evidence

## Status and Authority

**Product Owner disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.**
On 2026-12-05 the Product Owner stated: “Sprint 144 is accepted and can be
closed.” The disposition accepts the Builder submission at its recorded
scope; the RPC-contract failure and unrun Vue Flow bundle qualification remain
residuals.
The Product Owner authorized Stage 1 graph RPC/discovery, Stage 2 graph-state
persistence, the listed focused checks, read-only Vue Flow research, the
recommended graph-state bounds, and retention of `@vue-flow/core@1.48.2` as
the candidate. The existing RPC-contract failure is to be carried; no
unrelated editor behavior was changed.

No package was installed, no dependency or lockfile changed, and no UI,
language, CLI, VS Code, release, or distribution work was performed.
`planning/STATUS.json` was not changed because the S144 packet identifies it
as stale and explicitly forbids using it as numbering authority.

## Initial Baseline and Preservation

- Branch: `feat/create-v0.25`.
- Commit: `8691207042853e45db21cb98c774a12d7a6dee85`.
- Initial `git status --short --untracked-files=all`: clean.
- Host: Windows x64. Bun reported version 1.4.5.
- Desktop manifest uses Vue 3.5.41 and Vite 6.4.3. `hutch.config.ts`
  identifies Hutch CLI 0.30.0 and Electrobun 2.0.7.
- The approved `bun run typecheck` invokes `hutch electrobun prepare`; it
  reported preparation complete at `desktop-app/.hutch/devkit`. Final git
  status showed no generated tracked/untracked output and no package/lockfile
  changes.
- Graph tests create and clean temporary project directories, including the
  5,001-file inventory-bound fixture. No build was run, so `desktop-app/dist`,
  existing build outputs, and Vite/Hutch caches were not cleaned.

## Implemented Scope

- Added typed `ProjectGraph` node, edge, endpoint, issue, and state DTOs, plus
  separate `getProjectGraph`, `getProjectGraphState`, and
  `setProjectGraphState` RPCs. `listProjectFiles` retains its existing
  response and behavior.
- Added bounded static graph discovery over the existing project file
  listing. It uses open AMX buffers, preserves nodes on local failures,
  emits directed import/input/output/export relationships, and uses
  path-free private/per-run input endpoints.
- Added deterministic node/edge ordering and identifiers, 240-code-point
  AMX snippet truncation, path scrubbing in display snippets, explicit
  project inventory limit errors, and per-document module-limit issues.
- Added strict project-only graph state validation and revision-checked
  atomic persistence. State bounds approved for this implementation:
  10,000 positions; coordinate and viewport offsets within +/-1,000,000;
  zoom 0.1 through 4; graph section no larger than 2 MiB.
- Updated desktop input configuration parsing to tolerate the recognized
  project `graph` field while keeping local configuration and unknown-field
  rejection strict. Existing `inputs` and `report` settings are preserved.

## Verification Evidence

All commands below ran from `D:\Programming\openamx\desktop-app`.

| Command | Result |
| --- | --- |
| `bun test src/bun/projectGraph.test.ts` | Final Stage 1 run: 7 passed, 0 failed, 33 assertions. Covers node kinds, snippets, overlays, relationship direction, private endpoints, malformed/missing/cyclic imports, module limit, inventory overflow, graph RPC success, and no-project errors. |
| `bun test src/bun/configuration.test.ts src/bun/desktopWorkflow.test.ts src/bun/projectGraph.test.ts` | Final Stage 2 run: 14 passed, 0 failed, 69 assertions. Arithmetic: 4 configuration + 2 workflow + 8 graph tests. |
| `bun run typecheck` | Exit 0. `hutch electrobun prepare` completed, then `vue-tsc --noEmit` passed. |
| `bun run tests/rpc-contract-check.ts` | Exit 1 on each of three runs. It stops at `desktop-app/tests/rpc-contract-check.ts:121`, an earlier V0.12 editor assertion reporting `AMX3002: Expected Number, got Status`; the graph RPC/state assertions later in that script are not reached. The failure’s cause was not established as part of this sprint and was carried per Product Owner direction. Direct graph RPC and graph-state save/load are covered by the passing focused suite. |

### First Failures and Repairs

1. The first graph-suite run had 3 failing tests. The import/output fixture
   used a single-line type declaration rejected by the parser, the endpoint
   test expected a pre-hash input ID, and the module-limit test expected the
   issue on the entry file while the implementation initially reported the
   deepest importer. The fixtures were made syntactically valid, the endpoint
   assertion was corrected, and the module-limit issue was localized to the
   analyzed entry document. The focused graph suite then passed.
2. A later typecheck reported that a test accessed `snippet` on the graph
   node union without narrowing to a file node. The test now narrows on
   `kind`; typecheck passed.
3. The first combined Stage 2 suite had 13 passed and 1 failed because the
   101-module test exceeded Bun's 5-second per-test timeout while graph
   analysis repeated the same reachable module checks. The graph builder now
   reuses successful module-check results from the analyzed reachable graph.
   The combined suite passed 14/0 afterward.
4. The RPC-contract command was repeated to confirm the same earlier
   V0.12 assertion, including after Stage 2. No repair was attempted because
   the failure precedes the new graph assertions and the Product Owner
   directed that it be carried rather than expanded into unrelated editor
   work.

No `bun run build:web`, desktop build, UI/Playwright suite, package install,
or dependency qualification build was run.

## Vue Flow Candidate Qualification

- The Product Owner chose to retain `@vue-flow/core@1.48.2` as the candidate.
  Read-only npm metadata reports MIT licensing, Vue peer range `^3.3.0`, ESM
  entrypoints, and CSS exports.
- The candidate repository
  [bcakmakoglu/vue-flow](https://github.com/bcakmakoglu/vue-flow) reports
  that it was archived on 2026-11-17. The current [official Vue Flow site](https://vueflow.dev/)
  documents `@xyflow/vue@2.0.3` instead. The owner-selected package was not
  silently replaced.
- Current official metadata for [`@xyflow/vue@2.0.3`](https://registry.npmjs.org/@xyflow%2Fvue/latest)
  reports MIT, Vue `^3.5.27` and `@vue/reactivity ^3.5.27` peer requirements,
  ESM entrypoints, and CSS exports. The project has Vue 3.5.41, but this
  package was not selected or installed.
- Official docs describe ARIA/live-region label configuration, a key-press
  composable, and custom Vue/CSS styling. This is documentation evidence,
  not a keyboard/accessibility acceptance test.
- **Bundle qualification: NOT RUN.** The approved scope prohibited package
  installation and `build:web`; Vite/Electrobun bundle compatibility is
  unproven. The retained candidate is not fully qualified for S145 adoption.

Read-only sources consulted:

- <https://registry.npmjs.org/@vue-flow%2Fcore/latest>
- <https://github.com/bcakmakoglu/vue-flow>
- <https://vueflow.dev/>
- <https://vueflow.dev/learn>
- <https://registry.npmjs.org/@xyflow%2Fvue/latest>
- <https://vueflow.dev/api-reference/types/aria-label-config>
- <https://vueflow.dev/api-reference/composables/use-key-press>

## Acceptance Matrix

| Area | Status | Evidence / residual |
| --- | --- | --- |
| Typed graph DTO and separate graph RPC | PASS | Focused service test returns listed file nodes; file listing contract remains separate. |
| Static discovery, overlays, import/export/input/output directions | PASS | Focused graph tests cover these relationships and open-buffer behavior. |
| Path privacy and per-document failure isolation | PASS | Private mapping paths are absent from returned graph; malformed, missing, and cyclic cases retain nodes and report localized issues. |
| Existing file/folder and module limits | PASS | 5,001-file inventory fails explicitly; 101-module overflow yields a per-entry issue. |
| Graph settings validation and persistence | PASS | Focused configuration/service tests verify strict bounds, revision checks, atomic update path, and preservation of inputs/report. |
| Desktop typecheck | PASS | `bun run typecheck` exit 0. |
| RPC contract runner | FAIL | Stops at the earlier V0.12 `Expected Number, got Status` assertion before graph assertions. |
| Vue Flow license/metadata and docs review | PASS WITH LIMITS | Candidate metadata and official documentation reviewed; not a legal conclusion or full qualification. |
| Vue Flow Vite/Electrobun bundle and actual keyboard/accessibility behavior | NOT RUN | No install/build/UI work authorized in this sprint stage. |
| Release, publication, deployment, distribution, platform certification | NOT RUN | Not authorized. |

## Builder Recommendation

The graph service/RPC and graph settings foundation are implemented, and the
focused graph/configuration/workflow tests plus desktop typecheck pass. The
Builder recommends recording the implementation as submitted with residuals,
without upgrading the RPC-contract failure or the unrun Vue Flow bundle
qualification. The separate Product Owner disposition is recorded below.
Sprint 145 UI work and dependency adoption remain gated.

## Product Owner Closeout (2026-12-05)

The Product Owner stated: “Sprint 144 is accepted and can be closed.”
Record Sprint 144 as **ACCEPTED/CLOSED WITH RECORDED RESIDUALS** at the
documented scope. The RPC-contract runner still fails before reaching the
graph assertions, and Vite/Electrobun bundle qualification for the retained
`@vue-flow/core@1.48.2` candidate remains NOT RUN. Neither residual is
reclassified as passed. No release, publication, deployment, distribution,
or platform-certification authority follows from this closeout.

## Plan Corrections

- The packet's recommended `@vue-flow/core` candidate is archived; the
  official site now documents `@xyflow/vue`. The Product Owner explicitly
  retained the archived candidate for now, so no substitute was selected.
  S145 still needs bundle/accessibility qualification or a revised candidate
  decision.
- The broad RPC-contract command fails before reaching the newly added graph
  assertions. The Architect should decide how to isolate or disposition the
  earlier V0.12 editor assertion before relying on that runner as S144 proof.
- The module-analysis result cache was needed to keep the exact 101-module
  boundary test within the existing test-runner timeout. No product bounds or
  graph contract were changed.
