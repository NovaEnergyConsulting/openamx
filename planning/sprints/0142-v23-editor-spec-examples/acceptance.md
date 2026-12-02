# Sprint 142 Acceptance Criteria

Sprint 142 is complete when both editor surfaces highlight the accepted V0.23
syntax, the additive V0.23 specification and focused examples accurately
reflect S139-S141, and guide navigation remains valid. S143 integrated
acceptance and all earlier residual dispositions remain separate.

## Entry and Preservation

- S139, S140, and S141 are ACCEPTED/CLOSED as recorded in `planning/state.md`
  and `planning/decisions.md`; their contracts are authoritative.
- Preserve S141 evidence limits: Windows x64 only; focused root tests,
  no-emit typecheck, and isolated desktop worker bundle passed, but the full
  root suite/build, desktop UI, editor suites, and released-package `dist`
  refresh were not run; generated parity used source runtime.
- Preserve S140 residuals: host DST gap/ambiguity was not exercised, parity
  did not use a refreshed `dist`, and post-recovery status/tests were not
  rerun. Preserve all V0.22 residuals unchanged.
- Separate exact S142 authorization identifies baseline, changed paths,
  commands, artifact/build destinations, preservation, retry policy, and
  disposition process. Initial worktree state is recorded.

## Desktop Highlighting

- Parser-derived facts visibly cover the `im` suffix/imaginary literal,
  supported Complex operators, `Complex`, `DateTimeUnit`, its members, and
  all five DateTime built-ins.
- Tests assert exact source ranges/kinds for representative Complex and
  DateTime tokens; rendered desktop tests assert the corresponding
  `.amx-token-*` decorations.
- Facts/decorations occur only in executable AMX blocks. Narrative and
  ordinary non-AMX fences remain unhighlighted.

## VS Code TextMate Highlighting

- The actual `vscode-textmate` and Oniguruma tokenizer identifies `im`,
  Complex literal/operator tokens, `Complex`, `DateTimeUnit`, its members,
  and each of `now`, `createDateTime`, `dateDiff`, `addToDateTime`, and
  `subtractFromDateTime` with the intended scopes.
- Tokenization does not consume unrelated following identifiers or change
  existing Number tokens.
- Narrative, Markdown, HTML, and non-AMX fence regions retain their existing
  scopes and do not receive AMX token scopes.

## Specification and Examples

- `docs/language-spec-v0.23.md` is additive and accurately documents enum
  static identity versus primitive runtime values; DateTime explicit offsets,
  local construction, APIs, arithmetic, clamping, and timezone limits;
  Complex syntax, operator/function signatures, principal branches/domains,
  diagnostics, canonical text, JSON, and CSV.
- Complex `log` is documented consistently with the accepted S141 contract
  and existing `log(Number)` base-10 behavior. Existing Number overloads and
  errors are not redefined.
- Historical language specifications remain unchanged.
- Example 04 demonstrates enum flow without claiming runtime enum tagging.
  Example 10 demonstrates deterministic offset-bearing DateTime operations
  and representative Complex functions/operators; local-offset behavior is
  described without hard-coding the test host's timezone.
- Example source executes under current implementation evidence and
  documented outcomes match. Any build/runtime evidence states whether it
  used source or refreshed generated output.
- Existing numbered guide links, navigation, containment, and support-file
  checks pass. No unrequested lesson or prerequisite is added.

## Verification and Handoff

- Focused root editor/guide tests, actual VS Code TextMate/provider tests,
  desktop typecheck, and rendered desktop language-editor tests pass at the
  authorized scope.
- Builder evidence records exact commands/CWDs, versions, build provenance,
  changed paths, raw first failures and every retry, limitations, and
  criterion dispositions.
- Builder recommendation and Product Owner disposition are recorded
  separately. S143 remains responsible for integrated V0.23 acceptance and
  closeout. No release, publication, deployment, distribution, or platform
  certification authority follows from S142.