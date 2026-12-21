# Sprint 154 Blueprint: Qualified Namespace Syntax and Static API Catalog

## Approach

### 1. Verify authorization and capture the baseline

- Read the accepted S153 inventory, notes, numerical contract, and evidence.
  Treat Product Owner acceptance of `numpy-ts@1.8.0` as acceptance of this
  exact candidate only; do not float or silently update it.
- Obtain separate authorization for the Builder's proposed files, exact
  package install, generation, tests/builds, host runners, network/retry
  policy, and affected outputs.
- Record branch/commit, tracked and untracked state, OS/architecture,
  Bun/Node/VS Code versions, package state, and pre-run repository output/
  cache inventories.
- **Apply the S153 plan correction:** resolve `%TEMP%`, `%TMP%`, and all
  actual VS Code test temp roots before any host-test command. Include the
  prior observed roots
  `C:\Users\gamez\AppData\Local\Temp` and `D:\AppData\Local\Temp` if present.
  Inventory only relevant roots and preserve unrelated data. Do not claim
  S153's historical before/after delta is now recoverable.
- Preserve all Sprint 153 and Sprint 152 baselines from `requirements.md`;
  preserve first failure and each approved retry separately.

### 2. Add the approved package pin

- Re-check registry metadata for both the latest stable version and the
  accepted `numpy-ts@1.8.0` candidate, including integrity, license, engine,
  and exports. Confirm the S153 integrity. If latest stable has changed or
  the pinned package metadata/integrity no longer matches, stop for a new
  Product Owner decision.
- Add only exact `numpy-ts@1.8.0` to the root dependency with Bun and commit
  the matching root lockfile change. Do not add child-package copies or
  floating ranges. Record the package tree and lockfile delta.
- Do not import or invoke the package from production runtime paths in this
  sprint. Its production dependency is present for catalog-version
  validation and subsequent S155 integration.

### 3. Extend syntax and preserve the existing language model

- Add a grammar production for qualified calls rooted at literal `an`, with
  nested namespace segments, arguments, and correct precedence/parentheses.
  Recognize a qualified call only when it is a call; preserve ordinary
  field access and legacy bare calls.
- Run `bun run generate:language`; never hand-edit generated Langium files.
- Add a qualified-call node to the public AST adapter and `ExpressionNode`
  union. Preserve the full namespace path, call-site source, path-token
  source locations, and argument locations from original document offsets.
- Update exhaustive AST visitors, static source-reference helpers, symbol/
  highlighting facts, and editor parsing paths as needed to understand the
  new node without accidentally interpreting the namespace root as an
  ordinary variable.
- Preserve old `Identifier`, `FunctionCall`, `FieldAccess`, user-defined
  functions, field access, imports, and syntax recovery. Add malformed and
  incomplete-call cases needed for useful editor suggestions.

### 4. Build the canonical typed catalog

- Derive catalog data from the accepted S153 `api-inventory.csv`, not
  manually duplicated names in the checker/editor. Canonicalize package
  entry aliases (`.`, `./node`, `./core`) into the 406 distinct author-facing
  AMX mappings while retaining entry/source provenance.
- Include all proposed calls and excluded package paths with stable
  classification/reason. Store exact overloads and normalized AMX
  argument/result categories, optionality/arity, ndarray wrapper mapping,
  Measurement-rule reference, and special evaluation-scoped Generator
  category from the accepted S153 contract.
- Use static typed records and explicit path lookup. Do not use arbitrary
  object traversal, dynamic JavaScript `get` access, or package reflection
  on user-controlled strings.
- Add a deterministic check script and package command
  `bun run check:native-api-catalog`. The check verifies pinned version,
  catalog/inventory coverage, duplicate canonicalization, and package
  declaration/runtime callable coverage. It must fail clearly when the
  dependency version changes or an API entry is missing, undeclared, or
  stale.

### 5. Resolve and type-check native calls

- Add native-call handling to the shared static checker. Resolve known
  catalog paths, validate overload arity and supported broad argument
  categories, and return the catalogued result category. Reference the S153
  operation-level Measurement policy; do not invent new unit semantics.
