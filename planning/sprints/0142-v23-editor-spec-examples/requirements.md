# Sprint 142 Requirements: V0.23 Editor, Specification, and Examples

## Document Status

Architect-prepared sprint packet. S139, S140, and S141 are ACCEPTED/CLOSED
on 2026-12-02. This packet authorizes planning only; obtain separate exact
Product Owner authorization before source/document edits, verification, or
sprint disposition.

## Goal

Integrate the accepted V0.23 language contracts into the desktop parser-based
highlighting and VS Code TextMate grammar, publish an additive V0.23 language
specification, and update the focused enum and mathematics guide examples
without changing historical specifications or guide structure unnecessarily.

## Inputs and Authority

- V0.23 scope and Sprint 142 sequence:
  [`plan-openamxV23MasterSprintPlan.md`](../../plan-openamxV23MasterSprintPlan.md).
- Accepted enum/Complex syntax contract:
  [`S139 foundation contract`](../0139-v23-enum-flow-complex-syntax-foundations/foundation-contract.md).
- Accepted DateTime contract:
  [`S140 DateTime contract`](../0140-v23-datetime-api-arithmetic/datetime-contract.md).
- Accepted Complex runtime/output contract:
  [`S141 Complex contract`](../0141-v23-complex-evaluation-serialization/complex-contract.md).
- S139-S141 dispositions and evidence limitations: `planning/state.md`,
  `planning/decisions.md`, and the corresponding sprint `builder-evidence.md`
  files. Preserve all recorded residuals.
- Existing specification and guide conventions:
  `docs/language-spec-v0.22.md`, `examples/00_Table_of_Contents.amx`,
  `examples/04_Typed_Records_Enums_and_Modules.amx`, and
  `examples/10_Mathematics_and_Measurement_Operations.amx`.
- Candidate editor/test surfaces: `src/editor/highlighting.ts`,
  `desktop-app/src/bun/desktopService.ts`,
  `desktop-app/src/mainview/CodeEditor.vue`,
  `vscode-extension/amx.tmGrammar.json`, `tests/editor.test.ts`,
  `vscode-extension/src/test/providers.host.ts`,
  `desktop-app/tests/ui/v12-language-editor.pw.ts`,
  `tests/numbered-guide.test.ts`.

## In Scope

- Update desktop parser-derived highlighting for imaginary literals and the
  `im` suffix, Complex operators, the `Complex` type, `DateTimeUnit`, and the
  five DateTime built-ins. Preserve current AST-backed source ranges and
  existing editor token style categories unless a narrowly justified change
  is needed.
- Update the VS Code TextMate grammar independently for `im`, Complex
  literals/operators, `Complex`, `DateTimeUnit`, and `now`,
  `createDateTime`, `dateDiff`, `addToDateTime`, and
  `subtractFromDateTime`.
- Add real TextMate tokenization assertions for these tokens and built-ins.
  Add desktop decoration/render assertions proving the same syntax is
  highlighted in the UI.
- Preserve narrative and inert-fence behavior in both editor surfaces;
  executable AMX highlighting must not leak into Markdown or ordinary
  non-AMX fences.
- Create `docs/language-spec-v0.23.md` as an additive specification covering
  enum static flow, DateTime syntax/API/arithmetic and limits, Complex syntax,
  operations/functions/branches/domains, and display/JSON/CSV behavior.
- Update the focused enum and mathematics guide examples with accurate,
  executable V0.23 cases and expected outcomes. Keep numbered-guide
  navigation and support-file checks passing; update the index only if a
  genuine guide-navigation change requires it.
- Add/update tests in existing homes for editor highlighting, TextMate
  tokenization, desktop decorations, example execution, and guide navigation.

## Out of Scope

- Language parser, typechecker, evaluator, DateTime, Complex, or serializer
  semantics. These are accepted in S139-S141; report discrepancies rather
  than changing their contracts in S142.
- Changes to historical language specifications or unrelated examples.
- Reworking desktop/editor architecture, extending TypeScript-block
  visibility, or changing the accepted S139 rule that DateTime built-ins and
  `DateTimeUnit` are not exposed through TypeScript blocks.
- New syntax, extra math functions, Complex interpolation, named/IANA
  timezones, offset-free DateTime support, or general guide redesign.
- Full integrated V0.23 acceptance and closeout; Sprint 143 owns it.
- Version changes, packaging/release work, publication, deployment,
  distribution, public network operations, or platform certification.
- Reopening or resolving S139-S141 or V0.22 residuals.

## Constraints

- Treat the accepted S139, S140, and S141 contracts as normative. If the
  implementation differs, document the discrepancy and route it for Product
  Owner disposition; do not silently rewrite the spec to match a defect.
- Keep `docs/language-spec-v0.22.md` and earlier specifications unchanged.
- Keep the learning guide's existing numbered lesson sequence and link
  containment. Do not add a link from packaged examples to a documentation
  file that is not present in the packaged guide resources.
- Use fixed-offset inputs for deterministic DateTime arithmetic examples.
  Explain that `now()` and `createDateTime()` use the host local offset and
  do not imply named-timezone support.
- Preserve user changes and accepted historical evidence. Do not rely on a
  stale `dist/cli.js` when validating changed examples; any build destination
  must be separately authorized and isolated.