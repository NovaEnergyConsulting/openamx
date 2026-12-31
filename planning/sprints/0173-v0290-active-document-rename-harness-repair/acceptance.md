# Sprint 0173 Acceptance: V0.29.0 Active-Document Rename Harness Repair

Sprint 0173 is complete when all of the following are true:

1. The Builder confirms the active-document test uses the ordinary browser
   fixture and records that the rename RPC reaches the harness mock with
   source `duplicate.amx` and destination `renamed.amx`.
2. After separate, explicit code-gate approval, only
   `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts` and
   `desktop-app/tests/ui/initial-active-document.pw.ts` are changed among
   code files. If evidence instead requires product-code changes, the Builder
   stops for an Architect replan.
3. The ordinary fixture models a successful active-document rename: the
   source entry is absent from the resulting listing, the renamed entry is
   present, and the active path in the returned state uses `renamed.amx`.
   Existing workflow-fixture conflict/rejection behavior remains covered and
   unchanged.
4. The active-document regression proves the exact rename request, visible
   listing transition, active-path transition, and exactly one analysis and
   one preview for each resulting AMX document identity, including the
   renamed URI. No automatic Run request is introduced.
5. The focused active-document rename test and the Project Explorer workflow
   suite pass using fresh `sprint0173-*` output directories. `bun run
   typecheck`, `bun run test`, and root `git diff --check` pass. Exact
   commands, output paths, exit codes, counts, and any warnings are recorded
   in `builder-evidence.md`.
6. `planning/state.md`, `planning/decisions.md`, `planning/questions.md`,
   `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md` accurately
   record the result. Sprint 0172 and V0.29.0 remain open unless their
   separate acceptance gates are completed or explicitly dispositioned.
7. No release, packaging, publication, distribution, certification, or
   platform-readiness claim is made.

Passing this sprint resolves only the active-document rename harness
regression. It does not close the remaining Sprint 0172 or V0.29.0 acceptance
items.
