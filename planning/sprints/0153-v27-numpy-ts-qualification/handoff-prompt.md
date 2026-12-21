# Sprint 153 Handoff Prompt: V0.27 numpy-ts Qualification and Numerical Contract

You are the Builder for OpenAMX Sprint 153. Qualify one exact `numpy-ts`
candidate and write the callable/API and numerical/Measurement contract needed
for a later production decision. This is an isolated spike and evidence
sprint, not the V0.27 implementation sprint.

## Read First

- `.agents/120x-agent-identity.md` and `.agents/main.md`.
- `planning/state.md`, `planning/decisions.md`, `planning/questions.md`, and
  `planning/ARCHITECT_BRIEFING.md`.
- `planning/plan-openamxV27MasterSprintPlan.md` and all four documents in
  `planning/sprints/0153-v27-numpy-ts-qualification/`.
- `planning/plan-openamxV26MasterSprintPlan.md` and
  `planning/sprints/0152-v26-integrated-parity-closeout/builder-evidence.md`,
  especially its follow-up outcomes, direct Node 22 probe, and
  Builder-vs-Product-Owner manual UI evidence classifications.

## Task Contract

- **objective**: Determine whether an exact stable `numpy-ts` release is a
  viable V0.27 candidate across the required hosts, and deliver a complete
  callable inventory plus explicit numerical/Measurement contract and
  adoption recommendation before production integration.
- **owns**: This sprint's `spike/`, tracked `evidence/`,
  `api-inventory.csv`, `numerical-contract.md`, and `builder-evidence.md`;
  S153-specific additions to `planning/state.md`, `planning/decisions.md`,
  and `planning/questions.md` when evidence requires them; and only the
  standard Builder phase marker in `planning/STATUS.json`.
- **must_not**: Do not add the candidate to production manifests/lockfiles or
  change production source, generated code, configuration, or tests. Do not
  implement `an` syntax/runtime/editor/transpiler features; repair unrelated
  failures; download/substitute a runtime/browser; modify prior sprint
  evidence or caches; infer runtime success from a build; reclassify S152
  outcomes; or perform release/distribution/certification work.
- **acceptance**: Meet every criterion in `acceptance.md`: verify and pin one
  exact latest stable candidate in the isolated spike; inventory and classify
  every public callable; define all proposed operation contracts; demonstrate
  the required prototypes; directly qualify or honestly block every required
  host; preserve S152 baselines; and submit a GO/CONDITIONAL/NO-GO
  recommendation. No unconditional GO if a required host row is blocked or
  failed.
- **verification**: Only after separate exact Product Owner authorization,
  run the commands below from their stated CWDs, plus the required actual
  Node 22.23.2 and browser probes. Record the exact package/runtime versions,
  full API-inventory source, WASM and import results, host bundles, sizes,
  hashes, direct outcomes, and first failures/retries.

## Authority Gate

This packet authorizes planning only. Before registry/network access,
installing the candidate, compiling bundles, executing probes, or running
existing suites, obtain separate exact Product Owner authorization for the
host matrix, runtime/browser, network policy, retry policy, output/cache
roots, and verification commands. Inventory the starting worktree and
potentially affected output/cache roots first. Keep package install, probe
source, and manifests isolated under this sprint's `spike/`; keep durable
evidence outside ignored `artifacts/`.

Do not install `numpy-ts` into the repository root, `desktop-app/`, or
`vscode-extension/`. The version `1.8.0` in the master plan is a research
baseline, not a fixed approval: recheck the latest stable release and record
the exact pin before installing it in the spike. Do not download or replace
Node 22.23.2; if the previously used S148 runtime is unavailable, mark the
Node row BLOCKED.

## Builder Work

1. Establish authorization, branch/commit/worktree and output/cache
   inventories. Read the S152 follow-up and preserve every result by its
   actual run:
   - Root initial 834/9; later authorized follow-up 844/0.
   - Desktop initial `AMX3002` and Windows UI-runner startup failure; later
     desktop 9/0 and RPC contract pass. No new UI-runner result is implied.
   - VS Code 31/1 at EBUSY; preserve S151's separate 32/0.
   - S152 direct Node 22.23.2 handshake PASS; Builder visual UI rows remain
     NOT RUN/BLOCKED despite the separate Product Owner report.
