# Sprint 142 Blueprint: V0.23 Editor, Specification, and Examples

## Approach

1. Obtain separate exact Product Owner authorization for the baseline,
   changed-path allowlist, editor/test commands, build/output destinations,
   preservation, retry policy, and disposition process. Record branch,
   commit, and complete initial worktree status.
2. Read `integration-contract.md` and accepted S139-S141 contracts/evidence.
   Preserve the S141 Windows x64/focused-suite/source-runtime limitations,
   S140 residuals, and all V0.22 residuals unchanged.
3. Update `src/editor/highlighting.ts` to walk the existing imaginary-literal
   AST node and add source-accurate facts for its coefficient/suffix,
   supported operators, `Complex`, `DateTimeUnit`, members, and DateTime
   built-ins. Keep the existing AST-only boundary so narrative and inert
   fences stay unhighlighted.
4. Update `vscode-extension/amx.tmGrammar.json` independently. Extend the
   existing actual TextMate tokenization test in
   `vscode-extension/src/test/providers.host.ts`; assert scopes for imaginary
   literals, operators, types, enum members, and each DateTime built-in, as
   well as absent AMX token scopes in narrative and non-AMX fences.
5. Extend `tests/editor.test.ts` with parser-derived token/range coverage,
   including `im`, DateTime built-ins and types, Complex operators, and
   exact-fence behavior. Preserve source-coordinate assertions.
6. Extend `desktop-app/tests/ui/v12-language-editor.pw.ts` (or its existing
   nearby test home) to assert rendered CodeMirror decoration classes for
   these tokens in an AMX block and their absence in narrative/inert regions.
   Do not rely only on unit-level highlight facts for desktop acceptance.
7. Write `docs/language-spec-v0.23.md` from the normative S139-S141
   contracts. Review each semantic statement against the accepted packet
   and Builder evidence. Keep historical specifications unchanged.
8. Update examples 04 and 10 with focused executable V0.23 cases and expected
   outcomes. Update `tests/numbered-guide.test.ts` only as needed to assert
   new values while preserving the existing lesson list and navigation.
9. Run root editor and guide checks, VS Code grammar/provider tests, and
   desktop typecheck/UI test at the authorized scope. Ensure guide execution
   uses a current build or source entry point; do not treat stale `dist` as
   evidence and do not overwrite existing outputs without an isolated,
   authorized destination.
10. Record exact commands/CWDs, runtime/tool versions, changed paths, raw
    first failures and every retry, test results, spec/example review, and
    remaining limitations in Builder evidence. Submit a recommendation for
    separate Product Owner disposition.

## Candidate Change Surface

- `src/editor/highlighting.ts`
- `vscode-extension/amx.tmGrammar.json`
- `tests/editor.test.ts`
- `vscode-extension/src/test/providers.host.ts`
- `desktop-app/tests/ui/v12-language-editor.pw.ts`
- `docs/language-spec-v0.23.md` (new)
- `examples/04_Typed_Records_Enums_and_Modules.amx`
- `examples/10_Mathematics_and_Measurement_Operations.amx`
- `examples/00_Table_of_Contents.amx` and `tests/numbered-guide.test.ts` only
  if guide navigation or expected values need a corresponding update
- Sprint 142 packet and Builder evidence under this directory

Keep the change set within these surfaces unless a directly required
test/configuration adjustment is separately authorized. Do not edit the
master plan or accepted S139-S141 evidence to hide discrepancies.

## Risks and Stop Conditions

- The desktop highlighter is AST-derived while the extension uses TextMate;
  matching only one surface is incomplete.
- The AST highlighter currently has no dedicated imaginary-literal case.
  Preserve exact source ranges and do not highlight arbitrary `im` text.
- The TextMate grammar can accidentally color prose or inert fences. Keep
  regression assertions for the grammar's Markdown boundary.
- Documentation can drift from implementation or accepted contracts.
  Record mismatches; do not silently rewrite normative semantics.
- Guide tests may execute stale `dist/cli.js`. Establish build provenance or
  use an authorized source/isolated route before treating example execution
  as proof.
- Stop if implementing editor support requires changes to parser/runtime
  semantics, if the guide packaging cannot resolve a proposed link, or if
  any accepted S139-S141 contract must change.