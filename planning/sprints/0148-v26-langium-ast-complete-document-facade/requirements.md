# Sprint 148 Requirements: V0.26 Langium AST and Complete-Document Compatibility Facade

## Document Status

Architect-prepared Sprint 148 packet, incorporating the Product Owner's
2026-12-14 decision to raise the VS Code runtime floor. Preparation authorizes
no implementation, dependency installation, builds, tests, network/cache
actions, or closeout. Obtain separate exact Builder/code-gate and execution
authorization before those actions. Production adoption is conditional on the
Node runtime gates below.

## Goal

Replace the handwritten AMX executable-block parser behind a stable
complete-document compatibility facade with Langium-generated AST/parser
services, while preserving OpenAMX's existing YAML/Markdown/fence framing,
public AST and API contracts, diagnostics, parse recovery, and source
coordinates. Establish the selected package set's supported Node and VS Code
host behavior before any production integration.

## Authority and Inputs

- [V0.26 Master Sprint Plan](../../plan-openamxV26MasterSprintPlan.md), as
  visibly amended for S147 findings and the Product Owner's runtime decision.
- [Planning state](../../state.md), [decisions](../../decisions.md), and
  [open questions](../../questions.md).
- [S147 Builder evidence](../0147-v26-langium-typir-feasibility/builder-evidence.md)
  is authoritative for package versions, prototype limits, responsibility
  matrix, and the 833-pass/10-fail root test baseline.
- Selected packages: `langium@4.4.2`, `langium-cli@4.4.1`,
  `typir-langium@0.3.4`. Their supported Node intersection is
  `^22.23.2 || ^24.15.0 || >=26`.
- Current OpenAMX framing and public contracts in `src/parser/`,
  `src/ast/types.ts`, `src/typechecker/`, and `src/runtime/` remain the
  behavioral authority. The S147 prototype parsed framed AMX blocks; it did
  not replace outer-document YAML/Markdown framing.

## In Scope

- Before production dependency or source changes, run the isolated candidate
  probe on Node `22.23.2` and verify the actual Node runtime of the minimum
  supported VS Code Extension Host satisfies the selected package range. If
  either cannot be demonstrated, stop before production adoption and record
  S148 as BLOCKED at that gate.
- Adopt the S147 range-aligned package set after the runtime gate. Keep the
  framework dependency at the shared root unless direct package/bundler
  evidence proves that a separate dependency is necessary; do not introduce
  duplicate Langium copies.
- Generate the internal Langium AST/parser for AMX executable blocks and
  implement a complete-document factory/facade that retains existing
  front-matter/YAML, Markdown narrative, and exact `amx`/`ts` fence behavior.
- Adapt generated nodes to the existing public `OpenAmxDocument`, statement,
  and expression AST shapes. Preserve `parseDocument` and
  `parseDocumentText` signatures and behavior, source-order framing, parse
  recovery, existing diagnostics/error contracts, and file identity.
- Translate Langium block-relative offsets to original-document source
  locations, including LF/CRLF, front matter, and multiple executable blocks.
- Align the VS Code CommonJS bundle target with Node 22 and set the minimum
  supported `engines.vscode` only from direct/official evidence that the
  Extension Host Node runtime meets the selected range. Keep existing
  providers and behavior intact; S151 owns their Langium LSP migration.
- Run existing repository suites/builds unchanged and classify inherited
  failures separately. Do not edit, add, or remove test files.

## Out of Scope

- Replacing YAML/front-matter, Markdown, or exact-fence framing with a new
  Langium grammar. The complete-document facade composes retained OpenAMX
  framing with Langium documents for executable AMX blocks.
- AMX syntax/runtime-semantic changes, type-analysis/linking migration,
  evaluator traversal migration, module/security-policy changes, and
  rendering/serialization/transpiler changes. These belong to later sprints.
- VS Code provider replacement, LSP feature implementation, new editor
  capabilities, or a second desktop LSP transport. S151 owns editor services;
  desktop continues through existing RPC.
- Any test-file changes, release/version publication, deployment,
  distribution, certification, or broader platform claims.
- Changes to V0.25/S146 decisions or residuals, or to
  `planning/STATUS.json`.

## Constraints

- Runtime evidence must execute the candidate on Node `22.23.2`; the S147
  Node 18-targeted CJS compile is not evidence that the runtime works.
- Confirm the minimum VS Code version's actual Extension Host runtime; do not
  infer it from `esbuild`'s `target` or the current extension manifest alone.
  The existing extension test harness is pinned to VS Code `1.143.1` and must
  remain unchanged; report its host runtime separately.
- Use only the selected package intersection unless a blocker is returned to
  the Product Owner. Do not silently downgrade to the older S147 candidate.
- Preserve the S147 root-suite baseline of 833 passing and 10 failing tests;
  rerun unchanged suites, preserve raw first failures/retries, and distinguish
  inherited failures from regressions.
- Keep production edits to the explicitly owned language/parser/facade and
  runtime-target surfaces. Stop on behavior divergence, unsupported host,
  unexplained writes, unauthorized network/cache activity, or a need to alter
  test files.