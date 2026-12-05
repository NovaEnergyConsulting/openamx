# Sprint 144 Verification Plan

## Status and Authorization

Architect-prepared candidate. This packet authorizes planning only. Obtain
separate exact Product Owner authorization for source changes, dependency
qualification actions that may access the network, test/build commands,
output roots, cache policy, retry/stop policy, and evidence handling.

## Baseline and Preservation

- Before authorized write-capable work, record branch/commit and
  `git status --short --untracked-files=all`.
- Record Bun, Node, package state, OS, architecture, and Vue Flow candidate
  version/source used for qualification. Keep license analysis separate from
  a legal conclusion.
- Preserve existing `dist`, generated assets, Hutch/Vite caches, package
  lockfiles, user changes, and earlier sprint artifacts unless a separate
  exact authorization names a required output.
- Use a unique S144 evidence/output root if tests or builds write artifacts.
  Do not direct output into earlier sprint directories.
- Preserve the first failure and every retry chronologically. Record actual
  network/cache behavior only when the evidence establishes it.

## Focused Desktop Verification

After authorization, run from `desktop-app/`. The graph test path below is
proposed until the S144 test file exists.

```powershell
bun test src/bun/configuration.test.ts src/bun/projectGraph.test.ts
bun run tests/rpc-contract-check.ts
bun run typecheck
```

Acceptance of test commands:

- Configuration tests cover absent/present graph state, valid layout and
  viewport, invalid/unknown nested fields, non-finite/out-of-range values,
  excessive settings, revision conflicts, atomic-write behavior, and
  preservation of existing `inputs` and `report`.
- Graph service tests cover each listed `ProjectFileKind`, AMX title/snippet
  fallback, all relationship directions, input mapping provenance, endpoint
  identity, stable ordering, open-buffer-over-disk freshness, malformed and
  cyclic/missing imports, per-document issues, project inventory overflow,
  the 101-module boundary, and path containment/symlink/ignored-path rules.
- RPC contract checks confirm request/response types and verify that no
  absolute/private path or whole file body is returned.

## Dependency Qualification

Use authorized package metadata and documentation to check the selected Vue
Flow candidate for license/notices, Vue 3 compatibility, Vite/Electrobun
bundle compatibility, keyboard/accessibility behavior, and styling. Record
the exact candidate/version and evidence. Do not install or add packages,
edit lockfiles, contact public endpoints, or choose a replacement unless
separately authorized. If the required checks cannot be completed, mark them
`BLOCKED` or `NOT RUN`; do not present the candidate as qualified.

## Build and UI Boundaries

- `bun run build:web` is a possible bundle verification only after exact
  authorization for its Hutch/Vite/worker/resource outputs and caches. It
  must not be run merely to validate this planning packet.
- S144 does not require the Vue Flow package to be added or the workbench UI
  to be built. If the dependency is not yet approved, record bundle
  compatibility as pending S145 qualification.
- Graph navigation, restored view state in the UI, explorer minimization,
  responsive layouts, and Playwright acceptance are S145/S146 gates, not
  S144 passes.

## Required Evidence and Stop Rules

- Classify each criterion `PASS`, `FAIL`, `BLOCKED`, or `NOT RUN` with direct
  evidence, host/tool scope, and owner for any residual.
- Demonstrate that project inventory overflow produces an explicit request
  failure, not a successful partial result. Demonstrate that per-document
  module overflow is localized and does not erase unrelated graph content.
- Demonstrate that malformed/unresolved/cyclic imports preserve file nodes
  and omit only affected import edges.
- Audit settings and RPC payloads for private path disclosure and unsafe
  project-relative resolution.
- Stop on accepted-contract divergence, unexplained writes, unauthorized
  network access, or an unapproved dependency substitution. Preserve raw
  evidence; do not clean or restore without authorization.
- No platform support, installed-app behavior, release readiness, or
  certification claim follows from focused desktop tests or a web bundle.
