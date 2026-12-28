# Sprint 0168 Blueprint: V0.28.1 Current-Build Integrated Verification

## Approach

1. Read the current V0.28.1 master plan, Sprint 0167 evidence, and the
   append-only dispositions in the S164 issue ledger. Confirm the checkout,
   branch, and worktree state. Do not use the older Sprint 0167 tested
   revision as the current revision.
2. Before running UI tests:
   - Confirm the Sprint 0168 build and test output paths below do not exist.
     If one exists, stop and request a fresh unique path; do not clean or
     reuse it.
   - Record existence and SHA-256 hashes for both protected Sprint 112
     outputs named in the master plan.
3. From `desktop-app`, build the current checkout into
   `build\\sprint0168-native`. Record `git rev-parse HEAD`, package version,
   build folder, and package identity.
4. Have the Lead Developer start that exact package as a disposable test
   instance with an isolated profile and a WebView2/CDP endpoint bound only
   to `127.0.0.1:9239`. Do not attach to a normal user session. The test
   environment uses:
   - `OPENAMX_ELECTROBUN_BUILD_FOLDER=build\\sprint0168-native`
   - `OPENAMX_NATIVE_CDP_URL=http://127.0.0.1:9239`
5. Run the complete desktop UI suite with one worker and a unique
   `test-results\\sprint0168-ui` output folder. Confirm the native Graph test
   ran and passed, and that no native-gated test was skipped. The existing
   Graph test creates its own synthetic project under the OS temporary
   directory; do not substitute a personal project.
6. Run the complete desktop theme suite into
   `test-results\\sprint0168-theme`, then desktop typecheck, unit/RPC tests,
   and web build validation.
7. Run root build/tests and the VS Code test script. Run `git diff --check`.
   Capture exact commands, exit codes, pass/fail/skip counts, environment,
   output paths, and any generated-file deltas.
8. Recheck the protected Sprint 112 output hashes. Any difference is a
   failure requiring an explicit report; do not restore or clean the files.
9. Append the current dispositions and Sprint 0168 evidence to planning
   records while preserving all historical S160-S167 outcomes.
10. Record the historical Graph evidence gate as blocked: the Lead Developer
    has no affected historical executable/build, source revision, sanitized
    incident project, timestamped app/WebView logs, or triggering action.
    Do not try to infer the historical cause from the current instance.
    Regardless of current-suite results, V0.28.1 remains open.

## Files to Update

- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/issue-ledger.md`
  (append current dispositions only)
- `planning/sprints/0168-v0281-current-build-integrated-verification/builder-evidence.md`
- `planning/plan-openamxV28.1MasterSprintPlan.md`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/STATUS.json`

Do not edit source or test files. A failing test or a newly confirmed defect
is evidence for a separate repair sprint, not authorization to repair it here.

## Verification Commands

Run each command from the named working directory. In `desktop-app`, the
Lead Developer must start the exact built test package with its isolated
profile before the CDP-backed UI suite.

From `desktop-app`:

```powershell
$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0168-native'
bun run build

$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0168-native'
$env:OPENAMX_NATIVE_CDP_URL = 'http://127.0.0.1:9239'
bun run test:ui --workers=1 --output test-results\sprint0168-ui
bun run test:theme --output test-results\sprint0168-theme
bun run typecheck
bun run test
bun run build:web
```

From the repository root:

```powershell
bun run build
bun run test
git diff --check
```

From `vscode-extension`:

```powershell
bun run test
```

## Outcome Rules

- If the full matrix passes with zero failures and zero skips, close Sprint
  0168 as a current-build verification sprint, but keep V0.28.1 open.
- If a test fails, skips, does not reach assertions, or cannot start, record
  the exact evidence and leave the matrix incomplete. Do not repair or weaken
  tests in this sprint.
- If the historical Graph incident materials remain unavailable, preserve
  that external blocker in the issue ledger and questions. Do not mark the
  Graph incident resolved or close V0.28.1.
