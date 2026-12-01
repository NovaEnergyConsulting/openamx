# OpenAMX V0.23 Master Sprint Plan

## Problem and Proposed Approach

V0.23 adds three language capabilities: preserve enum compatibility through static type inference, construct and manipulate DateTime values, and introduce complex-number literals and operations. These changes cross the parser, typechecker, evaluator, transpiler, serializers, and both editor highlighters. The release plan should establish exact language contracts first, implement shared semantics across interpreted and generated execution, then integrate editor support, documentation, examples, and acceptance verification.

The feature brief is located at `planning/ideas/features-V23.md`; there is no `planning/features-V23.md` file. Its DateTime example omits an offset, while the current typechecker/runtime require either `Z` or an explicit `±HH:mm` offset. This plan preserves the existing requirement and makes newly constructed local DateTimes carry their local offset.

V0.22 Sprint 138 and V0.22 were accepted and closed with recorded residuals on 2026-11-30. V0.23 starts from that accepted baseline at Sprint 139. Existing V0.22 residuals remain recorded in `planning/state.md`; this plan does not silently reopen or resolve them.

## Confirmed Product Decisions

- **Version scope:** Implement enum static type preservation, DateTime construction/arithmetic, and Complex-number syntax and operations. Update parser-derived desktop highlighting and the VS Code TextMate grammar, the V0.23 language specification, relevant examples, and automated acceptance coverage.
- **Enum semantics:** Preserve enum identity in static inference through arguments, returns, assignments, records, lists, nullable values, conditionals, and imported declarations. Runtime enum values remain primitive; existing membership and overlapping-primitive behavior do not change.
- **DateTime syntax and offsets:** Retain the current requirement that DateTime values include `Z` or an explicit `±HH:mm` offset. `now()` and `createDateTime()` use the host system's local offset. DateTime output retains an explicit offset.
- **DateTime API:** Add `now()`, `createDateTime(day, month, year, hours?, minutes?, seconds?)`, `dateDiff(from, to, units)`, `addToDateTime(datetime, value, units)`, and `subtractFromDateTime(datetime, value, units)`. Optional construction fields default to zero. Date/time fields and add/subtract values are integers; add/subtract values may be negative.
- **DateTime units and arithmetic:** Add built-in enum `DateTimeUnit` with `years`, `months`, `days`, `hours`, `minutes`, and `seconds`. `dateDiff` returns signed whole Number values, truncating toward zero. Year/month differences count completed anniversaries in the `from` value's offset; smaller units use elapsed durations. Year/month additions use calendar arithmetic and clamp to the last valid target day, including leap-day cases. Smaller units use elapsed durations. Add/subtract preserve the input offset.
- **Complex values:** Use `im` for imaginary literals, including `2 + 3im` and `5im`. Support real-number promotion, addition, subtraction, multiplication, division, unary signs, equality/inequality, and the existing power operation with a real exponent. Use AMX Number precision. Support `abs`, `conjugate`, `arg`, `sqrt`, `exp`, `log`, `sin`, and `cos` using principal branch conventions; `arg` returns in `(-pi, pi]`.
- **Complex formatting and output:** Canonical display omits zero terms, renders unit imaginary coefficients as `im` or `-im`, and normalizes signed zero (for example `2-3im`, `5im`, and `0`). JSON output uses `{real, imaginary}`; CSV output uses canonical text.
- **Release authority:** This plan covers feature implementation, documentation, and verification only. It does not authorize version publication, deployment, distribution, or platform certification.

## Recommended Architecture

