# Sprint 145 Handoff Prompt

You are the Builder for OpenAMX Sprint 145: V0.25 Vue Flow Workbench
Integration.

## Read First

- `planning/state.md`, `planning/decisions.md`, and
  `planning/plan-openamxV25MasterSprintPlan.md`.
- The authoritative `planning/ideas/features-V25.md` brief.
- Every S145 packet document, especially `requirements.md`, `ui-contract.md`,
  `acceptance.md`, and `verification-plan.md`.
- S144 `builder-evidence.md`, accepted graph DTO/RPC/state tests, and current
  `App.vue`, `ProjectExplorer.vue`, `RecentProject`/session-state, Help
  Center, Playwright harness, and resizable workbench tests.

## Authority Gate

This packet authorizes planning only. Obtain separate exact Product Owner
authorization before source edits, dependency/lockfile changes, package
installation, bundle/UI tests, network/cache-affecting actions, output roots,
or closeout. Record the initial worktree, exact commands and host/tool
matrix, dependency candidate, output/cache policy, retry/stop rules, and
source-fix policy.

The retained candidate is `@vue-flow/core@1.48.2`; S144 records that its
repository is archived and Vite/Electrobun bundle qualification and actual
keyboard/accessibility behavior are NOT RUN. Do not silently switch to
`@xyflow/vue` or another package. If the authorized candidate qualification
fails, stop and request a new Product Owner decision.

Preserve S144 evidence, including the earlier V0.12 RPC-contract assertion
failure and unrun bundle qualification. Do not change unrelated V0.12 editor
behavior to make an aggregate command pass. Preserve user changes, existing
build outputs, package lockfiles, Hutch/Vite caches, and prior sprint
artifacts.

## Builder Task After Authorization

- Qualify and integrate the exact authorized rendering candidate.
- Add the graph toggle immediately before Project Files and render the typed
  graph in a dedicated view that replaces both document panes.
- Use deterministic folder/path grouping for nodes with no saved positions;
  restore/persist graph positions and viewport through S144 state RPCs.
- Center the active document on entry, or fit the graph when no document is
  active. Preserve node positions while applying the entry viewport behavior.
- Open editable file nodes through the existing unsaved-change/navigation
  flow. Use existing external-open behavior for generated HTML/PDF/DOCX nodes
  without leaving graph mode. Endpoint nodes do not navigate.
- Keep the explorer available, add accessible minimization, and persist its
  collapsed state per project in existing workbench/session state, separate
  from graph state.
- Implement explicit loading, empty, issue, RPC/state error, and render error
  states. Add the Help Center topic and focused Playwright coverage.
- Verify candidate keyboard/ARIA behavior and Enter/Space activation for a
  focused editable node. Do not claim unsupported arrow-key behavior.
- Run only authorized checks. Preserve first failures/retries, exact
  commands/CWDs, raw artifacts, and dependency/output/cache provenance.
- Complete Builder evidence and a recommendation, then wait for separate
  Product Owner disposition. Hand off unresolved gates to S146.

## Stop Conditions

Stop and request an amendment for candidate bundle/accessibility failure,
library substitution, an S144 contract change, graph-state loss or silent
revision conflict, dropped unsaved edits, project-state leakage, inaccessible
critical controls, unexplained writes, or unauthorized network/cache
activity. Preserve evidence; do not clean or restore without explicit
authorization.

No release, version change, publication, deployment, distribution, or
platform-certification authority follows from this handoff.
