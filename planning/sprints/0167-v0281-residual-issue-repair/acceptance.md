# Sprint 0167 Acceptance Criteria

Sprint 0167 is complete when:

## Residual UI Behaviors

- `help-center.pw.ts` verifies all 18 catalog topics, including
  `language-v0.27`; no topic is hidden or removed to satisfy the test.
- Export initially selects HTML and names the output with `.html`; the
  focused test verifies the selection and successful `Saved report.html`
  completion. PDF, DOCX, JSON, and CSV remain selectable where supported.
- The outline-toggle/Tab sequence focuses the source editor, verified by the
  focused UI test.
- Signature help appears for the `an.add` call's second argument inside an
  executable block, with the expected active overload/parameter verified.
- The diagram test's status assertion either passes on the current build or
  a directly evidenced product correction makes it pass. Its existing
  assertions remain intact.
- The focused tests for all five open UI rows pass with 0 failures and
  0 skips. Each invocation uses one worker and a distinct output directory
  that was absent before the run.

## Native Graph Evidence

- The current Sprint 0167 package/build identity and repository revision are
  recorded. The Graph test connects to that package's actual WebView2 via
  `OPENAMX_NATIVE_CDP_URL`; missing endpoint or app startup is a failure, not
  a skip or pass.
- A test-created synthetic project exercises the native RPC bridge and
  Graph UI. `getProjectGraph`, `getProjectGraphState`, and
  `setProjectGraphState` each return successfully and their elapsed times
  and results/errors are recorded.
- Graph nodes render without load/render errors; a moved node's state is
  saved and restored after Graph is reopened or the app view is reloaded.
- If the timeout reproduces, a cause-specific correction and regression pass
  after a separate explicit code gate. If it does not reproduce, evidence
  states that only the exact current build was verified and makes no
  historical incident-cause claim; the current-source Graph path is
  dispositioned as verified on that build.
- The test creates its fixture only under the OS temporary directory and
  removes only that exact test-created directory in teardown.

## Scope and Verification

- All source/test edits were preceded by the required file-by-file Builder
  code gates; no test assertion was weakened or removed.
- The two protected Sprint 112 outputs remain byte-identical, and no
  prior-sprint or pre-existing Playwright/build output was overwritten,
  restored, or cleaned.
- `bun run typecheck`, `bun run test`, and `bun run build:web` pass from
  `desktop-app`; `bun run build` and `bun run test` pass from the repository
  root. `git diff --check` passes.
- `builder-evidence.md` records exact commands, output-path preconditions,
  counts, elapsed native Graph results, package/build identity, environment,
  protected-output hashes, and changed files.
- Sprint 0167-specific state, decisions, questions, status, briefing, and
  master-plan rows are updated without rewriting S160-S166 history.
- Sprint 0167 does not close V0.28.1 or claim release, distribution,
  deployment, certification, or platform readiness. Final integrated
  acceptance remains required.

## Plan Corrections Applied

- Preserve Sprint 0166's finding that the image was present in generated
  HTML; only the test-owned frame boundary changed. No renderer change or
  weakened assertion is authorized by that result.
- Resolve Sprint 0164's diagram-output conflict by writing generated
  artifacts only to unique Sprint 0167 test output paths. Existing S112 and
  prior-sprint outputs remain protected.
- Because the historical Graph executable and incident files are
  unavailable, use the current native build and a test-created temporary
  project. A pass dispositions only that current source/build and is not
  evidence about an unidentified old executable.
