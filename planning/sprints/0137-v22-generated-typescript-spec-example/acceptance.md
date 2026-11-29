# Sprint 137 Acceptance Criteria

Sprint 137 is complete when mixed AMX/TS blocks are emitted in source order
with the accepted S134/S135 visibility and output semantics, generated
modules compile and match core results for the covered fixtures, graph
transpilation never executes source, and the additive V0.22 specification and
example are present. S138 retains integrated acceptance and closeout.

## Entry and Authorization

- S134 and S135 are ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Their ratified
  static/runtime contracts and raw Builder evidence govern this sprint.
- S136 is ACCEPTED/CLOSED WITH RECORDED RESIDUALS. Its residuals remain
  unchanged; S137 does not depend on outer Electrobun or cross-platform
  evidence.
- Separate exact S137 authorization identifies baseline, worktree, files,
  commands, generated artifact roots, preservation, retry/stop policy, and
  disposition.
- No accepted S133-S136 evidence or unrelated user change is overwritten.

## Emitter and Parity

- Exact `typescriptCodeBlock` nodes are emitted at their source-order position
  in each generated module. Narrative and nonmatching fences remain inert.
- Generated TS can read only bindings visible at that block. Future bindings
  remain unavailable. Annotated supported TS outputs and permitted mutable
  assignments are visible to later generated AMX/TS code.
- TS block-local declarations remain scoped to their block; explicit AMX
  module exports remain the only cross-module export mechanism.
- Generated mixed fixtures strictly compile under the documented supported
  TypeScript configuration and run in a separate test harness.
- Core `loadEntryModule` and generated module executions produce equivalent
  covered exports/results for scalar, mutable, nullable/array, record/enum
  fixtures within the ratified type subset.
- A TS side-effect sentinel is unchanged after graph preparation and
  `transpileDocument`; only explicit execution of the separately generated
  module may change it.
- Parse/check/lowering failures return diagnostics with no partial generated
  module graph.

## Documentation and Example

- `docs/language-spec-v0.22.md` is additive, accurate to S133-S136 accepted
  contracts, and covers exact fences, visibility/mapping, checking/runtime,
  trust/resource/error limits, evaluation surfaces, transpilation, and
  compatibility.
- Historical V0.20 specifications remain unchanged and retain their
  established contract for documents without exact `ts` blocks.
- `examples/17_TypeScript_Blocks.amx` demonstrates exact TS fences, AMX-to-TS
  input, annotated TS-to-AMX output, source order, and deterministic results.
  It passes parser, checker, core evaluation, and generated parity tests.
- Transpiler docs describe mixed-block code generation without suggesting
  that transpilation evaluates either source or generated modules.

## Verification and Handoff

- Focused transpiler/golden/graph tests, generated strict compilation and
  parity harness, root typecheck, example checks, and `git diff --check` pass.
- Builder evidence preserves exact commands, compiler settings, outputs,
  first failures/retries, changed paths, and no-execution proof.
- Known limitations and unverified hosts remain explicit. No generated
  language coverage, platform support, release, or certification is inferred
  beyond direct evidence.
- S137 hands S138 the approved spec/example, tested fixture matrix, parity
  results, and remaining residuals. No release or publication authority
  follows from this sprint.

## Product Owner Closeout (2026-11-30)

**Disposition: ACCEPTED/CLOSED WITH RECORDED RESIDUALS.** The Product Owner
stated, “This sprint is accepted and can be closed.” Accept the implementation
and Builder evidence at the recorded scope. Preserve the VS Code diagnostic
mismatch for `adjusted` in example 17, the untested invalid/cast-output parity,
and the incomplete TypeScript coverage as S138 residuals. S135/S136 package,
runtime-version, test, and platform residuals remain unchanged. This closeout
does not imply S138 acceptance, release authority, or platform certification.
