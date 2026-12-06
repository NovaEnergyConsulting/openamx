# Sprint 146 Blueprint: V0.25 Integrated Acceptance and Closeout

## Approach

1. Reconcile accepted S144/S145 historical contracts, Builder evidence, and
   residuals. Apply the Product Owner's 2026-12-06 file-only amendment to the
   pending S146 acceptance. Obtain separate exact S146 Product Owner
   authorization for baseline, commands/surfaces, output roots, build
   destination, network/cache policy, source-fix policy, retry/stop rules,
   and closeout process.
2. Record branch/commit and complete initial worktree status. Preserve user
   changes, S144/S145 evidence, current desktop `dist`, generated resources,
   package lockfiles, Hutch/Vite caches, and existing Playwright artifacts.
   Identify authorized output destinations before write-capable checks.
3. Inventory the current OS/architecture, Bun/Node/Vue/Vite/Playwright
   versions, dependency state, and build/cache state. Keep S145's Windows
   Vite/Chromium results scoped to their original evidence; do not generalize
   them to native/installed apps or other platforms.
4. Run the focused graph/configuration/workflow/session tests. Reconfirm
   file-only nodes, one ordinary project-file node per mapped CSV/JSON input,
   project-relative path display, file-to-file import and mapped-input edges,
   absence of endpoint-only relations, mapping provenance, freshness, privacy,
   bounds, and configuration persistence as an integrated service baseline.
5. Re-run the amended UI matrix across file-only Graph View, Project Explorer,
   resizable workbench behavior, keyboard activation, generated-file opening,
   state    restoration, Help Center, and narrow/wide layouts. Assert mapped input
   files appear once and outside-root mappings create no graph node.
6. On Windows, account for the configured Playwright server command's
   POSIX-style executable path. If authorized, launch the same workflow
   harness through Bun, verify its loopback endpoint returns HTTP 200, reuse
   it for Playwright, record the process, and stop it after the run. Do not
   change the harness configuration merely to hide this known limitation.
7. Run desktop typecheck and the approved `build:web` at the exact authorized
   output scope. Record Hutch/Vite/worker/resource writes and the existing
   Vite chunk-size warning. Do not infer native packaging or installed-app
   behavior from the web bundle.
8. Run the desktop RPC-contract command only within the authorized matrix.
   Preserve the known pre-graph V0.12 assertion failure exactly; do not edit
   unrelated editor behavior. Direct graph tests remain the relevant graph
   evidence if the aggregate runner does not reach graph assertions.
9. Verify Help Center content, allowed file-to-file edge directions/labels,
   absence of endpoint nodes/edges, every file-kind fallback, graph state
   restoration, and explorer-per-project state. Audit the accepted residuals
   from S144/S145 and preserve any that S146 cannot directly resolve.
10. Preserve all first failures and retries, run final `git diff --check`,
    current worktree and protected-output audits, complete the integrated
    matrix, and submit a Builder recommendation for separate Product Owner
    disposition.

## Dependencies and Work Boundaries

- S146 depends on accepted S144 graph settings/discovery and S145 UI/session
  integration, with the 2026-12-06 Product Owner amendment superseding only
  endpoint representation for the pending integrated acceptance.
- Direct graph/configuration/session tests establish service evidence;
  Playwright establishes browser-harness interaction evidence. Keep these
  evidence classes distinct.
- Typecheck and `build:web` validate the authorized Vue/Vite/Hutch scope,
  not native/installed app behavior.
- The file-only amendment is planning-only. Obtain separate exact code-gate
  approval before implementing it. Any further discrepancy requiring a
  behavior or accepted-contract change is a finding; stop and seek another
  narrow amendment rather than silently fixing it.
- S146 owns integrated acceptance and closeout only. Release activities are
  separately controlled.

## Relevant Files and Test Homes

- `desktop-app/src/bun/projectGraph.ts` and
  `desktop-app/src/bun/projectGraph.test.ts` - bounded static graph and
  file-only service-level acceptance.
- `desktop-app/src/bun/configuration.ts`,
  `desktop-app/src/bun/configuration.test.ts`, and
  `desktop-app/src/bun/desktopSession.test.ts` - graph bounds, persistence,
  settings preservation, and per-project explorer state.
- `desktop-app/src/shared/rpc.ts` - file-only graph DTO and RPC types.
- `desktop-app/src/mainview/components/ProjectGraphView.vue` - file-node
  rendering and file-to-file edge display.
- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts` and
  `desktop-app/tests/ui/document-graph-view.pw.ts` - file-only UI fixture and
  rendering/navigation acceptance.
- `desktop-app/tests/rpc-contract-check.ts` - graph and session RPC
  assertions; the broader runner carries the earlier V0.12 assertion failure.
- `desktop-app/src/mainview/App.vue`,
  `desktop-app/src/mainview/components/ProjectGraphView.vue`, and
  `desktop-app/src/mainview/components/ProjectExplorer.vue` - graph mode,
  navigation, state, and explorer.
- `desktop-app/src/mainview/components/help-content.json` - user guidance.
- `desktop-app/tests/ui/document-graph-view.pw.ts` - integrated Graph View
  behaviors.
- Regression suites:
  `desktop-app/tests/ui/project-explorer-workflows.pw.ts`,
  `desktop-app/tests/ui/project-explorer-paths.pw.ts`,
  `desktop-app/tests/ui/resizable-runtime.pw.ts`,
  `desktop-app/tests/ui/workbench-comfort.pw.ts`, and
  `desktop-app/tests/ui/help-center.pw.ts`.
- `desktop-app/package.json` and `desktop-app/playwright.config.ts` - exact
  commands, build destinations, and Windows workflow-harness behavior.

## Stop Conditions

- Stop on accepted-contract divergence, unexplained writes, unauthorized
  network/cache activity, or output outside the authorized roots.
- Stop for source changes, dependency changes, destructive cleanup, or
  retries outside the exact S146 authorization.
- Preserve raw evidence and user changes; do not restore/delete prior output
  or rewrite previous sprint records without explicit authorization.
- No release, publication, deployment, distribution, or platform
  certification authority follows from this packet.
