# Sprint 148 Handoff Prompt: V0.26 Langium AST and Compatibility Facade

You are the Builder for OpenAMX Sprint 148. Read the S147 evidence and
complete the supported-runtime entry gate before making production changes.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`.
- `planning/plan-openamxV26MasterSprintPlan.md` and all four documents in
  `planning/sprints/0148-v26-langium-ast-complete-document-facade/`.
- `planning/sprints/0147-v26-langium-typir-feasibility/builder-evidence.md`
  and the current parser, AST, checker, runtime, extension bundle, and test
  runner surfaces identified in this packet.

## Task Contract

- **objective**: Put generated Langium parsing behind OpenAMX's complete-
  document facade while preserving existing framing, public AST/API,
  diagnostics, recovery, and original source locations, after directly
  qualifying the selected packages on their supported Node/VS Code runtime.
- **owns**: After runtime-gate approval, root `package.json`/`bun.lock`,
  `langium-config.json`, `src/language/**`, narrowly scoped `src/parser/**`
  adapters, `src/index.ts` only if needed, and the evidence-based runtime
  contract edits to `vscode-extension/esbuild.mjs` and
  `vscode-extension/package.json`; this sprint's `spike/` and
  `builder-evidence.md`; update planning state/decisions/questions only for
  S148 results.
- **must_not**: Do not begin production edits before Node 22.23.2 probe and
  minimum supported VS Code Extension Host evidence pass. Do not change any
  test file, public AST shape, AMX semantics, typechecker/linker/evaluator,
  renderer, formatter, transpiler, desktop app, editor providers, or desktop
  transport. Do not lower/downgrade the selected framework line, alter S146
  residuals, or change `planning/STATUS.json`. Do not claim runtime support
  from compilation alone.
- **acceptance**: Meet every requirement in `acceptance.md`: direct Node and
  VS Code host qualification; one aligned Langium dependency; generated AMX
  parser and complete-document facade; unchanged public APIs/AST, framing,
  diagnostics, recovery, source positions and existing checker/evaluator
  behavior; unchanged tests; exact Builder evidence and honest residuals.
- **verification**: After separate exact authorization, in the S148 `spike/`
  CWD run `node --version`, `bun --version`, `bun install`,
  `bun install --frozen-lockfile`, `bun run generate`, `bun run probe`,
  `bun run build:node22`, and `node dist/probe.cjs`; from repo root run
  `bun test` and `bun run build`; from `desktop-app/` run `bun run typecheck`,
  `bun run test`, `bun run test:ui`, and `bun run build:web`; from
  `vscode-extension/` run `bun run test`; finish with `git diff --check`.
  Record the actual VS Code Extension Host Node version and the precise
  version used for its test run.

## Authority Gate

This sprint packet does not itself authorize implementation, dependency
installation, network/cache access, builds, or tests. Obtain separate exact
Product Owner authorization and Builder code-gate approval for the file list,
commands, host/runtime, output roots, and preservation boundaries. The direct
Node 22.23.2 and minimum VS Code host checks are the first execution stage.
If either is not available or fails, stop before changing production
manifests/source and report BLOCKED. Do not install or substitute a runtime
without explicit authorization.

## Builder Work

- Reproduce the selected S147 dependency graph in an isolated `spike/` and
  run the candidate probe on Node 22.23.2. Verify the minimum supported VS
  Code release's actual Extension Host Node version from direct/official
  evidence. The existing extension host test runner is pinned to 1.143.1;
  do not edit it or any test file.
- After both runtime checks pass, adopt Langium 4.4.2, Langium CLI 4.4.1, and
  Typir-Langium 0.3.4 with a single Langium copy.
- Generate the AMX grammar/AST and route executable blocks through Langium
  while retaining current OpenAMX front-matter, Markdown, and fence framing.
  Map internal Langium nodes to existing public parser/document shapes and
  original source coordinates.
- Keep checker/type analysis and evaluator behavior on their current
  implementations. Do not start S149, S150, or S151 work.
- Align the extension bundle target to Node 22 and the minimum supported VS
  Code engine only from verified host evidence. Preserve existing providers.
- Run the existing root, desktop, and VS Code commands unchanged. Compare
  root tests to the recorded S147 baseline (833 pass / 10 fail), preserve
  first failures/retries, and do not fix unrelated failures.
- Write `builder-evidence.md` with the exact production file list, runtime
  gate evidence, dependency graph, grammar-generation commands, behavior
  compatibility matrix, outputs, baseline comparisons, residuals, and
  recommendation for S149.

## Stop Conditions

Stop before production adoption if Node 22.23.2 execution or supported VS
Code host evidence cannot be obtained. Stop on any public contract or AMX
behavior mismatch, test-file change requirement, duplicate framework copy,
unapproved write/network/cache activity, or need to broaden into typechecker,
runtime, editor-feature, or release scope. Preserve the evidence and user
changes; request a narrow plan amendment where required.