- Distinguish and diagnose unknown paths, explicitly excluded APIs, invalid
  arity/argument categories, and `an` shadow conflicts. Preserve
  source-located AMX diagnostics and standard error-code conventions.
- Treat `an` as a reserved root that cannot be declared, imported, or used
  as a binding/parameter name. Preserve unrelated identifiers and legal
  property names such as `record.an`.
- Keep the typed Generator result internal and only valid in catalogued
  random-call positions; do not add a public AMX type or serialization
  behavior.

### 6. Reuse the catalog in core editor facts

- Add native namespace/function completion based on the current dotted
  prefix, including incomplete `an.` and `an.linalg.` requests.
- Add signature-help lookup for qualified calls, exact overload labels,
  nested argument contexts, and active-parameter tracking, reusing catalog
  signatures. Keep existing built-in/local/imported signature help intact.
- Do not add desktop UI/RPC or VS Code LSP protocol/client changes; these
  are later surface-integration scope.

### 7. Guard later runtime and transpiler stages

- Add explicit, source-located evaluator and transpiler handling for the new
  node so unsupported calls fail clearly before the numerical runtime and
  transpiler work is delivered. Do not dispatch to `numpy-ts`, convert
  arrays, or emit runtime calls.
- Make AST visitors type-safe and exhaustive. Do not alter behavior for
  existing expression variants.

### 8. Test, build, and report

- Add focused tests for parsing, legacy compatibility, reserved-root
  conflicts, catalog coverage/version drift, supported and excluded calls,
  arity/category errors, diagnostic locations, completion, and signature
  help.
- Run exact package metadata checks, language generation, catalog
  consistency, targeted tests, root build/full suite, and authorized desktop
  and VS Code checks listed in the handoff.
- Compare against S153 baselines. Preserve the known VS Code EBUSY and
  desktop `test:ui` startup failures; distinguish new failures and retain
  all first outputs/retries.
- Inventory post-run repository roots and OS temp roots. Record exact
  changed files, package/lock versions, commands/CWDs, test arithmetic,
  environmental deltas, first failures/retries, and scope divergences in
  Builder evidence. Do not clean/restore outputs or caches.

## Ownership and Boundaries

- Owned production areas after Builder code-gate approval: root `package.json`
  and `bun.lock`; `src/language/amx.langium` and generator-produced
  `src/language/generated/`; `src/ast/types.ts`;
  `src/parser/langiumAdapter.ts`; `src/typechecker/checkDocument.ts`;
  relevant `src/language/` linking/type integration; shared editor
  `src/editor/completion.ts`, `src/editor/signatureHelp.ts`, and only
  necessary AST visitors; `src/runtime/evaluateExpression.ts` and
  `src/transpiler/emit.ts` only for explicit unsupported guards; a
  versioned `src/numeric/` catalog; a catalog checker under `scripts/`;
  root package scripts; focused files under `tests/`.
- Generated language files are generator-owned; never hand-edit them.
- No ownership of desktop or VS Code source/config/lock files, S155 numerical
  runtime, S156 surface wiring, S157 transpiler implementation/docs/examples,
  prior sprint evidence, or unrelated outputs.

## Stop Conditions

- Stop before source, test, manifest, lockfile, generation, or output changes
  until the Builder's file-by-file code plan and scope guards are explicitly
  approved by the human. Candidate acceptance and Architect-pack approval
  are not the Builder code gate.
- Stop if the latest stable release differs from the approved candidate, the
  pinned integrity/provenance does not match S153, or required package
  metadata cannot be verified. Do not upgrade without a new Product Owner
  decision.
- Stop if implementation requires changing S153 semantics, exposing
  arbitrary JS access, adding runtime/transpiler behavior beyond guards,
  editing child-package manifests, or altering prior-sprint evidence.
- Stop if commands target un-inventoried repository or OS temp/cache roots,
  require unapproved downloads/network access, or would clean/restore data.
