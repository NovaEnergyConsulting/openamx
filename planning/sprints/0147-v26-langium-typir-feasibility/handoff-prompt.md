# Sprint 147 Handoff Prompt: V0.26 Langium/Typir Feasibility

You are the Builder for OpenAMX Sprint 147. This sprint establishes the
Langium/Typir feasibility and service-architecture gate for V0.26; it does not
begin the migration.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`.
- `planning/ARCHITECT_BRIEFING.md`,
  `planning/plan-openamxV25MasterSprintPlan.md`, and
  `planning/plan-openamxV26MasterSprintPlan.md`.
- All four S147 packet files in
  `planning/sprints/0147-v26-langium-typir-feasibility/`.
- The current parser/AST/typechecker/editor surfaces cited in `blueprint.md`.
  Treat the current source and accepted planning records as evidence; do not
  rely on the historical V0.1 plan for current language behavior.

## Task Contract

- **objective**: Decide, with reproducible evidence, whether Langium and
  Typir-Langium can support the V0.26 architecture and define the compatibility
  facade and responsibility boundaries that safely gate S148.
- **owns**: This S147 packet's `spike/` and `builder-evidence.md`; update
  `planning/state.md`, `planning/decisions.md`, and `planning/questions.md`
  only to record S147 findings or unresolved decisions.
- **must_not**: Do not change production source/app files, any test file,
  production dependency manifests/lockfiles, `planning/STATUS.json`, prior
  sprint records, graph behavior, AMX semantics, or release/platform state.
  Do not install dependencies or run network/cache/build/test commands before
  separate exact Product Owner authorization. Keep all spike writes under
  this sprint's `spike/` directory.
- **acceptance**: Meet every criterion in `acceptance.md`, including direct
  package/API probes, complete-document and precedence evidence, the full
  responsibility matrix, the compatibility-facade contract, honest target-by-
  target status, and a supported S148 recommendation or explicit blocker.
- **verification**: After separate authorization, run the exact package
  metadata queries below; record `bun --version` and `node --version`; in the
  spike CWD run `bun install` once to create the isolated lockfile, then
  `bun install --frozen-lockfile`, `bun run generate`, `bun run probe`,
  `bun run build:bun`, `bun run build:node18`, and `bun dist/probe.bun.js`;
  run `node dist/probe.cjs` only when `node --version` reports v18; from repo
  root run `bun test` and `bun run build`;
  from `desktop-app/` run `bun run typecheck` and `bun run build:web`; from
  `vscode-extension/` run `bun run compile`; finish with `git diff --check`.
  Record CWD, versions, output locations, and results for each command.

## Authority Gate

This packet authorizes planning only. Before any registry query, dependency
installation, prototype generation, build, or test, obtain separate exact
Product Owner authorization covering commands, host, network/cache activity,
output roots, and preservation of existing artifacts. `bun install` is
permitted only inside the S147 `spike/` after that authorization. Do not edit
the production manifests or test files. If the required Node 18 runtime is not
available, do not install or substitute one; mark that probe BLOCKED and name
the prerequisite.

## Package Metadata Commands

Run only after authorization; record the raw results, date, and source URLs:

```text
npm view langium version license engines peerDependencies --json
npm view langium-cli version license engines peerDependencies --json
npm view typir-langium version license engines peerDependencies --json
```

Pin the mutually compatible candidate versions in the isolated spike
manifest, then preserve the resolved versions and dependency graph from its
lockfile. Do not treat metadata or documentation alone as proof of API or
runtime compatibility.

## Builder Work

- Research exact package and API compatibility, and exercise Langium
  generation and Typir-Langium integration in an isolated prototype.
- Compare complete-document framing and representative expression ASTs with
  current parser behavior, including arithmetic precedence, right-associative
  `^`, comparisons/logicals, conditionals, LF/CRLF, and source locations.
- Complete the service responsibility matrix and compatibility-facade
  contract described in `blueprint.md`.
- Run the authorized isolated target probes and repository baseline commands
  unchanged. Keep candidate qualification distinct from repository baselines.
- Create `builder-evidence.md` with exact commands/CWDs, versions, metadata,
  source links, prototype files, output provenance, matrix results, first
  failures/retries, residuals, and an S148 recommendation.
- Update state/decision/question records only for S147 findings. Preserve the
  Sprint 146 file-only graph correction, pre-graph RPC-contract failure, and
  unrun matrix/platform residuals exactly as recorded.

## Stop Conditions

Stop and request Product Owner direction if no compatible package/API set
meets the required boundaries, if accepted behavior would need to change, or
if the work requires production changes, test-file edits, unapproved writes,
network/cache actions, or a replacement framework. Preserve user changes and
all first-failure evidence. Do not implement S148 or claim release/platform
readiness.