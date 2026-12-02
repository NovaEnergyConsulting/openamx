# Sprint 143 Acceptance Criteria

Sprint 143 is complete when integrated V0.23 behavior has direct evidence
across the authorized core, generated, editor, desktop, specification, and
example surfaces; all checks are classified honestly; and the Builder
submits a closeout recommendation for separate Product Owner disposition.
Acceptance with residuals requires each residual to be named and explicitly
dispositioned. This sprint does not authorize or certify a release.

## Entry, Authority, and Preservation

- S139, S140, S141, and S142 dispositions are accepted as recorded. Their
  contracts, Builder evidence, and limitations are preserved unchanged.
- Separate exact S143 authorization specifies baseline, dirty-worktree
  handling, command/surface matrix, output roots, build policy, network/cache
  policy, source-fix policy, retry/stop rules, and closeout process.
- Initial branch, commit, full `git status --short --untracked-files=all`,
  toolchain, host, architecture, and relevant cache/output state are
  recorded. Existing user changes and prior sprint artifacts are preserved.
- Transpiler and output-data test artifacts are isolated beneath the unique
  S143 root. No earlier sprint artifact path is mutated.
- S142 Hutch/Vite cache and AgentHost network-provenance uncertainty is
  retained as historical uncertainty; S143 makes no unsupported clean-cache
  or network-absence claim.

## Enum and DateTime

- Enum identity passes all accepted static value-flow contexts for numeric
  and string enums, including distinct enums with same-primitive members.
- Enum runtime values remain primitive; existing overlapping membership
  behavior is unchanged.
- `DateTimeUnit` has exactly the six accepted members and correct static and
  primitive runtime values. Its TypeScript-block visibility remains as
  accepted in S139/S140.
- All five DateTime APIs match the accepted signatures and runtime checks.
  Explicit-offset validation, local offset construction, signed differences,
  completed anniversary and elapsed-duration semantics, truncation, month/
  leap-day clamping, negative amounts, fractions, and offset preservation
  pass in interpreter and generated execution.
- Invalid DateTime forms, values, units, arities, integer-only arguments,
  and range overflows fail consistently with source locations.
- S140 DST gap/ambiguity residual is either directly tested in an authorized
  deterministic host setup or remains explicitly NOT RUN/unresolved.

## Complex Runtime and Serialization

- Parsing, precedence, source locations, promotion, all approved operators
  and functions, principal branches, argument range, exact equality,
  rejected comparisons/exponents, and domain/non-finite diagnostics pass.
- Existing Number behavior, including `log(Number)` base 10 and
  `sqrt(Number)` domain behavior, is unchanged.
- Canonical formatting normalizes signed zero and omits zero terms. JSON is
  `{real, imaginary}` with no internal brand; CSV and report display use
  canonical text. Top-level and nested supported values pass output
  validation.
- Interpreter and generated execution agree for covered literals,
  operations, functions, errors/locations, and JSON/CSV output. Evidence
  distinguishes source-runtime parity from a current built-runtime check.

## Editor, Documentation, and Examples

- Desktop parser-derived facts and rendered UI decorations cover V0.23
  syntax, `Complex`, `DateTimeUnit`, its members, and all five DateTime
  functions at exact source ranges.
- Actual VS Code TextMate/Oniguruma tokenization and provider tests cover
  the same syntax. Narrative and inert-fence contexts remain unhighlighted.
- `docs/language-spec-v0.23.md` agrees with accepted S139-S141 contracts;
  historical specifications remain unchanged.
- Examples 04 and 10 execute with documented outcomes from source or a
  verified current build. Numbered guide navigation, containment,
  prerequisites, and support-file closure pass.

## Required Verification and Residual Disposition

- The master-plan focused root tests pass; the root build and full `bun test`
  run after build provenance is established; VS Code `bun run test`; desktop
  typecheck; and the focused desktop language-editor Playwright suite pass,
  or any unavailable/failed gate is explicitly classified and dispositioned.
- Tool, host, network authorization, build destination, dependency, and
  artifact provenance are recorded for each test lane. A focused pass is not
  substituted for an unrun full gate.
- All S140, S141, S142, and V0.22 residuals are audited against direct new
  evidence. Prior records are not rewritten; resolution or acceptance with
  residuals is a separate Product Owner decision.
- Builder evidence preserves exact commands, working directories, versions,
  raw first failures and all retries, test results, hashes/audits where
  useful, and `PASS`/`FAIL`/`BLOCKED`/`NOT RUN` per criterion.
- Builder recommendation and Product Owner disposition are recorded
  separately. No release, publication, deployment, distribution, or
  platform-certification authority follows from S143 acceptance.