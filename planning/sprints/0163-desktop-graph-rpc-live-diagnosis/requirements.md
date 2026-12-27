# Sprint 0163 Requirements: Desktop Graph RPC Live Diagnosis

## Document Status

Evidence-only follow-up to Sprint 0162. V0.28 remains closed. The Lead
Developer confirmed that relevant incident files are present in the current
project directory, even if untracked or ignored by Git. Their identity and
relationship to the reported timeout still need to be established; this
confirmation does not prove a reproduction or authorize implementation.

## Objective

Use identifiable, project-local incident evidence to establish the actual
build and RPC boundary involved in the reported Graph timeout, or document
the exact reason a live diagnosis remains blocked. Preserve the six Sprint
161/162 UI residuals for the Lead Developer's separate disposition.

## Plan Corrections Carried Forward

- Sprint 162's live reproduction was blocked because its required fixture,
  logs, and target-build identity had not been supplied or identified. The
  Lead Developer has since clarified that relevant files are present locally,
  including files not checked into Git. Sprint 163 must begin with a bounded
  inventory of workspace-local candidates rather than request an external
  project by default.
- This clarification does not identify which local files belong to the
  incident, prove that they are sanitized, or establish that the local
  executable is the one shown in the screenshot. Do not infer those facts.
- Sprint 162's graph mock-harness/service results and six residual outcomes
  remain the current historical evidence. Do not repeat those checks or
  change their classification in this sprint.

## Inputs

- `planning/sprints/0162-desktop-graph-rpc-and-ui-residual-diagnosis/builder-evidence.md`
- `planning/sprints/0162-desktop-graph-rpc-and-ui-residual-diagnosis/requirements.md`
- `planning/plan-openamxV28MasterSprintPlan.md`
- Project-local files that the Lead Developer identified as relevant,
  including untracked or ignored files; use only those clearly associated
  with this incident.
- Graph path: `desktop-app/src/mainview/components/ProjectGraphView.vue`,
  `desktop-app/src/shared/rpc.ts`, `desktop-app/src/bun/index.ts`,
  `desktop-app/src/bun/desktopService.ts`, and
  `desktop-app/src/bun/projectGraph.ts`.
- Existing mock-harness and service tests:
  `desktop-app/tests/ui/document-graph-view.pw.ts` and
  `desktop-app/src/bun/projectGraph.test.ts`. Their S162 results are
  historical evidence and must not be presented as native RPC proof.
- The six residual outcomes and their protected-output history in the S162
  builder evidence.

## In Scope

- Identify the workspace-local candidate fixture, runtime logs, screenshot,
  executable/package, or other incident artifacts. Record a redacted
  relative identifier, file hash where useful, Git tracked/ignored status,
  and why each selected item is relevant. Untracked/ignored status alone is
  not a reason to skip an item.
- Establish the exact executable/build identity and revision represented by
  any candidate reproduction. Distinguish it from the current package
  version, local dev payload, and the screenshot's V0.27.0 title.
- Read the Graph UI/RPC/service path without edits. If the incident fixture
  and executable are clearly identified and safe to use, present a separate
  command/output gate before one live reproduction. Record the exact user
  action, timing, visible outcome, available logs, and the operation/layer
  supported by those logs.
- If a live run is not safe, authorized, reproducible, or attributable to a
  verified target build, document the precise blocker and the smallest
  evidence needed to proceed.
- Preserve the six residuals exactly as recorded in S162. Identify the Lead
  Developer as their disposition owner; do not select, infer, or implement
  any residual decision.
- Recommend a narrowly bounded follow-up only if the evidence identifies a
  specific Graph cause and candidate correction boundary. Otherwise stop at
  diagnosis and state the next required evidence.

## Out of Scope

- Any production, test, dependency, generated, release, or prior-sprint file
  changes.
- Adding, copying, staging, committing, restoring, or deleting local
  untracked/ignored incident assets.
- Running an installer or launching an executable before its identity,
  fixture, side effects, and exact command have been reviewed at a separate
  command/output gate.
- Re-running the S162 graph tests or any of the six residual UI files.
- Assigning or deciding residual fixes, making changes from test assertions
  alone, reopening V0.28, or changing S160/S161/S162 evidence.
- Release, publication, deployment, distribution, certification, or
  platform-readiness claims.

## Constraints

- All investigation is confined to the current project directory. Do not
  access external project paths or unrelated local data.
- Treat local files as potentially private. Inspect only files clearly
  relevant to this incident; do not copy raw contents, private paths, or
  customer data into tracked planning records.
- Before any executable launch or UI command, present the exact target,
  command, fixture, expected outputs, and possible file writes; wait for
  explicit authorization. Stop if the command changes an undeclared file.
- Separate native application evidence from static source inspection,
  mock-harness tests, and service-level tests. The latter two do not prove a
  native webview-to-Bun RPC round trip.
- Do not infer which request timed out from the screenshot. Distinguish
  `getProjectGraph`, `getProjectGraphState`, rendering, and
  `setProjectGraphState` only when direct evidence supports it.
- Preserve V0.28's closed status and the six residuals' unresolved status.
