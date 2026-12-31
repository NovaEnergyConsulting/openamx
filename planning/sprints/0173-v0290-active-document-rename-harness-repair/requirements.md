# Sprint 0173 Requirements: V0.29.0 Active-Document Rename Harness Repair

## Goal

Resolve the remaining active-document rename regression by making the browser
harness model a successful rename in the ordinary fixture used by the test,
then prove the resulting active-document identity and initialization behavior.
Do not change product behavior unless new evidence proves the application is
the cause; if so, stop and request an Architect replan.

This sprint addresses only this rename regression. Sprint 0172 and V0.29.0
remain open until their other acceptance evidence and dispositions are
complete. No release, packaging, distribution, or certification is
authorized.

## Evidence and Plan Correction

Sprint 0172 changed the regression from an obsolete native-prompt expectation
to the current inline rename interaction. The second attempt still observed
`duplicate.amx` as active after Enter. Source inspection now identifies a
fixture mismatch: `renameProjectItem` in
`desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts` updates the
workflow fixture's file tree and active path only inside the
`projectExplorerWorkflowFixture` branch. The failing
`initial-active-document.pw.ts` test uses the ordinary browser fixture. In
that path, the mock returns a successful result with the old active path, so
the test cannot observe the state transition it is meant to verify.

This corrects the prior plan's incomplete diagnosis: changing the interaction
to inline rename was necessary, but it did not ensure the selected harness
fixture simulated the accepted rename contract. The observed failure is not
evidence by itself of a production defect.

## Inputs

- Sprint 0172 diagnosis and exact outcomes:
  `planning/sprints/0172-v0290-acceptance-residual-investigation-and-repair/builder-evidence.md`
- Existing regression:
  `desktop-app/tests/ui/initial-active-document.pw.ts`
- Harness RPC and fixture state:
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`
- Accepted rename contract:
  `planning/sprints/0169-v0290-project-item-filesystem-rpc-foundation/service-rpc-contract.md`
- Accepted Explorer behavior:
  `planning/sprints/0170-v0290-explorer-selection-clipboard-item-actions/acceptance.md`
- Current V0.29.0 scope and closeout boundary:
  `planning/plan-openamxV29MasterSprintPlan.md`

## In Scope

- Confirm the test uses the ordinary fixture and that the rename request
  reaches the mock with the expected source path and destination basename.
- Model a successful rename in the ordinary mock fixture, including its
  created-file listing and active path when the renamed item is active.
- Strengthen the existing regression to observe the rename request, updated
  Explorer listing, active path, and the expected single analysis and preview
  for the renamed document identity.
- Preserve existing error, collision, and Project Explorer workflow-fixture
  behavior.
- Record exact verification and any divergence in this sprint's
  `builder-evidence.md`; update the current planning records without closing
  Sprint 0172 or V0.29.0.

## Out of Scope

- Changes to production behavior in `App.vue`, `ProjectExplorer.vue`,
  `desktopService.ts`, or the accepted Sprint 0169 RPC contract.
- Reworking the rename UI, changing the inline rename interaction, or
  weakening/removing the regression assertion.
- The diagram harness mismatch, native Graph prerequisites, nested Reveal
  native retest, narrow-width review, keyboard selection, outbound-import
  warning/re-confirmation, or other Sprint 0172/V0.29.0 acceptance residuals.
- Release, packaging, publication, distribution, certification, or
  cross-platform readiness claims.

## Constraints

- Before editing either test or harness code, present a separate,
  file-by-file Builder code plan with scope guards and acceptance criteria;
  wait for explicit Lead Developer approval of that plan.
- Keep code ownership to
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts` and
  `desktop-app/tests/ui/initial-active-document.pw.ts`. If a supported fix
  requires another code file or a product decision, stop and request a
  replan.
- Confirm each `test-results\sprint0173-*` output directory is absent before
  using it. Preserve all Sprint 0172 outputs and evidence.
- Do not infer V0.29.0 closeout from this focused regression passing.
