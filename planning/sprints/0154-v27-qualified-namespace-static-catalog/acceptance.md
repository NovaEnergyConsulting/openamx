# Sprint 154 Acceptance Criteria

Sprint 154 is complete when qualified `an` calls are safely represented,
resolved, and statically checked against one catalog derived from the
Product-Owner-accepted Sprint 153 inventory; shared completion/signature
facts use that catalog; and legacy AMX behavior remains intact. Numerical
execution and transpiler support are explicitly deferred.

## Dependency and Catalog

- Root `package.json` and `bun.lock` contain exactly `numpy-ts@1.8.0`.
  No child-package dependency copy or floating version range is introduced.
  Registry metadata and integrity match S153. A newer latest-stable version
  does not trigger an automatic upgrade; it triggers a stop and decision.
- The typed catalog records the approved package version and includes every
  one of the **406 distinct proposed AMX call paths**, exact overloads,
  argument/result categories, optionality/arity, ndarray wrappers, and
  S153 Measurement-rule references. It also represents excluded package
  APIs with their explicit reasons and retains package-entry provenance
  without exposing `.`, `./node`, or `./core` as separate AMX namespaces.
- `bun run check:native-api-catalog` passes for the accepted 1.8.0 inventory
  and fails in focused tests for an altered package version, missing/stale
  entry, duplicate canonical path, and undeclared callable.
- Catalog lookup is static and allowlisted. No user-controlled member
  traversal or arbitrary JavaScript property access is possible.

## Grammar, AST, and Resolution

- `an.linalg.inv(matrix)`, nested namespace calls, and
  `an.ndarray.<method>(list, ...)` produce a qualified-native-call AST with
  correct arguments and original-source locations for the call/path.
- Malformed or incomplete qualified calls produce stable parser diagnostics
  and still support relevant editor completion where existing editor parsing
  permits incomplete input.
- `an` is reserved and cannot be shadowed as a declaration, import, local
  binding, or parameter. Namespace-root conflicts receive a clear diagnostic.
- Known catalog calls resolve; wrong arity/category, unknown namespaces or
  functions, and explicitly excluded calls produce source-located diagnostics
  with actionable messages. Qualified calls do not fall through to user
  function or arbitrary field/property lookup.
- Existing unqualified built-ins/user functions, identifiers, imports,
  record field access (including a field named `an`), and other expressions
  remain behaviorally unchanged.

## Static Checking and Editor Facts

- Static checking validates each catalogued overload according to its
  normalized AMX argument/result categories and does not invent or weaken
  Measurement rules. Candidate Measurement cases follow the S153
  `numerical-contract.md`.
- The Generator is represented only as an internal catalog type. It does not
  become a public AMX annotation, serializable value, or general backend
  object.
- Shared completion offers `an` namespace entries for incomplete prefixes
  and catalogued functions at nested prefixes. Shared signature help reports
  catalog signatures/overloads and the correct active parameter for qualified
  and nested calls, while existing built-in/local/imported results remain
  intact.

## Deferred Execution, Validation, and Evidence

- Evaluating or transpiling a parsed qualified native call before the later
  runtime/transpiler sprints fails explicitly with a source-located
  diagnostic. It does not invoke `numpy-ts`, silently return a fallback, or
  emit unsupported JavaScript.
- Generated grammar artifacts are produced by `bun run generate:language`;
  no generated files are hand-edited.
- `bun run check:native-api-catalog`, focused tests, root `bun run build`,
  and root `bun test` pass. If an inherited baseline failure occurs, preserve
  and classify it; do not describe it as a pass.
- Authorized desktop and VS Code validation is run and classified against
  S153 (desktop tests 9/0 and web/typecheck pass; desktop `test:ui` fails
  before tests; VS Code 31/1 EBUSY), or explicitly marked BLOCKED/NOT RUN
  with reason. No UI pass or new platform claim is inferred from compilation.
- Before host tests, exact pre-run inventories cover repository output/cache
  roots and resolved OS temp roots, including `%TEMP%`, `%TMP%`, and the
  actual VS Code test workspace roots. Post-run deltas are recorded; no
  output, cache, or temp data is cleaned/restored. S153's missing historical
  temp-root delta remains unavailable.
- Builder evidence records exact changed files, versions, commands/CWDs,
  test-count arithmetic, first failures/retries, output/temp deltas, and
  deviations. `git diff --check` passes.
- No runtime adapter, numerical execution, transpiler feature, desktop/VS
  Code UI integration, release, publication, deployment, distribution, or
  certification claim is included.
