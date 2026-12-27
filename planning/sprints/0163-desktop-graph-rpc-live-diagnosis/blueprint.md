# Sprint 0163 Blueprint: Desktop Graph RPC Live Diagnosis

## Approach

### Stage 1: Preserve the Baseline and Inventory Local Evidence

1. Read this sprint pack and the S162 builder evidence. Record the starting
   revision, worktree status, desktop package version, and environment.
2. Search the current project directory for likely incident materials,
   including untracked or ignored files, while excluding known dependency,
   build, and test caches. Do not dump or copy raw project contents.
3. Inspect only candidates clearly tied to this Graph timeout. Record a
   redacted relative identifier, hash if useful, Git status, and the basis
   for selecting it. Do not add, stage, copy, move, restore, or delete any
   candidate.

### Stage 2: Establish Provenance Before Reproduction

1. Identify the exact candidate executable/package and its version, channel,
   build metadata, and revision where available.
2. Identify a project-local fixture and relevant main-process/webview logs;
   verify that the fixture is safe and sanitized for this diagnosis without
   reproducing its private contents in evidence.
3. Compare the candidate identity with the build shown in the screenshot.
   If identity cannot be established, do not claim that the local build
   reproduces the reported incident.
4. Before launching anything, present the exact executable, command,
   fixture, expected output locations, and possible side effects for a
   separate explicit command/output authorization. Never run the setup
   archive or installer as a shortcut.

### Stage 3: Trace One Authorized Live Reproduction

1. If the identified target and fixture are safe and the exact command is
   authorized, attempt one Graph-view reproduction. Record the action,
   timestamps or elapsed time, visible result, and logs/request identifiers.
2. Trace the evidence against the existing sequence:
   `getProjectGraph`, `getProjectGraphState`, graph rendering, and any later
   `setProjectGraphState`.
3. Attribute the timeout only to a request or layer supported by direct
   logs, timing, or a controlled observation. If the operation remains
   unknown, state that explicitly and identify the missing evidence.
4. If any prerequisite or authorization is missing, stop before launch and
   record the exact blocker; do not substitute the mock UI test or service
   test for a live result.

### Stage 4: Preserve Residuals and Recommend the Next Gate

1. Carry all six S162 UI residual results forward unchanged. Do not rerun
   their tests. State that the Lead Developer owns their disposition and
   that no per-residual decision was made by the Builder.
2. Recommend a future Graph correction sprint only if a cause and focused
   test boundary are supported. Otherwise recommend only the next evidence
   needed.
3. Create this sprint's `builder-evidence.md` and update only the S163
   records in planning state, decisions, questions, status, and briefing.

## Files to Read

- Sprint 0162 `builder-evidence.md`, `requirements.md`, and `acceptance.md`.
- The Graph source files and existing tests listed in `requirements.md`.
- Only project-local candidate files clearly associated with this incident.

## Files the Builder May Update

- `planning/sprints/0163-desktop-graph-rpc-live-diagnosis/builder-evidence.md`
- The S163 sections in `planning/state.md`, `planning/decisions.md`,
  `planning/questions.md`, `planning/STATUS.json`, and
  `planning/ARCHITECT_BRIEFING.md`

No application, source, test, dependency, generated, release, or prior-sprint
file may be edited. Do not add or modify local incident assets.

## Verification Commands

Run from the repository root:

```powershell
git rev-parse HEAD
git status --short --untracked-files=all
git diff --check
```

Record the exact, separately authorized executable command and its output
only if a live run is approved and safe. These repository checks prove the
revision, planning-file hygiene, and absence of unauthorized tracked
changes; they do not prove native RPC behavior. Do not rerun the S162 graph
tests or the six residual UI tests.

## Scope Guards

- Diagnosis only. No source/test changes, temporary instrumentation,
  dependency changes, or test-output cleanup.
- Keep private/untracked inputs local; do not stage, commit, copy, or quote
  their raw contents in planning records.
- No installer run, broad UI suite, graph-test rerun, or residual-test rerun.
- A local package version or screenshot title is not proof of the target
  executable's build or revision.
- A missing, unsafe, or unverified input is a documented blocker, not a
  reason to guess or widen the sprint.