- Keep enum runtime representation unchanged. Correct typechecker inference and branch/list/return merging so enum member access retains its declared enum type through static value flow.
- Represent Complex as an explicit runtime value with real and imaginary components. Keep operator and builtin dispatch consistent between the interpreter and generated runtime. Prefer a proven complex-arithmetic library behind a narrow OpenAMX adapter; verify its runtime/bundling fit before adopting it.
- Implement DateTime operations behind a shared utility that parses and validates the existing offset-bearing representation. Avoid scattering date arithmetic or formatting rules across the typechecker, evaluator, input/output validation, and transpiler runtime.
- Register built-ins in both typechecking and runtime dispatch. `DateTimeUnit` must be available as a built-in enum before functions accepting units are checked.
- Keep canonical Complex display separate from its JSON representation. Ensure CSV, JSON, report display, and generated-runtime serialization each use their specified boundary format.
- Update desktop parser-derived highlighting and the VS Code TextMate grammar independently, with tests for both. Preserve existing narrative and inert-fence behavior.
- Use additive documentation: create `docs/language-spec-v0.23.md`, preserve historical specifications, and update the focused examples and table of contents without unrelated rewrites.

## Confirmed Scope

### Enum Compatibility

- Preserve enum types statically through function arguments and returns and through assignments, records, lists, nullable values, conditionals, and imported declarations.
- Cover both numeric-valued and string-valued enums, including cases where distinct enums share the same primitive member value.
- Keep runtime enum values primitive and retain current runtime membership checks. Do not change runtime nominal identity as part of this feature.
- Add `DateTimeUnit` as a built-in enum and ensure its members typecheck as the third argument to `dateDiff`, `addToDateTime`, and `subtractFromDateTime`.

### DateTime Functions

- `now()` returns the current host-local time with an explicit UTC offset.
- `createDateTime` validates calendar and clock fields, defaults omitted hour/minute/second fields to zero, and returns a valid local DateTime with an explicit offset.
- `dateDiff` supports the six `DateTimeUnit` members and produces signed completed units. Years and months use anniversaries in the `from` value's offset; days through seconds use elapsed durations.
- Add/subtract accept signed integer values. Year/month operations clamp invalid month-end and leap-day targets to the last valid day; smaller units use elapsed durations. Results preserve the input offset.
- Preserve valid existing DateTime literals and reject malformed dates, out-of-range fields, invalid offsets, and offset-free strings.
- Use host runtime local-time and daylight-saving resolution; named/IANA timezone support is not part of V0.23.

### Complex Numbers

- Parse and typecheck imaginary literals and arithmetic without changing precedence for existing expressions.
- Support addition, subtraction, multiplication, division, unary signs, equality/inequality, real-to-complex promotion, and powers of a Complex base by a real exponent.
- Provide `abs`, `conjugate`, `arg`, `sqrt`, `exp`, `log`, `sin`, and `cos`. Use principal branch results for `sqrt`, `log`, and powers, and the agreed principal range for `arg`.
- Reject ordering comparisons and complex-valued exponents. Define finite/domain failure behavior consistently with existing mathematical built-ins.
- Verify normalized canonical text, JSON object output, and CSV text output in interpreter and generated execution paths.

### Editor, Documentation, and Examples

- Highlight `im`, complex literals/operators, `DateTimeUnit`, and the new DateTime built-ins in both the desktop app and VS Code extension.
- Add `docs/language-spec-v0.23.md` documenting enum flow, DateTime format and arithmetic, Complex syntax/operations/domains, and JSON/CSV behavior.
- Update the enum and mathematics examples and guide navigation as needed. Keep the existing numbered-guide checks passing.
- Add parser, typechecker, runtime, serialization, transpiler-parity, VS Code TextMate, and desktop decoration coverage in the existing test homes where practical.

## Explicit Exclusions

- Runtime enum tagging or changes to enum membership/overlap semantics.
- Complex ordering comparisons, complex-valued exponents, named/IANA timezone support, or implicit offset-free DateTime parsing.
- Reworking unrelated language features, output formats, or editor architecture.
- Reopening or resolving unrelated V0.22 residuals; their disposition remains in `planning/state.md`.
- Release version bumps, packaging, certification, publication, deployment, or distribution.

## Sprint Sequence

V0.22 Sprint 138 and V0.22 were accepted/closed on 2026-11-30. V0.23 begins at Sprint 139. Sprint 140 depends on Sprint 139. Sprint 141 depends on Sprint 139 and may run in parallel with Sprint 140. Sprint 142 depends on Sprints 140 and 141. Sprint 143 depends on Sprint 142 and closes integrated acceptance.

