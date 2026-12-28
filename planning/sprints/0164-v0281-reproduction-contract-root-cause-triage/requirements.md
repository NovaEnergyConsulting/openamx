# Sprint 0164 Requirements: V0.28.1 Reproduction, Contract, and Root-Cause Triage

## Goal

Create an evidence-backed issue ledger for the seven V0.28.1 symptoms. Reproduce and adjudicate the six recorded UI failures against their current product contracts, and establish the evidence needed to diagnose the Graph RPC timeout. This is a diagnosis sprint only; do not implement repairs or reopen V0.28.

## Inputs

- Planning authority: `planning/plan-openamxV28.1MasterSprintPlan.md`
- Latest project status and S163 outcome: `planning/ARCHITECT_BRIEFING.md` and `planning/sprints/0163-desktop-graph-rpc-live-diagnosis/builder-evidence.md`
- Historical symptom evidence: `planning/sprints/0161-v28-ui-residual-triage-closeout/` and `planning/sprints/0162-desktop-graph-rpc-and-ui-residual-diagnosis/`
- Current planning ledgers: `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`
- Six focused UI tests and their owning product surfaces, as listed under Relevant Files in the V0.28.1 master plan.
- Graph path and evidence requirements listed under Relevant Files and Sprint 164 in the V0.28.1 master plan.

## In Scope

- Record the starting repository revision, worktree state, and relevant runtime/browser/tool versions.
- Reproduce the six UI symptoms using their focused Playwright test files, one file per command and one worker. Compare each observed result with the current user-visible behavior and an authoritative product contract.
- For each symptom, distinguish a demonstrated implementation defect, stale or incorrect test expectation, harness/environment issue, or unresolved cause. Cite evidence; do not choose a repair based only on an assertion mismatch.
- Maintain `issue-ledger.md` in this sprint folder with one row per symptom and the evidence, ownership boundary, reproduction, contract, result, dependencies, and next action.
- For Graph, request or identify the sanitized project fixture, timestamped main-process and webview logs, exact executable/build identity and source revision, and the action immediately preceding the timeout. Keep the row blocked if these are not attributable and available.
- Make at most one native Graph reproduction, and only after the exact target, fixture, action/command, expected outputs, and possible file writes have been presented and separately authorized. Identify a timed-out operation only from direct evidence.
- Preserve all S160-S163 history and the six S162 residual results. Recommend repair scope for Sprint 165 only where cause, owner, and focused test boundary are supported.
- Create `builder-evidence.md` and update only Sprint 164 entries in planning state, decisions, questions, status, and the current Architect briefing.

## Out of Scope

- Any application, source, test, dependency, generated, release, or prior-sprint file change.
- Weakening, removing, or bypassing assertions; changing product behavior; or making a repair from an unproven cause.
- Re-running broad repository suites or unrelated test files. The required S164 test scope is the six focused residual UI files; a Graph mock/service test is not native RPC evidence.
- Inspecting unrelated local projects or private data, copying raw customer/project contents into tracked records, or staging/committing local incident assets.
- Launching an installer or executable, or running a native Graph scenario, before a separate exact command/output authorization.
- Reclassifying a residual as accepted, unrelated, pre-existing, or out of scope without evidence and the appropriate product-owner decision.
- Reopening V0.28 or making release, distribution, certification, deployment, or platform-readiness claims.

## Constraints

- Start from the actual Git revision and worktree; do not assume S163's recorded clean state still applies.
- Before any UI test command, record the presence, status, and SHA-256 of both protected Sprint 112 outputs:
  - `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/raw/production-browser-measurements-v2.json`
  - `planning/sprints/0112-v18-scene-serialization-render-compatibility/artifacts/ui/standalone-diagram-frame-error.png`
- Run only the six focused UI test files named in the handoff, serially with one worker. Record each command, working directory, runtime versions, assertion outcome, and whether it reached the relevant assertion.
- Compare protected outputs and the worktree after every UI run. If any protected or pre-existing output changes unexpectedly, stop; report the delta and do not restore, clean, or overwrite it.
- Do not infer the Graph request from the screenshot title, package version, static source, mock UI test, or service-level test. Distinguish graph loading, saved-state loading, rendering, and state saving only when evidence supports it.
- Do not expose private paths or raw incident data in tracked planning records. A missing, unsafe, or unattributable input is a blocker to record, not permission to guess.
- S163's `## Plan corrections` says “None — the plan held.” No master-plan amendment is required for S164.
