# Sprint 143 Blueprint: V0.23 Integrated Acceptance and Closeout

## Approach

1. Reconcile S139-S142 Product Owner dispositions, accepted contracts,
   Builder evidence, and residuals. Obtain separate exact S143 authorization
   for baseline, host/surface matrix, commands, root build/output policy,
   cache/network policy, artifact roots, source-fix policy, retry/stop rules,
   and disposition process.
2. Record branch/commit and complete initial worktree status. Preserve all
   unrelated user changes, S139-S142 evidence, previous output paths, and
   residual records. Create a unique S143 evidence root and configure
   transpiler/output-test overrides beneath it.
3. Inventory dependency, tool, host, and cache state before testing. In
   particular capture the current Hutch devkit and Vite dependency-cache
   state without deleting or cleaning either. S142's prior initial cache
   state and Hutch/AgentHost network provenance are unrecoverable; record
   this as historical uncertainty, not a clean baseline.
4. Run the focused root parser/checker/runtime/input/output/math/editor suite
   for enum flow, DateTime, Complex, and editor facts. Exercise same-primitive
   enum overlap while confirming primitive runtime representation.
5. Run deterministic DateTime and Complex acceptance fixtures through the
   interpreter. Cover invalid inputs/diagnostics and typed JSON/CSV output.
   Probe S140 DST behavior only if a deterministic supported host setup is
   separately authorized; otherwise keep it explicitly residual.
6. Strict-compile and separately execute generated fixtures using isolated
   outputs. Compare values, errors/source locations, and JSON/CSV with the
   interpreter oracle. Distinguish source-runtime parity from built `dist`
   runtime parity.
7. Verify VS Code actual TextMate/provider tests and desktop typecheck/UI
   token decorations, with exact AMX token scopes and narrative/inert-fence
   negative assertions. Record extension-host network behavior only to the
   extent captured and authorized.
8. Review V0.23 specification and examples against all accepted contracts;
   run lessons 04/10 from source or a verified current build; run guide
   navigation/support-closure tests; check historical specifications remain
   unchanged.
9. After authorization and output isolation/approval, run the root build and
   full `bun test` suite. A build into existing `dist` requires explicit
   approval and pre/post preservation evidence. If safe output isolation is
   unavailable, mark the gate BLOCKED and request disposition rather than
   overwrite existing user/package state.
10. Run final `git diff --check`, current worktree/status and artifact
    preservation audits. Preserve every first failure and retry. Complete
    `builder-evidence.md` and the matrix criterion-by-criterion.
11. Submit a Builder recommendation and proposed residual register. Obtain
    separate Product Owner closeout. Do not infer V0.23 release readiness or
    platform certification from passing local checks.

## Artifact Isolation

- Use a unique root such as
  `planning/sprints/0143-v23-integrated-acceptance-closeout/artifacts/run-01/`
  only after authorization.
- For transpiler tests, set `OPENAMX_S123_ARTIFACT_ROOT` to a child of the
  S143 root. Never let the test harness fall back to S123 or another earlier
  sprint path.
- For output-data tests, set `OPENAMX_S141_ARTIFACT_ROOT` to a child of the
  S143 root. Confirm test-created temp data stays below approved paths.
- Isolate desktop build/typecheck, Playwright, VS Code staging/profile, and
  generated-CLI outputs where supported. Do not overwrite root/desktop
  `dist`, existing VSIX files, Hutch devkit or Vite caches, or prior sprint
  evidence without explicit exact authorization.
- No cache cleanup, external publish, release, or public network action is
  authorized by packet preparation.

## Scope and Stop Conditions

- S143 verifies and closes; it does not absorb feature work. Do not modify
  language/runtime/editor/spec behavior to make tests pass unless a narrow
  corrective amendment is separately authorized.
- Stop if static enum preservation requires runtime tagging, DateTime
  contracts diverge, Complex branches/serialization differ, either editor
  highlights inert content, or generated preparation executes source.
- Stop on unexplained writes outside authorized roots, changes to accepted
  evidence, or commands that may contact public endpoints without explicit
  network authorization. Preserve and report; do not clean/restore without
  authorization.
- A Windows x64 pass is not certification of other OS/architectures or the
  outer/installed desktop application.