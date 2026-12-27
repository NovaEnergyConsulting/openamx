# Sprint 0162 Builder Handoff: Desktop Graph RPC and UI Residual Diagnosis

You are the Builder for OpenAMX Sprint 0162. Execute only the diagnostic
scope in this folder. V0.28 remains closed. This sprint does not authorize
implementation.

## Read First

- `.agents/main.md`
- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/sprints/0162-desktop-graph-rpc-and-ui-residual-diagnosis/requirements.md`
- `planning/sprints/0162-desktop-graph-rpc-and-ui-residual-diagnosis/blueprint.md`
- `planning/sprints/0162-desktop-graph-rpc-and-ui-residual-diagnosis/acceptance.md`
- `planning/sprints/0161-v28-ui-residual-triage-closeout/builder-evidence.md`

## Task Contract

- **objective:** Establish a current, evidence-based diagnosis for the Graph
  RPC timeout and the six Sprint 161 UI residuals, then recommend the
  smallest justified repair follow-up.
- **owns:** Read-only inspection of the graph/UI code and tests; creation of
  this sprint's `builder-evidence.md`; and S162-specific updates to
  `planning/state.md`, `planning/decisions.md`, `planning/questions.md`,
  `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md`.
- **must_not:** Reopen V0.28; edit production, test, dependency, generated,
  release, S160, or S161 files; add temporary instrumentation; run the full
  UI suite; or restore/clean test outputs without separate explicit
  approval.
- **acceptance:** Meet every criterion in `acceptance.md`, including a
  seven-row evidence matrix, a current-build graph diagnosis or explicit
  reproduction blocker, preserved S161 evidence, no unauthorized edits, and
  an evidence-based repair recommendation.
- **verification:** From `desktop-app`, run the exact commands below only
  after obtaining explicit command/output authorization for each UI command.
  From the repository root, run `git diff --check`, `git status --short`, and
  `git rev-parse HEAD`. Record every command and result. Do not run an
  unfiltered or full UI suite.

## UI Command Gate

Before each Playwright command, separately present the exact test file,
`--workers=1`, expected output roots, and the two protected S112 paths listed
in `requirements.md`. Inventory their status and hashes. Wait for explicit
authorization. Pack approval is not command/output authorization. If a
protected output changes, stop and preserve it; do not restore it.

## Exact Verification Commands

Run one at a time from `desktop-app`:

```powershell
bun run test:ui -- tests/ui/document-graph-view.pw.ts --workers=1
bun run test:ui -- tests/ui/diagram-playback.pw.ts --workers=1
bun run test:ui -- tests/ui/help-center.pw.ts --workers=1
bun run test:ui -- tests/ui/html-chart-security.pw.ts --workers=1
bun run test:ui -- tests/ui/shell-components.pw.ts --workers=1
bun run test:ui -- tests/ui/v13-language-editor.pw.ts --workers=1
bun run test:ui -- tests/ui/v27-native-api-editor.pw.ts --workers=1
bun test src/bun/projectGraph.test.ts
```

Run from the repository root:

```powershell
git diff --check
git status --short
git rev-parse HEAD
```

The Playwright graph test uses a mock harness. Do not call it a live desktop
RPC reproduction. If the supplied project fixture or necessary runtime logs
are unavailable, request a sanitized reproducer from the Lead Developer and
mark the live diagnosis blocked. Do not access an external project directory
shown in the screenshot.

At completion, record exact file changes, command results, test counts,
artifacts, diagnosis confidence, unresolved questions, and the proposed
follow-up scope in `builder-evidence.md`. Stop at the diagnosis gate; a later
Architect pack is required before any repair work.
