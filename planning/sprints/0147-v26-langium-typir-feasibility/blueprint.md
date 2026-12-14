# Sprint 147 Blueprint: V0.26 Langium/Typir Feasibility and Service Architecture

## Approach

1. Obtain separate, exact Product Owner authorization before registry
   queries, dependency installation, prototype generation, builds, or tests.
   Record branch/commit, worktree state, host/architecture, Bun/Node versions,
   existing dependency/output/cache state, approved output roots, and network
   policy. Preserve all user changes and existing artifacts.
2. Research the published Langium, Langium CLI, and Typir-Langium candidates.
   Record exact versions, licenses, peer/dependency ranges, supported Node
   versions, API evidence, and official documentation/source URLs. Resolve a
   mutually compatible candidate set; do not choose versions by recency alone.
3. Keep all prototype manifests, locks, grammar, probe sources, generated
   parser output, and build artifacts under
   `planning/sprints/0147-v26-langium-typir-feasibility/spike/`. The isolated
   package must not reference or modify production manifests. Add reproducible
   scripts for generation, probe execution, Bun/worker bundling, and Node 18
   CommonJS bundling; list their exact commands and outputs in Builder
   evidence.
4. Prototype full-document framing at the boundary, not a complete migration:
   include front matter, narrative, ordinary Markdown fences, exact executable
   `amx` fences, and `ts` fences. Compare extracted regions and source
   coordinates with current behavior for LF and CRLF inputs. Document any
   behavior the prototype does not cover.
5. Generate a grammar and parse representative expressions. Assert the AST
   shape for `1 + 2 * 3`, `2 ^ 3 ^ 2`, comparison/logical precedence, and a
   conditional. Exercise at least one current AMX construct that needs a
   deliberate grammar/service boundary. Exercise Typir-Langium's actual
   inference/assignability API in the same isolated prototype.
6. Produce a responsibility matrix spanning document framing, expression
   parsing, indexing, scopes/linking, validation/type inference, module
   resolution/security, evaluation, diagnostics/source mapping, formatting,
   and all current/new editor capabilities. Mark each row as Langium,
   Typir-Langium, custom Langium service, retained OpenAMX domain logic, or
   unresolved, with rationale and migration constraint.
7. Specify the compatibility facade: stable public entry points and AST,
   diagnostic/error mapping, source-range conversion, module/checker results,
   and how the evaluator consumes Langium nodes without moving execution
   semantics into the language framework.
8. Qualify runtime/build boundaries without integrating production code:
   run the isolated Bun and desktop-worker-target probe, isolated Node 18
   CommonJS probe when Node 18 is available, and the existing repository
   builds. The desktop web build is a baseline/regression check; the desktop
   renderer must continue to consume shared services through existing RPC.
   Run the existing VS Code compile command to record its current bundle
   baseline, separately from the isolated candidate-package bundle.
9. Run authorized existing checks unchanged. Do not add or edit test files.
   Record commands, CWDs, host/runtime versions, package provenance, outputs,
   raw first failures/retries, and PASS/FAIL/BLOCKED/NOT RUN for every matrix
   row. Update `planning/state.md` and `planning/decisions.md`; use
   `planning/questions.md` for decisions that genuinely require Product
   Owner direction. Do not modify `planning/STATUS.json`.

## Files and Artifacts

- Allowed spike files and generated output: only under this sprint's `spike/`.
- S147 result records: `planning/state.md`, `planning/decisions.md`, and
  `planning/questions.md` only as specified above.
- Builder creates `builder-evidence.md` in this sprint folder with the
  responsibility matrix, compatibility-facade contract, dependency/runtime
  decision, exact evidence, and recommendation for S148 entry.
- No production source, app, test, dependency manifest, or lockfile is owned.

## Dependencies and Boundaries

- S147 gates S148. S148 must not begin broad grammar/facade implementation
  until the S147 package/API and service-boundary findings are accepted or
  explicitly resolved by the Product Owner.
- S149 depends on S148's generated document model. Runtime and editor work
  remain later sprint scopes as stated in the V0.26 master plan.
- The evaluator remains OpenAMX domain behavior. Langium/Typir adoption does
  not authorize changes to execution semantics, filesystem/import security,
  serialization, or rendering.
- VS Code uses a real Langium LSP in its later integration sprint. Desktop
  continues through existing RPC; do not add a second desktop LSP transport.
- The Sprint 146 file-only graph correction and inherited residuals are
  preserved; no S147 work may change or reclassify them.

## Stop Conditions

- Stop for Product Owner direction if candidate licenses, peer dependencies,
  runtime/bundler support, or Typir-Langium APIs prevent a defensible fit.
- Stop on writes outside approved roots, production manifest/test/source
  changes, unexpected network/cache activity, unexplained output changes, or
  any need to change AMX semantics or accepted contracts.
- Stop if Node 18 is unavailable rather than installing or substituting an
  unapproved runtime; record the exact blocked check and prerequisite.
- Preserve first failures and retry history. No release or platform claims.