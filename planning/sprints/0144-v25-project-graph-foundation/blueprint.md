# Sprint 144 Blueprint: V0.25 Project Graph Foundation

## Approach

1. Reconcile this packet with the V25 master plan, authoritative feature brief,
   and accepted S143 baseline. Record the initial branch/commit/worktree and
   obtain exact Product Owner authorization before any source edits, tests,
   builds, dependency changes, or network-affecting actions.
2. Freeze the graph DTO, relationship directions, endpoint identity, issue
   model, project/local/per-run mapping behavior, and configuration payload
   before implementation. Use [`graph-contract.md`](graph-contract.md) as the
   proposed baseline; escalate material deviations rather than silently
   broadening scope.
3. Qualify Vue Flow independently and in parallel with the graph model:
   confirm license and notices, Vue 3 compatibility, Vite/Electrobun bundle
   behavior, accessibility/keyboard needs, and styling fit. Do not add the
   dependency or select a substitute until qualification and authorization
   permit it.
4. Add graph DTO/RPC types and a separate `getProjectGraph` operation. Keep
   file enumeration separate from graph analysis; use the existing project
   listing as the source of visible file nodes.
5. Implement bounded graph discovery in the Bun desktop service. Analyze
   static AMX declarations and imports only; use open-tab overlays for
   unsaved text, disk text for unopened files, validated project mappings for
   project-file input edges, and endpoint nodes for local/private, per-run,
   external, unresolved, and targetless relationships.
6. Preserve file nodes and localize parse/import/module-bound failures.
   Project inventory overflow returns an explicit graph-limit RPC error;
   per-document module-analysis overflow becomes a path-specific issue. Never
   return a silently truncated successful graph.
7. Extend configuration validation for the optional `graph` section. Persist
   only layout and viewport state through the existing revision-checked
   atomic update path. Prove that input/report settings and strict validation
   remain intact.
8. Add focused graph-service, RPC-contract, and configuration tests. Verify
   node and edge determinism, source freshness, containment, failure
   isolation, privacy, and limit behavior. Do not add graph UI tests to S144;
   those belong to S145.
9. Record exact commands, working directories, host/toolchain, dependency
   qualification results, all first failures and retries, and any unrun or
   blocked checks in Builder evidence. Confirm Sprint 145 entry criteria.

## Dependency and Work Boundaries

- Graph contract and Vue Flow qualification may proceed in parallel.
- Service/RPC implementation depends on an agreed graph contract.
- Project settings implementation depends on stable graph node identity and
  approved persistence shape.
- S145 depends on the S144 graph RPC/settings behavior and an approved graph
  rendering dependency. If the Vue Flow candidate is not qualified, stop
  before selecting a substitute.
- S146 owns integrated V0.25 acceptance and closeout; S144 does not claim
  feature completion.

## Source Owners and Test Homes

- `desktop-app/src/shared/rpc.ts` - graph DTO and RPC contract.
- `desktop-app/src/bun/desktopService.ts` - bounded discovery, open-buffer
  overlay, path safety, RPC handling.
- `desktop-app/src/bun/desktopWorkflow.ts` - existing effective input
  resolution semantics to reuse without reading data contents.
- `desktop-app/src/bun/configuration.ts` and
  `desktop-app/src/bun/configuration.test.ts` - strict project settings
  validation, revisions, atomic persistence.
- `src/editor/moduleAnalysis.ts` - bounded static AMX module analysis.
- `src/typechecker/checkDocument.ts` and `src/runtime/outputData.ts` - static
  declarations and output metadata to inspect for reusable helpers; do not
  execute runtime output generation.
- `desktop-app/tests/rpc-contract-check.ts` - RPC contract test home.
- Proposed `desktop-app/src/bun/projectGraph.test.ts` - focused service test
  home, if consistent with existing test organization.

## Preservation and Stop Conditions

- Preserve unrelated worktree changes, existing build outputs, package
  artifacts, caches, and all prior sprint evidence. Record baseline before
  authorized write-capable actions.
- Do not clean caches or write build/test output outside explicitly authorized
  paths.
- Stop for an accepted-contract discrepancy, unsafe path resolution, private
  path/content leakage, graph-limit ambiguity, unexpected writes, or
  unapproved network/dependency changes. Preserve evidence and request
  disposition; do not patch around a blocker.
- Keep historical residuals and accepted S143 evidence unchanged. No release,
  publication, deployment, distribution, or platform-certification authority
  follows from packet preparation or S144 evidence.
