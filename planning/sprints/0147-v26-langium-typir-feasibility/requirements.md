# Sprint 147 Requirements: V0.26 Langium/Typir Feasibility and Service Architecture

## Document Status

Architect-prepared planning packet. Sprint preparation authorizes no dependency
installation, registry/network access, builds, tests, source edits, or closeout.
Obtain separate Product Owner authorization for the exact commands, outputs,
cache/network boundaries, and host before execution. Sprint 146 is accepted
and closed with recorded residuals; those records remain authoritative.

## Goal

Establish whether Langium and Typir-Langium can support the planned V0.26
language pipeline without losing OpenAMX document behavior or public
compatibility. Deliver an evidence-backed service responsibility map, a
compatibility-facade contract, and a small isolated prototype that gates the
broader migration in Sprint 148.

## Authority and Inputs

- [V0.26 Master Sprint Plan](../../plan-openamxV26MasterSprintPlan.md) is the
  scope and sequence authority. No separate V0.26 feature-brief file exists;
  use only the requirements recorded in that master plan.
- [Planning state](../../state.md), [planning decisions](../../decisions.md),
  and the latest [Architect briefing](../../ARCHITECT_BRIEFING.md) establish
  the accepted Sprint 146 status and residuals.
- Current handwritten behavior is represented by
  [`parseDocument.ts`](../../../../src/parser/parseDocument.ts),
  [`parseExpression.ts`](../../../../src/parser/parseExpression.ts), the
  public AST in `src/ast/types.ts`, type analysis in `src/typechecker/`, and
  existing editor services in `src/editor/`.
- Sprint 146's Plan correction amended the pending graph contract to
  file-only nodes while retaining actual mapped data files. This is unrelated
  to S147: preserve the S146 decision and its pre-graph RPC-contract failure
  and unrun matrix/platform rows; do not reopen or alter them.

## In Scope

- Identify exact candidate versions of `langium`, `langium-cli`, and
  `typir-langium`; record package metadata, licenses, peer/dependency ranges,
  documented Node/Bun support, relevant APIs, and source URLs/access date.
- Build a minimal prototype only under this sprint's `spike/` directory.
  Exercise grammar generation, representative OpenAMX expressions, and
  complete-document framing for YAML front matter, Markdown narrative, exact
  `amx` and `ts` fences, and source locations. Include current Pratt behavior
  for arithmetic precedence, right-associative `^`, comparisons/logicals,
  and conditional expressions.
- Exercise the published Typir-Langium API in the prototype for a small
  representative inference/assignability case. Do not infer integration
  feasibility from documentation alone.
- Map current reader, parser, type-analysis, evaluator, module, editor, and
  diagnostic responsibilities to Langium services, Typir, custom Langium
  services, or retained OpenAMX domain logic.
- Define the compatibility-facade contract for existing parser/checker/
  evaluator entry points, public AST shapes, diagnostic codes and locations,
  source ranges, and evaluator access to Langium AST nodes.
- Record feasibility results for Bun, the desktop Bun worker/web build
  boundary, and the VS Code Node 18 CommonJS bundle. Langium belongs in the
  shared backend/service boundary, not a second desktop LSP transport or the
  renderer. Distinguish isolated candidate-package probes from unchanged
  repository baseline builds.
- Update `planning/state.md` and `planning/decisions.md` with S147 results;
  record unresolved product blockers in `planning/questions.md`.

## Out of Scope

- Production migration, grammar/service integration in `src/`, runtime
  traversal changes, editor-provider replacement, feature implementation, or
  any change to AMX syntax/runtime semantics.
- Any addition, modification, or removal of test files. Run existing suites
  unchanged where authorized; prototype probes are executable spike artifacts,
  not repository test files.
- Changes to root, desktop, or VS Code dependency manifests/lockfiles; package
  installation outside `spike/`; or generated outputs/caches outside `spike/`
  and the exact approved build destinations.
- Changes to S144-S146 packets/evidence, graph behavior, `planning/STATUS.json`,
  release/version/publication/deployment/distribution work, or platform
  certification claims.
- A language-spec addendum; this sprint introduces no syntax or runtime
  semantics.

## Constraints

- A package/version is not qualified until its actual metadata and integration
  API are inspected and the isolated prototype exercises it.
- Preserve existing front-matter/YAML semantics, Markdown behavior, exact
  fence recognition, source coordinates, LF/CRLF behavior, parse recovery,
  diagnostics, evaluation results, and public APIs as migration constraints;
  S147 defines how these will be preserved, it does not migrate them.
- Stop and return for Product Owner direction if no compatible Langium /
  Typir-Langium combination meets the established Bun, desktop-worker, and
  Node 18 CommonJS boundaries. Do not select a replacement framework.
- Preserve all first failures and retry history. Report each build/runtime
  target as PASS, FAIL, BLOCKED, or NOT RUN with exact evidence and scope.
- No release, publication, deployment, distribution, certification, or
  broader platform authority follows from this packet.