# Sprint 0167 Replanned Builder Handoff: V0.28.1 Residual UI and Graph Repair

You are resuming OpenAMX Sprint 0167 after the Architect's evidence-based
replan. Work only from this sprint folder and the current V0.28.1 master
plan. The remaining work is the signature-help Vite mock response, an exact
current-revision native Graph verification run, and the deferred desktop/root
validation. Previously passing focused UI outcomes remain valid evidence.
Do not reopen the completed chart-table correction or close V0.28.1.

## Read First

- `.agents/120x-agent-identity.md`
- `.agents/main.md`
- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/ARCHITECT_BRIEFING.md`
- `planning/plan-openamxV28.1MasterSprintPlan.md`
- `planning/sprints/0167-v0281-residual-issue-repair/requirements.md`
- `planning/sprints/0167-v0281-residual-issue-repair/blueprint.md`
- `planning/sprints/0167-v0281-residual-issue-repair/acceptance.md`
- `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts`
- S164 `issue-ledger.md` and `builder-evidence.md`
- S165 and S166 `builder-evidence.md`
- The five focused UI tests and Graph source/test files named in
  `requirements.md`
- `planning/sprints/0080-v13-interactive-html-desktop-preview/builder-evidence.md`
  for the existing native WebView2/CDP test precedent

## Task Contract

- **objective:** Complete Sprint 0167 by supplying the missing
  signature-help test-mock response, proving native Graph behavior on the
  exact current revision, and finishing the deferred validation.
- **owns:** After a fresh explicit code gate, change
  `desktop-app/spikes/sprint042-workflow-harness/src/mockRpc.ts` only to
  return the existing signature-help response for the tested `an.add`
  second-argument cursor. Run the focused signature-help UI test, rebuild
  and rerun native Graph using the unique paths in `blueprint.md`, run the
  deferred desktop/root checks, then update Sprint 0167 evidence and
  closeout records. Other product/test changes require a separate fresh
  code gate after new evidence.
- **must_not:** Reopen the resolved chart-table/preview-image test; change
  the confirmed Help/Export/focus/signature-help contracts or weaken UI
  assertions; change the native signature-help service or CodeEditor solely
  to address the mock omission; modify unrelated features or prior-sprint
  artifacts; restore, clean, or overwrite existing outputs; reuse the
  earlier native build/test output folders; claim an unknown historical
  executable was fixed; close V0.28.1 or imply release/readiness authority.
- **acceptance:** Meet every criterion in `acceptance.md`. Preserve the
  passing prior focused evidence, and get the signature-help UI rerun to
  pass 1/0/0 with the expected active `x2` parameter. The rebuilt native
  Graph regression proves the current committed revision's real RPC/UI
  round trip with recorded operation timings. Complete the deferred desktop
  and root checks; any new product defect needs a separate evidence-based
  gate.
- **verification:** From `desktop-app`, rerun signature-help with one worker,
  an exact title filter, and a distinct output path absent before the run:

  ```powershell
  bun run test:ui --workers=1 --grep "desktop CodeMirror presents native completions and every active signature overload" --output test-results\sprint0167-signature-help-acceptance
  ```

  Confirm `build\sprint0167-native-final` is absent, then build the native
  test target from current `HEAD`:

  ```powershell
  $env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0167-native-final'
  bun run build
  ```

  With that test-only package running and its WebView2 endpoint assigned to
  `OPENAMX_NATIVE_CDP_URL`, confirm the graph test output path is absent and
  run from `desktop-app`:

  ```powershell
  bun run test:ui --workers=1 --grep "native Graph RPC loads, saves, and restores graph state" --output test-results\sprint0167-graph-native-current
  ```

  Then run `bun run typecheck`, `bun run test`, and `bun run build:web` from
  `desktop-app`; run `bun run build`, `bun run test`, `git diff --check`, and
  `git status --short --untracked-files=all` from the repository root.
  After any correction, use a new absent test output directory.

## Mandatory Builder Code Gate

Before every source or test edit, stop and present the exact file-by-file
plan, scope guards, and acceptance criteria; wait for explicit approval.
Approval of this sprint pack is not approval to edit code. If diagnosis
changes the proposed files or Graph identifies a wider cause, present a new
gate before changing anything.

## Native Graph Evidence Gate

Build the package from current committed `HEAD` using the unique
`OPENAMX_ELECTROBUN_BUILD_FOLDER=build\sprint0167-native-final`; confirm the
folder is absent before building. Connect only to that test package through
its test-only WebView2 CDP endpoint. The Graph test must fail clearly if the
endpoint is absent; do not skip it. Use only a synthetic project created by
the test under the OS temporary directory. Capture current revision,
worktree status, package identity, each Graph RPC operation/result/duration,
and UI save/reload evidence. Use the new absent
`test-results\sprint0167-graph-native-current` output path. A pass proves
the exact current build, not an unknown historical executable.

## Test Output and Artifact Gates

Before each new focused run, verify its requested
`test-results/sprint0167-*` directory is absent. If present, stop and request
a different path. Do not replace or clean the shared Playwright result
directory, and do not reuse earlier S0167 outputs. Do not rerun the diagram
test unless another change affects it; if it is rerun, snapshot both
protected Sprint 112 output hashes before and after. Do not run `git restore`
or delete any artifact.

## Closeout

Record the exact revision, environment, commands/counts, native Graph timing
and result evidence, output-path checks, protected hashes, and changed-file
list in `builder-evidence.md`. Keep historical S160-S166 results unchanged.
Update only Sprint 0167 planning entries and the master plan's current issue
dispositions. Leave full V0.28.1 integrated acceptance for a later sprint.
