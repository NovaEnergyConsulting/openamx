# Sprint 0173 Blueprint: V0.29.0 Active-Document Rename Harness Repair

## Approach

The current evidence points to a missing state transition in the harness, not
a confirmed application defect. `App.vue` forwards the inline rename event to
the typed `renameProjectItem` RPC and reconciles the returned workbench state.
The harness mock records the rename, but updates its file tree and active
path only when `projectExplorerWorkflowFixture` is enabled. The failing
active-document test uses the ordinary fixture, where the mock returns the
unchanged path. The accepted Sprint 0169 contract requires successful rename
to update open-tab paths.

1. Reconfirm the test's fixture scenario, the `renameProjectItem` request, and
   the mocked result state without editing source or test files.
2. Submit the concrete code-change plan and wait for separate, explicit
   Lead Developer approval. Approval of this sprint pack is not code-gate
   approval.
3. Extend the mock's ordinary-fixture successful rename transition so it
   updates the renamed entry in `createdFiles` and updates `activePath` when
   that entry is active. Keep the existing workflow fixture's subtree,
   collision, and rejection behavior intact. Do not alter production code.
4. Strengthen the existing regression to assert the exact rename RPC
   (`duplicate.amx` to `renamed.amx`), that the old listing entry is removed
   and the renamed entry appears, and that the active path changes to the
   renamed document. Retain the one-analysis/one-preview assertions and
   verify they use the renamed canonical identity.
5. Run the focused regression, the Project Explorer workflow suite, desktop
   typecheck and tests, then root `git diff --check`. Record actual output,
   counts, exit codes, and any blockers.
6. Update the sprint evidence and planning records. Keep Sprint 0172 and
   V0.29.0 open; this sprint does not disposition their other open checks.

If the reproduction contradicts the harness diagnosis or indicates a real
production defect, stop before changing production code and ask for a revised
Architect pack.

## Files and Ownership

Code files, only after the separate code gate:

- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`
- `desktop-app/tests/ui/initial-active-document.pw.ts`

Sprint evidence and closeout records:

- `planning/sprints/0173-v0290-active-document-rename-harness-repair/builder-evidence.md`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/STATUS.json`
- `planning/ARCHITECT_BRIEFING.md`

Do not modify production UI/service files, the Sprint 0169 contract, the
V0.29.0 master plan, or historical Sprint 0172 evidence.

## Verification Commands

Run from `desktop-app`; confirm output directories are absent first:

```powershell
bun run test:ui --workers=1 tests/ui/initial-active-document.pw.ts --grep "create, duplicate, and rename operations initialize each resulting AMX document once" --output test-results\sprint0173-active-document-rename
bun run test:ui --workers=1 tests/ui/project-explorer-workflows.pw.ts --output test-results\sprint0173-project-explorer-workflows
bun run typecheck
bun run test
```

Run from the repository root:

```powershell
git diff --check
```

The two UI runs are the primary behavioral verification. Desktop typecheck
and tests protect the surrounding app and RPC/service baseline; they do not
substitute for the focused browser evidence or any native-host acceptance.
