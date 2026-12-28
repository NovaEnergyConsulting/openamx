# Sprint 0164 Blueprint: V0.28.1 Reproduction, Contract, and Root-Cause Triage

## Approach

### Stage 1: Establish the Baseline and Protect Existing Outputs

1. Read this sprint pack, the V0.28.1 master plan, the S163 briefing/evidence, and the cited S160-S162 records.
2. From the repository root, record `git rev-parse HEAD`, `git status --short --untracked-files=all`, and the runtime/browser/tool versions. Preserve unrelated worktree changes.
3. Before any UI command, record existence, Git status, and SHA-256 for the two protected Sprint 112 outputs named in `requirements.md`.
4. Present the exact focused test command and expected output/write locations for each UI run through the Builder's command/output gate. Run one test file at a time with one worker. Stop after any unexpected protected or pre-existing file change; do not restore it.

### Stage 2: Reproduce the Six UI Symptoms and Check Their Contracts

For each of the six files named in the handoff:

1. Record the precise command, working directory, environment, test count, actual result, and whether the relevant assertion ran.
2. Inspect the affected flow and the most authoritative current product contract (approved planning decision, Help Center/user-facing description, or established behavior). Cite exact files/sections in the issue ledger.
3. Record expected and observed behavior separately. Classify the issue as a demonstrated implementation defect, test-contract mismatch, harness/environment issue, or unresolved; include the evidence for the classification and the candidate owner/test boundary.
4. If evidence is insufficient or contract authority conflicts, leave the classification unresolved and record the smallest decision or evidence needed. Do not change an assertion or source file.

### Stage 3: Gate and Diagnose the Graph Symptom

1. Request/identify only incident-attributed, sanitized evidence within the current project: fixture, timestamped app/main-process and webview logs, target executable/build identity and repository revision, and the preceding user action.
2. Do not run the product, installer, or any Graph reproduction unless the exact target, fixture, command/action, expected outputs, and possible writes have been presented and separately authorized.
3. If authorized and safe, make at most one native reproduction. Record the observed operation/request identifiers and timestamps. Attribute a timeout only to direct evidence distinguishing `getProjectGraph`, `getProjectGraphState`, graph rendering, or `setProjectGraphState`.
4. Otherwise record the precise blocker and the minimum evidence needed to proceed. Do not substitute mock/service results or static tracing for native evidence.

### Stage 4: Complete the Ledger and Close the Diagnostic Sprint

1. Populate `issue-ledger.md` with all seven symptoms. Keep S160-S163 results as historical evidence; add S164 observations without overwriting prior outcomes.
2. Recommend a Sprint 165 repair only for confirmed issues with a supported cause, owner/surface, and focused regression. Keep unknown issues blocked and record any required product decision.
3. Write `builder-evidence.md` with commands, outcomes, file/hash checks, classification rationale, limitations, and next gate.
4. Update only S164-specific entries in `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md`. Do not rewrite prior sprint records.
5. From the repository root, record final `git rev-parse HEAD`, `git status --short --untracked-files=all`, and `git diff --check`. Confirm no source/test or protected-output changes were made.

## Issue Ledger Shape

Create `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/issue-ledger.md`. Include one row for each of the seven symptoms and, for each, record:

- Symptom and prior evidence (preserve exact test counts/assertion observations).
- S164 reproduction command/action, working directory, environment, and result, or precise blocker.
- Intended behavior and the authoritative contract evidence.
- Observed behavior and direct evidence.
- Classification and confidence: implementation, test contract, harness/environment, or unresolved.
- Supported owner/source/test boundary, focused regression, dependencies, and next action.
- Whether a Product Owner/Lead Developer decision is required.

Keep customer/project details redacted. A passing test does not establish that the product contract is correct.

## Files the Builder May Update

- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/issue-ledger.md`
- `planning/sprints/0164-v0281-reproduction-contract-root-cause-triage/builder-evidence.md`
- Sprint 164-specific sections/entries in `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, `planning/STATUS.json`, and `planning/ARCHITECT_BRIEFING.md`

No application, source, test, dependency, generated, release, or prior-sprint file may be edited. Do not modify or restore the protected Sprint 112 outputs.

## Verification Commands

Run each focused UI command from `desktop-app`, after the required output inventory and its own command/output gate:

```powershell
bun run test:ui --workers=1 tests/ui/diagram-playback.pw.ts
bun run test:ui --workers=1 tests/ui/help-center.pw.ts
bun run test:ui --workers=1 tests/ui/html-chart-security.pw.ts
bun run test:ui --workers=1 tests/ui/shell-components.pw.ts
bun run test:ui --workers=1 tests/ui/v13-language-editor.pw.ts
bun run test:ui --workers=1 tests/ui/v27-native-api-editor.pw.ts
```

From the repository root, run:

```powershell
git rev-parse HEAD
git status --short --untracked-files=all
git diff --check
```

There is no fixed Graph launch command in this pack: the exact safe command depends on the incident-attributed target and fixture. Propose that command and its possible writes separately and wait for explicit authorization. Do not run the Graph mock/service tests as a substitute for native reproduction.

## Scope Guards

- Diagnosis and planning records only; no source/test changes or repairs.
- Do not weaken assertions or claim a root cause without evidence.
- Do not run the full UI suite or any unlisted UI test.
- Do not run native Graph actions until the separate command/output gate is approved.
- Preserve all historical S160-S163 outcomes and keep V0.28 closed.
