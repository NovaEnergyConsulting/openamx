# Sprint 0167 Builder Handoff: V0.28.1 Residual UI and Graph Repair

You are the Builder for OpenAMX Sprint 0167. Work only from this sprint
folder and the current V0.28.1 master plan. Sprint 0167 addresses the five
open S164 UI symptoms and verifies the current native Graph path; it does not
reopen the completed chart-table correction or close V0.28.1.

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
- S164 `issue-ledger.md` and `builder-evidence.md`
- S165 and S166 `builder-evidence.md`
- The five focused UI tests and Graph source/test files named in
  `requirements.md`
- `planning/sprints/0080-v13-interactive-html-desktop-preview/builder-evidence.md`
  for the existing native WebView2/CDP test precedent

## Task Contract

- **objective:** Resolve the five remaining UI symptoms against the
  Lead-Developer-confirmed behavior contracts and establish native
  current-build evidence for the Graph load/state RPC flow, correcting any
  cause demonstrated by those tests.
- **owns:** After a fresh explicit code gate for each proposed edit, change
  only the residual-specific UI/editor/Graph areas listed in `blueprint.md`;
  route diagram-test writes to unique Sprint 0167 output paths; add the
  native Graph regression; run the focused tests/build/type checks; create
  `builder-evidence.md`; and update Sprint 0167 closeout entries in the
  planning ledgers, briefing, status, and V0.28.1 master plan.
- **must_not:** Reopen the resolved chart-table/preview-image test; change
  the confirmed Help/Export/focus/signature-help contracts; weaken/remove
  assertions; modify unrelated features or prior-sprint artifacts; restore,
  clean, or overwrite existing outputs; use a mock/service-only test as
  native Graph proof; claim an unknown historical executable was fixed;
  close V0.28.1 or imply release/readiness authority.
- **acceptance:** Meet every criterion in `acceptance.md`. All five focused
  UI rows pass 1/0/0. The native Graph regression proves the current
  Sprint 0167 build's real RPC/UI round trip with recorded operation timings;
  any reproduced defect has a gated correction and passing regression.
- **verification:** From `desktop-app`, run each affected Playwright test
  separately with one worker and a distinct, absent output path:

  ```powershell
  bun run test:ui --workers=1 --grep "AMXD009, AMXD010 and AMXD011 clear only the failed diagram and recover without stale geometry" --output test-results\sprint0167-diagram-diagnosis tests\ui\diagram-playback.pw.ts
  bun run test:ui --workers=1 --output test-results\sprint0167-help tests\ui\help-center.pw.ts
  bun run test:ui --workers=1 --output test-results\sprint0167-export tests\ui\shell-components.pw.ts
  bun run test:ui --workers=1 --output test-results\sprint0167-focus tests\ui\v13-language-editor.pw.ts
  bun run test:ui --workers=1 --output test-results\sprint0167-signature-help tests\ui\v27-native-api-editor.pw.ts
  ```

  Build the native test target with a unique output folder:

  ```powershell
  $env:OPENAMX_ELECTROBUN_BUILD_FOLDER = 'build\sprint0167-native'
  bun run build
  ```

  With that test-only package running and its WebView2 endpoint assigned to
  `OPENAMX_NATIVE_CDP_URL`, run from `desktop-app`:

  ```powershell
  bun run test:ui --workers=1 --output test-results\sprint0167-graph-native tests\ui\project-graph-native.pw.ts
  ```

  Run `bun run typecheck`, `bun run test`, and `bun run build:web` from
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

Build the package from the current checked-out source using the unique
`OPENAMX_ELECTROBUN_BUILD_FOLDER`. Connect only to that test package through
its test-only WebView2 CDP endpoint. The new Graph test must fail clearly if
the endpoint is absent; do not skip it. Use only a synthetic project created
by the test under the OS temporary directory. Capture revision, package
identity, each Graph RPC operation/result/duration, and UI save/reload
evidence. A pass proves the exact current build, not an unknown historical
executable.

## Test Output and Artifact Gates

Before each focused run, verify its requested `test-results/sprint0167-*`
directory is absent. If present, stop and request a different approved path.
Do not replace or clean the shared Playwright result directory. For the
diagram run, snapshot both protected Sprint 112 output hashes before and
after, and stop on any unexpected change. Do not run `git restore` or delete
any artifact.

## Closeout

Record the exact revision, environment, commands/counts, native Graph timing
and result evidence, output-path checks, protected hashes, and changed-file
list in `builder-evidence.md`. Keep historical S160-S166 results unchanged.
Update only Sprint 0167 planning entries and the master plan's current issue
dispositions. Leave full V0.28.1 integrated acceptance for a later sprint.
