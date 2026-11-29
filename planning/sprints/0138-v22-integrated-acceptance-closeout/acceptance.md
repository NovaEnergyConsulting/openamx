# Sprint 138 Acceptance Criteria

Sprint 138 is complete when integrated V0.22 behavior has been verified
across the authorized core/CLI, desktop, editor and generated-module surfaces;
remaining gaps are recorded with direct evidence; and the Builder submits a
closeout recommendation for separate Product Owner disposition. Acceptance
does not authorize a release or certify untested platforms.

## Entry and Preservation

- S133, S134, S135, S136 and S137 are ACCEPTED/CLOSED WITH RECORDED
  RESIDUALS. Their accepted contracts and raw Builder records are preserved.
- Separate exact S138 authorization specifies source baseline, worktree,
  command/surface matrix, package targets, artifact roots, preservation,
  source-fix policy, retry/stop rules and Product Owner disposition process.
- Initial git state is recorded. Any unrelated user changes are preserved.
- All transpiler tests use a unique artifact override beneath the authorized
  S138 root. Protected S123/S127 artifact paths remain unchanged.
- No existing accepted package/output or earlier sprint evidence is
  overwritten.

## Integrated Language and Runtime

- Exact backtick-fenced lowercase `ts` recognition and S133 source/body
  locations pass; all nonmatching fence variants remain narrative.
- S134 source-order visibility, explicit output annotations, supported type
  mappings, collisions, and mutability rules pass across AMX/TS blocks.
- Full-document static analysis prevents all block execution on any later
  static error. Runtime failures stop at the first failing block, report the
  correct document/source location, and do not claim rollback of prior effects.
- S135 runtime validation passes for supported scalar, nullable, list, record,
  enum and DateTime-reassignment cases, including cast/unsafe runtime values.
- Core and generated execution agree for valid supported fixtures and the
  explicitly tested invalid/cast-value behavior, or every discrepancy is
  recorded as a blocker/residual and is not reported as parity.

## Surface Integration

- Core/CLI run, HTML, PDF/DOCX and named-data paths produce expected mixed
  results and preserve matching diagnostic code/file/location.
- Desktop worker job operations produce expected mixed results and errors.
  Any actual outer Electrobun app evidence is separately recorded; worker
  evidence is not substituted for app evidence.
- VS Code Extension Host correctly analyzes example 17, publishes all
  diagnostics including imported-file diagnostics, clears stale owned results,
  keeps nonmatching fences inert, and never executes TS source.
- The S137 `adjusted` diagnostic discrepancy is resolved by evidence: actual
  Extension Host result is recorded and agrees with the accepted analyzer
  contract, or the product defect remains an explicit blocker/residual for
  separate disposition.

## Generated TypeScript and Documentation

- Mixed graph generation remains code-generation-only; source and generated
  sentinels prove `transpileDocument`/graph export does not execute code.
- Generated mixed fixtures and example 17 compile with the documented
  TypeScript/ES2022/ESNext/bundler settings and match core results for the
  tested subset.
- The V0.22 spec/example accurately describe accepted fence, static, runtime,
  editor and generated-code behavior. Historical V0.20 files/contracts and
  representative no-TS output remain unchanged.
- Complete TypeScript compatibility is not claimed; unsupported language
  features are listed accurately.

## Toolchain, Packaging, and Closeout

- Record exact TypeScript, Bun, Hutch/Electrobun, Node/VS Code, OS and
  architecture versions for every check.
- Verify root CLI TypeScript production resolution and desktop worker/package
  compiler availability at the actually authorized build scope.
- Verify extension VSIX compiler inclusion/resolution at the actually
  inspected package scope.
- Preserve S135/S136 residuals unless directly resolved: Bun below 1.4.4,
  declared engine `>=1.0.0`, outer Electrobun package, non-Windows targets,
  and six unrelated S136 full Extension Host Windows cleanup/path-case
  failures remain unverified/failing as recorded unless new direct evidence
  changes a specific item.
- Run focused parser/checker/runtime/CLI/desktop/extension/transpiler tests,
  root build/typecheck and applicable package checks. Preserve first failures
  and retries; mark unavailable evidence `BLOCKED/UNAVAILABLE` or `NOT RUN`.
- Builder recommendation and Product Owner disposition are recorded
  separately. A closeout with residuals names each residual and evidence
  boundary. No release, publication, distribution, or platform-certification
  authority follows.
