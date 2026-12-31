# Sprint 0173 Handoff Prompt: V0.29.0 Active-Document Rename Harness Repair

You are the Builder for Sprint 0173. Read this sprint's
`requirements.md`, `blueprint.md`, and `acceptance.md` before starting. Also
read the cited Sprint 0172 evidence, the current test and harness mock, the
accepted Sprint 0169 service/RPC contract, and Sprint 0170 acceptance.

## Task Contract

- **objective**: Fix the ordinary browser harness's successful active-document
  rename state transition and make the existing regression prove it.
- **owns**: After a separate code-gate approval, only
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts` and
  `desktop-app/tests/ui/initial-active-document.pw.ts` among code files.
  Closeout records are limited to this sprint's `builder-evidence.md` and
  Sprint 0173 entries in `planning/state.md`, `planning/decisions.md`,
  `planning/questions.md`, `planning/STATUS.json`, and
  `planning/ARCHITECT_BRIEFING.md`.
- **must_not**: Edit code before the separate explicit code-gate approval.
  Do not change production UI/service behavior, weaken or remove assertions,
  change the accepted Sprint 0169 contract, alter historical Sprint 0172
  evidence, bundle other acceptance residuals, or claim Sprint 0172/V0.29.0
  closeout or release/distribution/certification.
- **acceptance**: Meet every criterion in `acceptance.md`. The ordinary
  fixture must model the successful rename in both its listing and active
  state; the regression must verify the exact RPC, the renamed active URI,
  and one analysis plus one preview for that identity. Existing workflow
  fixture rename behavior remains intact.
- **verification**: From `desktop-app`, first confirm the two
  `test-results\sprint0173-*` paths are absent, then run the focused
  `initial-active-document.pw.ts` command and full
  `project-explorer-workflows.pw.ts` command in `blueprint.md`, followed by
  `bun run typecheck` and `bun run test`. From the repository root run
  `git diff --check`. Record actual output, paths, counts, and exit codes.

## Mandatory Builder Code Gate

Before editing either code file:

1. Reproduce and trace the rename request and returned state without editing
   source or test files.
2. Present the exact file-by-file change plan, including why both files are
   needed, scope guards, acceptance criteria, and verification commands.
3. Wait for explicit Lead Developer approval of that concrete plan.

If reproduction shows the application rather than the harness is at fault,
or another code file is necessary, stop and request a revised Architect pack.
Approval of this handoff is not code-gate approval.

Do not treat completion of this focused harness repair as Sprint 0172 or
V0.29.0 acceptance closeout.
