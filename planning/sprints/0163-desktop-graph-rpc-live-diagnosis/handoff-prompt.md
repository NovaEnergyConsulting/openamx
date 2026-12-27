# Sprint 0163 Builder Handoff: Desktop Graph RPC Live Diagnosis

You are the Builder for OpenAMX Sprint 0163. Execute only the evidence-only
scope in this folder. V0.28 remains closed.

## Read First

- `.agents/main.md`
- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/sprints/0163-desktop-graph-rpc-live-diagnosis/requirements.md`
- `planning/sprints/0163-desktop-graph-rpc-live-diagnosis/blueprint.md`
- `planning/sprints/0163-desktop-graph-rpc-live-diagnosis/acceptance.md`
- `planning/sprints/0162-desktop-graph-rpc-and-ui-residual-diagnosis/builder-evidence.md`

## Task Contract

- **objective:** Establish from project-local incident evidence the target
  build and RPC boundary for the reported Graph timeout, or document the
  exact blocker and next evidence needed.
- **owns:** Read-only inspection of incident-related local artifacts and the
  Graph source path; creation of this sprint's `builder-evidence.md`; and
  S163-specific updates to `planning/state.md`, `planning/decisions.md`,
  `planning/questions.md`, `planning/STATUS.json`, and
  `planning/ARCHITECT_BRIEFING.md`.
- **must_not:** Edit source, test, dependency, generated, release, or
  prior-sprint files; add, stage, commit, copy, move, restore, or delete local
  incident assets; run an installer; rerun the S162 graph tests or any of the
  six residual UI files; infer causes; decide residual dispositions; or
  reopen V0.28.
- **acceptance:** Meet every criterion in `acceptance.md`, including
  project-local evidence provenance, a supported live Graph diagnosis or
  precise blocker, unchanged S162 residual outcomes, and no unauthorized
  changes.
- **verification:** From the repository root, run exactly:

  ```powershell
  git rev-parse HEAD
  git status --short --untracked-files=all
  git diff --check
  ```

  If a live run is separately authorized, record its exact executable,
  command, fixture, output, and before/after worktree status. These Git
  commands do not prove native RPC behavior.

## Command/Output Gate

Before any executable launch or UI command, separately present the exact
target and build identity, command, fixture, expected outputs, and possible
file writes. Wait for explicit authorization. Do not run the setup archive
or installer. If the command changes an undeclared file, stop and preserve
the change for review.

The Lead Developer owns disposition of the six residuals. Preserve their
S162 outcomes and await explicit decisions; do not turn the assignment of
ownership into an implementation request.

At completion, record exact files changed, commands and outcomes, artifact
provenance, build identity, live result or blocker, residual status, and the
next evidence gate in `builder-evidence.md`. Stop at diagnosis; a later
Architect pack is required before any repair.
