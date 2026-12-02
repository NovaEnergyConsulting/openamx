# Sprint 142 Verification Plan

## Status and Authorization

Architect-prepared candidate. S139-S141 are ACCEPTED/CLOSED; this packet is
planning only and does not authorize implementation, verification, builds,
or sprint disposition. Obtain separate exact Product Owner authorization
for baseline, changed paths, commands, build destinations, preservation,
retry policy, and disposition process.

## Baseline and Preservation

- Record branch/commit, `git status --short --untracked-files=all`, Bun,
  TypeScript, Node/VS Code, desktop tool versions as available, OS, and
  architecture.
- Preserve accepted S139-S141 evidence and all V0.22 residuals. Explicitly
  carry S141 Windows x64/focused-evidence/source-runtime limitations and the
  S140 DST/build/post-recovery audit residuals; do not label them resolved.
- Use a unique S142 evidence root after authorization. Do not overwrite
  existing desktop bundles, VSIX packages, `dist`, or prior sprint artifacts.
- If guide tests need `dist/cli.js`, verify that it reflects current source.
  Build only to an authorized isolated output or use a source execution path
  supported by the test harness. A stale `dist` is not example evidence.
- Preserve first failures and every retry chronologically. No retry cap
  applies while attempts stay in the separately authorized scope.

## Focused Root Checks

Run only after authorization from the repository root:

```powershell
bun test tests/editor.test.ts tests/numbered-guide.test.ts
```

Add the focused parser/typechecker regression file only if a necessary token
range or example test directly depends on it. Do not rerun unrelated root
integration suites as a substitute for the editor-specific checks.

## VS Code Extension Checks

From `vscode-extension/`, run the configured test command:

```powershell
bun run test
```

Retain an actual TextMate tokenization assertion for `5im`, `2 + 3im`, the
supported operator tokens, `Complex`, `DateTimeUnit`, all six unit members,
and each new DateTime function. Verify scopes in an executable `amx` fence
and no AMX scopes in narrative and inert fence contexts. Preserve unrelated
known Extension Host residuals and do not claim a full suite result beyond
the captured command.

## Desktop Checks

From `desktop-app/`, run:

```powershell
bun run typecheck
bun run test:ui -- tests/ui/v12-language-editor.pw.ts
```

The UI test must observe rendered token decorations for the new syntax and
verify absence in narrative/non-AMX fences. Record whether any command
regenerates or writes bundles and use only authorized isolated destinations.

## Content and Guide Scenarios

1. Review the V0.23 specification statement-by-statement against the S139
   foundation contract, S140 DateTime contract, S141 Complex contract, and
   accepted Builder evidence. Check explicit offsets, no IANA zones,
   enum-static/runtime distinction, all API signatures, completed-calendar
   versus elapsed-unit rules, branches/domains, `log` semantics, and JSON/CSV.
2. Run examples 04 and 10 with current source or a verified current build.
   Assert enum-typed function/record flow and the documented DateTime and
   Complex values. Keep fixed-offset examples deterministic; do not assert a
   fixed `now()` or local offset.
3. Run numbered-guide navigation, containment, support-file, and expected
   result checks. Confirm the guide lesson count and prerequisite edges are
   unchanged unless the Product Owner approves a separate amendment.
4. Compare historical `docs/language-spec-v0.22.md` and earlier specs to the
   initial baseline; S142 must not edit them.

## Evidence and Stop Rules

- Mark each acceptance criterion PASS, FAIL, BLOCKED, or NOT RUN with direct
  evidence. Record exact commands/CWDs, versions, build provenance, artifact
  destinations, changed paths, raw failures/retries, and remaining gaps.
- Stop if a source/runtime discrepancy requires changing an accepted
  S139-S141 contract, if either editor surface leaks into inert content, if
  examples contradict the runtime, or if a build would overwrite protected
  outputs.
- Stop on writes outside authorized paths or to historical evidence;
  preserve and report the incident rather than restoring files without
  explicit authorization.
- Submit a Builder recommendation and wait for separate Product Owner
  disposition. S143 integrated acceptance remains separate; do not infer
  V0.23 completion or release authority.