### Sprint 139: Enum Flow and Complex Syntax Foundations

- Preserve enum types through all agreed static inference/value-flow contexts without changing runtime enum representation.
- Add built-in `DateTimeUnit` and its six members to the typechecker/runtime environment contract.
- Add Complex type representation and parse `im` literals, including pure-imaginary forms, while preserving expression precedence and source locations.
- Add focused enum inference and Complex parser/typechecker fixtures, including same-primitive overlapping enums and invalid Complex expressions.
- Record any required changes to existing tests that currently expect enum members to infer as primitive types.

### Sprint 140: DateTime API and Arithmetic (depends on Sprint 139)

- Implement and register all five DateTime functions with matching typechecker signatures and runtime dispatch.
- Centralize DateTime construction, validation, comparison, and arithmetic around the offset-bearing string contract.
- Test local-offset generation, optional/default fields, invalid dates and times, signed differences in both directions, truncation at partial units, anniversary boundaries, month-end/leap-day clamping, negative values, and preserved offsets.
- Cover execution and serialization through interpreter and generated-runtime paths.

### Sprint 141: Complex Evaluation and Serialization (depends on Sprint 139; parallel with Sprint 140)

- Implement Complex runtime values, real promotion, agreed arithmetic and comparisons, real-exponent powers, and the approved function set.
- Apply principal branch conventions and finite/domain diagnostics; reject ordering and complex-exponent cases.
- Define the Complex adapter and any dependency needed for complex arithmetic; verify root, desktop, and generated-runtime compatibility.
- Implement canonical display/CSV text and `{real, imaginary}` JSON output; cover normalization of zero terms and signed zero.
- Add interpreter/transpiler parity tests for literals, operators, functions, domains, and serialization.

### Sprint 142: Editor, Specification, and Examples (depends on Sprints 140-141)

- Update desktop parser-derived syntax facts/rendering and the VS Code TextMate grammar for Complex syntax, DateTimeUnit, and DateTime built-ins.
- Add actual TextMate tokenization and desktop decoration assertions while preserving narrative/inert-fence behavior.
- Write `docs/language-spec-v0.23.md` from the agreed contracts; update focused enum/math examples and table-of-contents links.
- Verify guide navigation and keep historical language specifications unchanged.

### Sprint 143: Integrated Acceptance and V0.23 Closeout (depends on Sprint 142)

- Verify enum type preservation across all static value-flow cases and confirm runtime primitive/overlap behavior is unchanged.
- Verify DateTime API contracts, offsets, signed/truncated differences, calendar clamping, invalid inputs, and interpreter/generated parity.
- Verify Complex parsing, precedence, promotion, all approved operators/functions, principal branches, invalid domains, canonical formatting, JSON/CSV output, and interpreter/generated parity.
- Verify both editor surfaces, documentation/examples, and guide navigation.
- Run focused core, transpiler, VS Code, and desktop checks, followed by root build and full tests. Record exact commands, outcomes, and remaining limitations.
- Keep V0.22 residuals and release/certification authority unchanged; do not infer publication readiness from implementation acceptance.

## Relevant Files and Surfaces

