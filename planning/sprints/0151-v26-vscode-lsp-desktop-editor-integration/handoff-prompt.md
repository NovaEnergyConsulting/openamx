# Sprint 151 Handoff Prompt: V0.26 VS Code LSP and Desktop Editor Integration

You are the Builder for OpenAMX Sprint 151. Replace the VS Code custom
provider path with a real Langium LSP client/server and provide equivalent
features in desktop through existing RPC/CodeMirror. S152 parity remains
separate.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`.
- `planning/plan-openamxV26MasterSprintPlan.md` and all four documents in
  `planning/sprints/0151-v26-vscode-lsp-desktop-editor-integration/`.
- S149 `builder-evidence.md` for the public language-service contract and
  S150 `builder-evidence.md` for public runtime boundaries, the private model
  registry restriction, baseline results, cache deltas, and residuals.
- Current `src/editor/`, `vscode-extension/src/providers/`, extension build
  and test scripts, `desktop-app/src/shared/rpc.ts`,
  `desktop-app/src/bun/desktopService.ts`, `CodeEditor.vue`, Help Center
  content, and existing tests named in the blueprint.

## Task Contract

- **objective**: Deliver existing VS Code editor capability parity through a
  real Langium LSP and implement the five confirmed new editor features in
  both clients, preserving desktop RPC, source coordinates, freshness, and
  project/workspace containment.
- **owns**: Shared `src/editor/**` language-service adapters; VS Code
  `src/extension.ts`, `src/providers/**`, new LSP client/server sources and
  build wiring, extension package/lock only for qualified client/server
  dependencies; desktop `src/shared/rpc.ts`, `src/bun/desktopService.ts`,
  `src/mainview/CodeEditor.vue` and required service wiring; VS Code README
  and desktop Help Center content; this sprint's `builder-evidence.md` and
  S151 planning records. No tests are owned.
- **must_not**: Do not add/edit/remove test files; change AMX syntax/runtime,
  public parser/checker/evaluator APIs, module-loader security, S150's private
  runtime-model registry, generated Langium/Typir API exposure, selected
  Node/VS Code floor, or S148-S150 residuals. Do not add a desktop LSP
  transport, index outside the active workspace/project, change Markdown/TS
  host behavior, or claim release/platform readiness.
- **acceptance**: Meet every requirement and manual matrix row in
  `acceptance.md` for both clients; preserve all existing capabilities; ship
  a compatible VS Code Langium LSP client/server; implement signature help,
  AMX-only semantic tokens, inferred-type hints, scoped workspace symbols,
  and AMX folding; preserve revision/freshness/source-coordinate/security
  contracts; record every automated and manual outcome with inherited/new
  failures distinguished.
- **verification**: After separate exact authorization, run the commands in
  `Verification Commands` from their stated CWDs, complete the manual matrix
  in both clients, and record runtime/package versions, fresh output/cache
  baselines, all first failures and uncapped retries, and inherited/new
  classifications.

## Verification Commands

Run only after separate authorization. Update/pin any approved LSP dependency
before using the install commands.

```text
Repository root:
bun test tests/editor.test.ts tests/parser.test.ts tests/modules.test.ts tests/functionBodyTypeChecking.test.ts
bun test
bun run build

vscode-extension/:
bun install
bun install --frozen-lockfile
bun run test

desktop-app/:
bun run typecheck
bun run test
bun run test:ui
bun run build:web

Repository root:
git diff --check
```

## Authority Gate

This packet authorizes planning only. Obtain separate exact Product Owner
authorization and Builder code-gate approval for implementation files,
dependency/package changes, commands, host, manual test setup, output/cache/
network boundaries, and retries before edits or verification. Record a fresh
S151 pre-run output/cache inventory; preserve S150's 23 missing host-cache
entries and all observed deltas. Do not alter tests or residual evidence.

## Builder Work

- Implement a real Langium LSP server/client for VS Code using a maintained
  client API compatible with Langium 4.4.2, Node 22, and the directly tested
  VS Code `^1.143.1` floor. Preserve extension CommonJS bundling and the
  existing ESM provider-test bundle/pinned runner. Record exact dependency
  versions/licenses and server/client runtime behavior.
- Implement LSP handlers for existing diagnostics, completion, formatting,
  quick fixes, hover, definition/navigation, document symbols, references,
  and rename. Reuse shared services; preserve AMX diagnostics, cancellation,
  open-buffer module overlays, and original source coordinates.
- Add signature help, AMX-only semantic tokens, Typir-backed inlay hints for
  supported unannotated `let` bindings, bounded workspace symbols within the
  selected workspace, and AMX-only folding. Keep Markdown/TS behavior host
  owned.
- Add equivalent framework-neutral service responses through existing
  desktop RPC/CodeMirror. Preserve project generation, document revisions,
  request identities, unsaved text, and stale-response rejection; use a
  project-scoped workspace-symbol request and do not add another transport.
- Update the VS Code README and desktop Help Center. Complete every row of
  the manual VS Code/desktop matrix and record PASS/FAIL/BLOCKED/NOT RUN,
  setup, versions, and direct observations in `builder-evidence.md`.
- Run authorized existing checks unchanged. Compare root tests to S150
  834/9; preserve the desktop `AMX3002`, Windows UI startup issue, VS Code
  31/1 EBUSY, and all S150 cache deltas. Preserve all first failures and
  retries under the uncapped sprint retry policy.

## Stop Conditions

Stop and request a narrow amendment if the LSP requires changing AMX
semantics, public runtime/checker APIs, module-loader security, supported host
floor, test files, or desktop transport. Stop if workspace symbols expose
outside-root files, stale responses are applied, Markdown/TS behavior changes,
or package/bundle/runtime incompatibility appears. Preserve user changes and
all evidence; do not repair inherited residuals or begin S152/release work.