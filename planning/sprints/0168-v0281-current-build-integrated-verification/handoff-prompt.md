# Sprint 0168 Builder Handoff (Retired)

This handoff is retired. On 2026-12-29 the Lead Developer accepted Sprint
0168 and closed V0.28.1, waiving the remaining integrated matrix and
historical Graph reproduction/attribution requirements. Do not execute the
former handoff below; it is retained only as a record of the original scope.

The waived checks were not run and are not claimed as passing. See
`builder-evidence.md` and the final closeout in `acceptance.md`.

## Original Handoff (Superseded)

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
  Graph UI/RPC behavior. This original objective was superseded by the final
  Lead Developer closeout.
- **owns:** Build and run the exact current checkout using the verification
  commands in `blueprint.md`; collect current-build and suite evidence; append
  Sprint 0168 dispositions to the S164 issue ledger; update only the planning
  and Sprint 0168 evidence files listed in `blueprint.md`.
- **must_not:** The original scope prohibited changing source, tests,
  fixtures, assertions, product behavior, normal user profiles, or protected
  outputs. No Builder action remains under this retired handoff.
- **acceptance:** Superseded. The Lead Developer accepted the fixes and waived
  the remaining matrix and historical attribution conditions on 2026-12-29.
- **verification:** Original procedure retained below for historical
  reference only; it is not an active task contract.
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

## Original Required Closeout (Superseded)

Record the exact revision, package identity, endpoint, environment, commands,
exit codes, test counts, skipped tests, output paths, protected hashes, and
generated-file deltas in Sprint 0168 `builder-evidence.md`. Preserve earlier
evidence. If any command fails or any suite skips, report the matrix as
incomplete and stop; do not repair code under this sprint.

This procedure was retired by the final Lead Developer disposition. The
original evidence below remains historical; unrun suites are not claimed as
passing, and no release or distribution approval follows.
