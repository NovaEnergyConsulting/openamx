# Sprint 142 Integration Contract: V0.23

This contract guides editor, specification, and example integration. It
repeats no implementation semantics beyond the accepted S139-S141 contracts.

## Source-of-Truth Order

1. The V0.23 master plan defines scope and confirmed product decisions.
2. S139 `foundation-contract.md` defines enum flow, `DateTimeUnit`, Complex
   syntax, static operator behavior, and the TypeScript-block visibility
   boundary.
3. S140 `datetime-contract.md` defines DateTime representations, functions,
   offsets, local construction, arithmetic, domains, and output.
4. S141 `complex-contract.md` defines Complex values, operations, approved
   functions, branches/domains, canonical text, JSON, and CSV.
5. S139-S141 Builder evidence records the exact implementation and evidence
   scope. Any mismatch between implementation and an accepted contract is a
   finding for S143/Product Owner disposition, not a documentation override.

## Highlighting Contract

### Desktop parser-derived facts

- Highlight the numeric coefficient and `im` suffix as one Complex literal
  or adjacent literal facts whose ranges together cover the complete token.
- Highlight Complex operators using the existing operator/keyword treatment;
  do not add highlighting for unsupported ordering or Complex exponents as
  if they were valid semantics.
- Highlight `Complex` and `DateTimeUnit` in type positions. Highlight the
  six `DateTimeUnit` member names as enum fields/references using the
  established member treatment.
- Recognize the five DateTime built-ins as function-call names. Keep the
  existing parser-proven range model and token category conventions.
- Restrict facts to executable AMX AST nodes. Narrative text, ordinary
  fences, and Markdown examples outside executable blocks remain inert.

### VS Code TextMate grammar

- Independently tokenize `5im`, `2 + 3im`, unary signs, Complex operators,
  `Complex`, `DateTimeUnit`, its member names, and all five DateTime built-ins.
- Place rules so the numeric portion and `im` suffix are both visibly
  recognized without consuming following identifiers or changing normal
  Number tokens.
- Use the actual `vscode-textmate`/Oniguruma tokenizer in
  `providers.host.ts` to assert scopes; JSON inspection or regex snapshots
  alone do not satisfy acceptance.
- Preserve Markdown prose, HTML/narrative regions, and non-`amx` fences.
  Existing AMX block parsing/highlighting rules remain authoritative.

## V0.23 Specification Content

Create `docs/language-spec-v0.23.md` as an additive language contract. It
must:

- State that enum identity is preserved statically through the accepted
  value-flow cases while runtime enum values remain primitive and existing
  overlapping-primitive membership behavior is unchanged.
- Define the built-in `DateTimeUnit` members and all five function
  signatures. Explain explicit `Z`/`±HH:mm` offsets, host-local offsets for
  construction, lack of zone identifiers/IANA support, signed completed
  year/month anniversaries in the `from` offset, elapsed smaller units,
  truncation toward zero, calendar clamping, negative values, and offset
  preservation.
- Define `im` as the accepted lowercase numeric suffix; document Complex
  promotion, operators, real-only exponents, rejected ordering/Complex
  exponents, the approved function set, radians, principal branches,
  diagnostics/domains, and AMX Number precision.
- Preserve existing Number overloads: `log(Number)` is base 10 and
  `sqrt(Number)` retains its real-domain behavior. Document principal
  base-10 `log(Complex)` and `arg` in `(-pi, pi]`.
- Document canonical Complex text, signed-zero/zero-term normalization,
  JSON `{real, imaginary}`, and canonical CSV text as distinct boundaries.
- State compatibility limits and avoid claiming unsupported host, timezone,
  or release guarantees. Link to prior specs where useful; do not edit them.

## Example and Navigation Contract

- Example 04 demonstrates static enum compatibility through an enum-typed
  function/record flow without implying runtime enum tagging or nominal
  runtime checks.
- Example 10 demonstrates representative DateTime construction/arithmetic
  and Complex literals/operators/functions. Use explicit-offset input values
  for deterministic differences and arithmetic. Clearly label local-time
  functions as host dependent; do not assert one host's offset.
- Examples stay concise, executable, and consistent with their existing
  objectives and navigation. Expected outcomes must match actual evaluator
  values and output conventions.
- Keep `examples/00_Table_of_Contents.amx` and all lesson links aligned with
  `tests/numbered-guide.test.ts`. Do not add new numbered lessons or
  prerequisite edges unless separately amended.
- Preserve all historical specifications and unrelated guide material.