2. Verify the latest stable registry version and package provenance. Install
   the exact version only in `spike/`, record integrity/license/engines/
   exports/dependencies, and inspect its actual published API.
3. Generate `api-inventory.csv` so every callable export and ndarray method
   is listed, including explicit include/exclude rationale and exact source
   references. Do not rely only on a summary count or API marketing page.
4. Write `numerical-contract.md` with operation-level shape, broadcasting,
   dtype, Measurement/display-unit, random, mutation, output, and error rules.
   Mark unresolved semantics as open; do not invent behavior to force a GO.
5. Implement only isolated spike probes for `an.linalg.inv`, nested-list
   conversion, a Measurement-aware operation, a seeded Generator operation,
   a method-only ndarray wrapper, and one transpiled call through the
   existing runtime builtin boundary. The last item does not authorize edits
   to the production grammar/emitter.
6. Directly qualify root Bun, Node 22.23.2, a VS Code-style Node 22 CommonJS
   bundle, a desktop Bun worker, and a browser/Vite bundle. Exercise package
   imports and WASM initialization. Inspect bundle metadata for duplicate
   package instances and record raw/compressed size and hash. A bundle build
   is not a host-runtime PASS; run the built probes on their actual target.
7. Run the existing baseline commands below only after authorization. Record
   each result, CWD, runtime, raw first failure, and authorized retry
   separately. Do not repair or relabel historical failures.
8. Submit `builder-evidence.md` and S153-specific planning-ledger updates
   where warranted. State GO/CONDITIONAL/NO-GO against the written gate;
   Product Owner decision is separate. No production integration occurs in
   Sprint 153.

## Verification Commands

Run only after separate authorization. First run the registry metadata
command and substitute the verified exact version when creating the isolated
spike package. The spike scripts listed below are deliverables the Builder
must create; their command names and output contracts are part of this
handoff.

- Registry metadata, from repository root:
  `npm view numpy-ts@latest version license engines exports repository dist.integrity dist.unpackedSize deprecated --json`
- After `spike/package.json` names the exact verified release, from
  `planning/sprints/0153-v27-numpy-ts-qualification/spike/`:
  `bun install` (create the isolated lockfile), then
  `bun install --frozen-lockfile` (verify the reproducible install).
- From the same `spike/` directory:
  `bun run inventory`
  `bun run contract`
  `bun run probe:bun`
  `bun run bundle:vscode-node22`
  `bun run bundle:desktop-worker`
  `bun run bundle:browser`
  `bun run probe:browser`
- From repository root, run the existing S152 Node 22.23.2 executable and
  generated server-style probe; record the executable path and version:
  `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe --version`
  `& .\planning\sprints\0148-v26-langium-ast-complete-document-facade\spike\.runtime\node-v22.23.2-win-x64\node.exe .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\vscode-node22\probe.cjs`
- From repository root, execute the desktop worker bundle with Bun:
  `bun .\planning\sprints\0153-v27-numpy-ts-qualification\artifacts\desktop-worker\probe.js`
- From repository root: `bun test`; `bun run build`.
- From `desktop-app/`: `bun run typecheck`; `bun run test`;
  `bun run test:ui`; `bun run build:web`.
- From `vscode-extension/`: `bun run compile`; `bun run compile-tests`;
  `bun run bundle-tests`; `bun run test`.
- From repository root, after authorized work: `git diff --check`.

The spike's `bundle:browser` command must build the browser-targeted Vite
probe; `probe:browser` must execute it in an actual browser, not merely
inspect a successful build. If the browser/runtime cannot be exercised
without an unapproved download or environment change, mark it BLOCKED/NOT
RUN, record the missing prerequisite, and do not recommend unconditional
GO. Likewise, only the exact Node 22.23.2 executable qualifies the Node
rows; Node 24, Bun, and a `node22` compile target are not substitutes.
