# Sprint 0158 Blueprint: V0.27 Integrated Acceptance and Closeout

## Approach

### 1. Establish authority, baseline, and safe roots

- Read this sprint pack, the S152 and S153 evidence, S155-S157 closeout
  evidence, and the current planning ledgers. Treat the V0.27 master plan as
  the scope authority.
- Record branch, commit, clean/dirty worktree, Windows version, Bun and Node
  versions, package versions, and all pre-run output/cache/temp inventories.
  Do not assume historical inventory counts still match the current machine.
- Obtain explicit authorization for the command matrix, direct runtime
  probes, and their output/cache/temp roots. Do not install packages, access
  the registry, download runtimes, or modify prior sprint evidence.
- Record the protected diagram output's size and hashes before builds.

### 2. Verify current root implementation

- Run the existing language generation and native catalog check. If language
  generation changes tracked sources, stop and report rather than keeping or
  reverting those edits.
- Run the root build before focused generated-code checks so tests resolve
  the current `dist` declarations. Verify the diagram output after the build.
- Run the focused native runtime/transpiler/example tests, the V27 master
  focused root selection, and the full root suite. Record each test count and
  expectations from raw output.
- Verify the documented example and help references through existing tests
  and inspect the current desktop help content and VS Code documentation.
  Do not add tests or patch documentation during this acceptance sprint.

### 3. Exercise supported runtime rows

- Run `scripts/smoke-native-api-node.mjs` once under Bun and once under the
  existing Node 22.23.2 executable after the root build. Record exact
  runtime versions and numeric, Measurement, Complex, and seeded-random
  outcomes.
- Compile the current VS Code bundle, then run the existing S152 bounded
  Node 22 LSP handshake against `vscode-extension/dist/server.js`. Run the
  S153 prebuilt Node 22 package probe and desktop-worker probe only as
  read-only replays; do not rebuild or overwrite their old artifacts.
- From `desktop-app/`, run the direct Bun worker test file, the existing
  desktop test command, web build, and one `test:ui` attempt. The current
  browser row passes only with direct browser execution; a build alone does
  not pass it.
- Keep S153's earlier direct browser-package qualification as historical
  evidence. Do not run its `probe:browser` script in place: it writes a
  profile and result files into S153's artifact tree. If current browser UI
  startup is blocked, report that precise S158 row as BLOCKED without
  changing the old probe or runner.
- Do not create a fresh CLI transpile output. The S157 AMX6001 refusal is a
  retained residual and is not a S158 verification gap.

### 4. Verify both editor surfaces and compare baselines

- Run the current desktop typecheck/tests/web build and VS Code compile/host
  test unchanged from their package scripts. Preserve the S156/S157 EBUSY
  outcomes and desktop startup failure as separate historical results.
- Compare current raw outcomes with S152's original and follow-up evidence
  and S157's latest evidence. Explain changed test sets or commands; do not
  describe different totals as a regression or pass without equivalent
  coverage.
- Verify the catalog check covers the accepted inventory and that editor
  help/spec/example references remain present. Distinguish service, worker,
  host, and browser UI evidence.

### 5. Close out without expanding scope

- Check for separate S155 `an.allclose` correction authorization and closeout
  evidence. If absent, mark the correction NOT RUN/ATTENTION and preserve the
  known limitation; do not change the S155 runtime or test the known failing
  call form merely to create a new failure.
- Do not investigate, retry, or repair EBUSY or the desktop Playwright
  startup issue. Preserve raw first failures and classify each row.
- Record post-run inventories, protected diagram hashes, exact changed
  files, all matrix rows, residual owners, and a Builder closeout
  recommendation. Product Owner disposition is separate; no release or
  platform authority follows.

## Ownership and Boundaries

- Builder-owned: this sprint's `builder-evidence.md`, approved S158-only
  evidence artifacts/inventories, and S158-specific planning state,
  decisions, and questions entries.
- Not owned: any source, test, script, application, configuration, generated
  source, package manifest/lockfile, prior sprint evidence/artifacts, or
  `planning/STATUS.json` beyond its normal lifecycle marker.
- No runner investigation, retries to force green, new CLI output path,
  output/cache cleanup, or restoration is allowed.

## Stop Conditions

- Stop before command execution until the exact command/surface/output
  authorization is granted.
- Stop on any unexpected tracked source change, generated diagram mismatch,
  unapproved cache/temp/output write, network/dependency activity, or need
  for source/test changes.
- If Node 22.23.2 or a direct runtime prerequisite is absent, mark that row
  BLOCKED; do not download or substitute another host.
- If browser tests fail before assertions/startup, preserve the raw failure
  and classify the row BLOCKED. Do not repair or retry.