- `planning/ideas/features-V23.md` - confirmed feature brief; `planning/state.md` and `planning/decisions.md` - V0.22 closeout and residual disposition.
- `src/ast/types.ts` and `src/parser/parseExpression.ts` - expression node unions, tokenization, literal parsing, precedence, and source spans.
- `src/typechecker/checkDocument.ts` - `CheckedType`, `resolve`, `infer`, built-in signatures/names, enum flow, and DateTime validation.
- `src/runtime/evaluateExpression.ts`, `src/runtime/standardLibrary.ts`, and `src/runtime/environment.ts` - runtime validation, operators, built-ins, enum declarations, and function call frames.
- `src/runtime/inputData.ts`, `src/runtime/outputData.ts`, and `src/runtime/valueSerialization.ts` - DateTime input validation, JSON/CSV output, and display formatting.
- `src/transpiler/emit.ts` and `src/transpilerRuntime.ts` - generated expression/operator/builtin dispatch, runtime types, descriptors, and validation.
- `src/editor/highlighting.ts`, `vscode-extension/amx.tmGrammar.json`, `desktop-app/src/bun/desktopService.ts`, and `desktop-app/src/mainview/CodeEditor.vue` - desktop parser-derived and VS Code TextMate highlighting.
- Focused tests: `tests/parser.test.ts`, `tests/evaluator.test.ts`, `tests/functionBodyTypeChecking.test.ts`, `tests/listSemantics.test.ts`, `tests/isTypeChecking.test.ts`, `tests/v14MathLibrary.test.ts`, `tests/outputData.test.ts`, `tests/valueSerialization.test.ts`, `tests/transpiler.test.ts`, `tests/editor.test.ts`, `vscode-extension/src/test/providers.host.ts`, and `desktop-app/tests/ui/v12-language-editor.pw.ts`.
- Documentation/examples: `docs/language-spec-v0.22.md` as the template, new `docs/language-spec-v0.23.md`, `examples/04_Typed_Records_Enums_and_Modules.amx`, `examples/10_Mathematics_and_Measurement_Operations.amx`, `examples/00_Table_of_Contents.amx`, and `tests/numbered-guide.test.ts`.

## Verification

1. Run focused root coverage: `bun test tests/parser.test.ts tests/evaluator.test.ts tests/functionBodyTypeChecking.test.ts tests/listSemantics.test.ts tests/isTypeChecking.test.ts tests/v14MathLibrary.test.ts tests/outputData.test.ts tests/valueSerialization.test.ts tests/transpiler.test.ts tests/editor.test.ts`.
2. Run root gates: `bun run build` and `bun test`.
3. Run VS Code grammar/provider tests from `vscode-extension` with `bun run test`; retain a real TextMate token assertion for `im`, Complex expressions, DateTimeUnit, and each new built-in.
4. Run desktop checks from `desktop-app`: `bun run typecheck` and `bun run test:ui -- tests/ui/v12-language-editor.pw.ts`; cover rendered highlighting and language-editor behavior.
5. Acceptance cases must cover same-primitive enum overlap under static type preservation; DateTime explicit-offset validation, local construction, signed completed differences, exact/partial boundaries, month-end/leap-day behavior, negative values, and offset preservation; Complex precedence, promotion, operators/functions, branches/domains, comparisons, normalization, JSON/CSV; and interpreter/generated parity.

## Decisions and Assumptions

- Enum identity is a static typechecker property for V0.23. Runtime enum values remain primitive, and the current behavior where overlapping primitive values can satisfy multiple enum membership checks is intentionally unchanged.
- DateTime arithmetic uses completed anniversaries for years/months in the `from` offset and elapsed durations for smaller units. Calendar additions clamp month-end and leap-day targets. Host local timezone rules resolve DST during local construction; the serialized value carries an offset, not a zone identifier.
- Complex values use AMX Number precision. The existing power syntax accepts a real exponent and uses principal-branch results. Equality/inequality are the only Complex comparisons; complex exponents and ordering are excluded.
- Canonical Complex output omits zero terms, uses `im`/`-im` for unit imaginary coefficients, and normalizes signed zero. JSON is `{real, imaginary}`; CSV uses canonical text.
- V0.22 Sprint 138 was accepted/closed with recorded residuals. The V0.23 plan does not resolve unrelated residuals and does not authorize release, publication, deployment, distribution, or platform certification.

## Further Considerations

1. Sprint 141 should confirm the selected complex-arithmetic library's licensing, numerical behavior, and availability in all supported runtime bundles before adding it as a dependency.
2. The DateTime specification should include examples for offset-bearing inputs and explicitly explain why offset-free strings remain invalid, despite the offset-free example in the feature brief.
3. Record any cases where host DST normalization affects `createDateTime`; do not imply named-timezone or zone-database support from a fixed-offset DateTime string.
