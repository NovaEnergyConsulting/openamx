# Sprint 0164 Builder Handoff: V0.28.1 Reproduction, Contract, and Root-Cause Triage

You are the Builder for OpenAMX Sprint 0164. Execute only the evidence and planning scope in this folder. This is a diagnosis sprint; V0.28 remains closed.

## Read First

- `.agents/120x-agent-identity.md`
- `.agents/main.md`
- `planning/STATUS.json`
- `planning/state.md`
- `planning/decisions.md`
- `planning/questions.md`
- `planning/plan-openamxV28.1MasterSprintPlan.md`
- `planning/ARCHITECT_BRIEFING.md`
- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/requirements.md`
- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/blueprint.md`
- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/acceptance.md`
- `planning/sprints/0163-desktop-graph-rpc-live-diagnosis/builder-evidence.md`
- The S160-S162 evidence cited by the V0.28.1 master plan

## Task Contract

- **objective:** Produce an evidence-backed ledger for all seven V0.28.1 symptoms, verifying the six focused UI residuals against their current contracts and recording the attributable evidence or exact blocker for the Graph timeout.
- **owns:** Read-only inspection of the specified product/test/contract surfaces; the six gated focused UI test runs; one native Graph reproduction only after a separate exact command/output authorization; creation of this sprint's `issue-ledger.md` and `builder-evidence.md`; and S164-specific updates to `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md`.
- **must_not:** Modify application/source/test/dependency/generated/release/prior-sprint files; weaken or remove assertions; modify or restore the protected S112 outputs; run unlisted or full-suite UI tests; launch an installer or native Graph flow without separate explicit command/output authorization; copy private incident contents into tracked records; infer causes or decide residual dispositions; reopen V0.28.
- **acceptance:** Meet every criterion in `acceptance.md`. In particular, preserve S160-S163 history, distinguish direct contract/reproduction evidence from static or mock evidence, and leave unsupported causes explicitly unresolved.
- **verification:** From `desktop-app`, after recording the protected-output baseline and receiving the per-command output gate, run each listed command separately:

  ```powershell
  bun run test:ui --workers=1 tests/ui/diagram-playback.pw.ts
  bun run test:ui --workers=1 tests/ui/help-center.pw.ts
  bun run test:ui --workers=1 tests/ui/html-chart-security.pw.ts
  bun run test:ui --workers=1 tests/ui/shell-components.pw.ts
  bun run test:ui --workers=1 tests/ui/v13-language-editor.pw.ts
  bun run test:ui --workers=1 tests/ui/v27-native-api-editor.pw.ts
  ```

  From the repository root, run exactly:

  ```powershell
  git rev-parse HEAD
  git status --short --untracked-files=all
  git diff --check
  ```

  Do not invent or run a Graph command; present its exact target, fixture, action/command, expected outputs, and possible writes for separate authorization when attributable inputs exist.

## Command/Output Gates

Before each UI test command, record the pre-run state and SHA-256 of:

- `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json`
- `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png`

Present that test's exact command and expected output/write locations for its own command/output gate. Run only after authorization. Compare the protected paths and worktree afterward. If any protected or pre-existing output changes unexpectedly, stop and preserve it for review; do not restore, clean, or overwrite it.

For a native Graph reproduction, wait until the fixture and exact build/revision are attributable. Then present the exact executable, command/action, fixture, expected outputs, and possible writes for a separate explicit authorization. Make at most one reproduction.

At closeout, record the exact files changed, per-test counts and assertion outcomes, protected-output hashes, Graph evidence or blocker, remaining decisions, and the next evidence-based sprint recommendation. Stop at diagnosis; S164 authorizes no implementation.
