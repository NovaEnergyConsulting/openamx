# Sprint 0163 Acceptance Criteria

Sprint 0163 is complete when:

## Local Evidence and Build Identity

- The Builder records a bounded inventory of incident-related files found
  within the current project directory, including relevant untracked/ignored
  files, without copying, staging, committing, or exposing private contents.
- Each selected artifact has a redacted identifier, a reason it is relevant,
  and a hash or Git status where useful. Unrelated files are not inspected.
- The executable/build identity and revision used for any reproduction are
  recorded from evidence. If the screenshot's target cannot be identified,
  that uncertainty is stated rather than inferred from its V0.27.0 title or
  the current package version.

## Graph Diagnosis

- Either one separately authorized live reproduction records the exact
  executable, fixture, action, timing, visible result, and available
  operation-level logs; or the report records the precise reason it could
  not be run and the next evidence needed.
- The report identifies the timed-out request/layer only when supported by
  direct evidence. It distinguishes graph loading, saved-state loading,
  rendering, and later state saving when evidence permits.
- Mock-harness and service-level S162 results remain labeled as such; neither
  is presented as proof of a native desktop RPC round trip.
- No S162 Graph test or residual UI test is rerun.

## Residual Ownership and Scope

- All six residual outcomes remain unchanged from S162 and are not assigned
  a cause or correction by the Builder.
- The Lead Developer is recorded as the decision owner for each residual;
  absent individual decisions remain pending.
- Any recommended implementation follow-up is limited to a cause and
  focused test boundary supported by the evidence. If no cause is supported,
  the recommendation is limited to the next evidence needed.
- V0.28 remains closed; no source, test, dependency, generated, release, or
  prior-sprint files are changed, and no local artifact is modified.

## Closeout Evidence

- `builder-evidence.md` records all commands, their exact outcomes, selected
  artifact provenance, the reproduction or blocker, residual preservation,
  and the next decision/evidence gate.
- From the repository root, `git diff --check` passes, and the final
  `git status --short --untracked-files=all` and `git rev-parse HEAD` are
  recorded. Any unexpected local artifact changes are reported and not
  cleaned up.
- No release, platform-readiness, or “all functionality restored” claim is
  made.
