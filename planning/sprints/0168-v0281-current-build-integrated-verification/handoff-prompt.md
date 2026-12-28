# Sprint 0168 Builder Handoff: V0.28.1 Current-Build Integrated Verification

You are the Builder for OpenAMX Sprint 0168. Run the current-build integrated
verification exactly as documented in this folder. This sprint does not close
V0.28.1.

## Read First

- `.agents/120x-agent-identity.md`
- `.agents/main.md`
- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/ARCHITECT_BRIEFING.md`
- `planning/plan-openamxV28.1MasterSprintPlan.md`
- `planning/sprints/0168-v0281-current-build-integrated-verification/requirements.md`
- `planning/sprints/0168-v0281-current-build-integrated-verification/blueprint.md`
- `planning/sprints/0168-v0281-current-build-integrated-verification/acceptance.md`
- Sprint 0167 `builder-evidence.md`
- Sprint 0164 `issue-ledger.md`

## Task Contract

- **objective:** Verify the full current-build test matrix, including native
  Graph UI/RPC behavior, and record why V0.28.1 remains open.
- **owns:** Build and run the exact current checkout using the verification
  commands in `blueprint.md`; collect current-build and suite evidence; append
  Sprint 0168 dispositions to the S164 issue ledger; update only the planning
  and Sprint 0168 evidence files listed in `blueprint.md`.
- **must_not:** Claim the current build reproduces or attributes the historical
  Graph timeout; close V0.28.1; change source, tests, fixtures, assertions, or
  product behavior; use a normal user profile; skip a required suite; or
  restore, clean, or overwrite prior/protected outputs.
- **acceptance:** Meet every criterion in `acceptance.md`. All current-build
  suites must pass with zero failures and zero skips for Sprint 0168 to close.
  Regardless of that result, V0.28.1 remains open until the historical Graph
  timeout is reproduced and attributed using its actual incident evidence.
- **verification:** Run the exact commands below from their named
  directories, with the package build and test-only WebView2 endpoint
  configured as shown. Verify the Sprint 0168 output paths are absent before
  each run; if a path exists, stop and request a new unique path.

From `desktop-app`:

```powershell
$env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0168-native'
bun run build
```

Have the Lead Developer start the package from that folder with a disposable
profile and a WebView2/CDP endpoint bound to `127.0.0.1:9239`. Do not attach to
their normal desktop-app session. Then, from `desktop-app`:

```powershell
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

## Required Closeout

Record the exact revision, package identity, endpoint, environment, commands,
exit codes, test counts, skipped tests, output paths, protected hashes, and
generated-file deltas in Sprint 0168 `builder-evidence.md`. Preserve earlier
evidence. If any command fails or any suite skips, report the matrix as
incomplete and stop; do not repair code under this sprint.

Append the current issue dispositions to the S164 ledger without changing its
historical rows. The Lead Developer has confirmed that the historical Graph
executable/build, source revision, sanitized project, timestamped app/WebView
logs, and triggering action are unavailable. Record this as a hard blocker.
A current-build pass proves only current-build behavior. Do not attribute or
close the historical incident, and do not close V0.28.1.
