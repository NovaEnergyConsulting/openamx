# Sprint 0158 Acceptance Criteria

Sprint 158 is complete when the Builder records a direct, evidence-backed
integrated status matrix for the V0.27 surfaces and submits a closeout
recommendation for separate Product Owner disposition. No release or
platform-readiness claim follows.

## Integrated Root Behavior

- The native API catalog check passes against the accepted inventory, or its
  exact failure is preserved and classified.
- Root build, focused tests, and full `bun test` results are recorded with
  CWD, runtime/version, test arithmetic, expectation counts, and first
  failure details.
- Interpreter and transpiler coverage includes the S157 numerical example,
  scalar/list and nested-list results, Measurement normalization/units,
  Complex values, dtype/result categories, explicit seeded randomness,
  imported/local functions, list copy/mutation behavior, serialization,
  and stable diagnostic code/source locations.
- Current results are compared to both S152's original and follow-up root
  runs and S157's final root suite. Distinct test-set sizes and historical
  failures remain clearly separated.
- Language generation, build, and test commands do not result in unapproved
  source changes. The protected diagram bundle remains at the accepted S155
  hash/size and has no `numpy-ts` dependency.

## Runtime and Bundle Matrix

The Builder evidence assigns each row PASS, FAIL, BLOCKED, or NOT RUN and
includes the exact runtime version, command, CWD, raw result, and evidence
location:

- Root Bun direct native smoke (`scripts/smoke-native-api-node.mjs`) passes
  for its documented numeric, Measurement, Complex FFT, and seeded Generator
  outcomes.
- Direct Node 22.23.2 native smoke passes using the existing S148 executable;
  a Node 24 result or Node 22 compile target is not a substitute.
- The current VS Code Node 22 server bundle completes the bounded S152 LSP
  initialize/shutdown/exit probe. The existing S153 Node 22 package probe is
  reported as a separate read-only package qualification row.
- The desktop Bun worker row has direct execution evidence from the existing
  S153 worker probe and the current desktop worker tests; package-level and
  application-level evidence are not conflated.
- The current desktop browser row has a direct `test:ui` result in addition
  to the Vite build. If Playwright fails before tests start, classify the
  row BLOCKED with the exact startup failure. Do not claim a browser pass
  from the build or from S153's historical package-browser probe.
- No prior S153/S152 output or evidence is overwritten. No dependency
  install, network access, runtime download, or runtime substitution occurs.

## Desktop and VS Code Surfaces

- Desktop `typecheck`, `test`, direct Bun worker tests, `build:web`, and one
  `test:ui` attempt are reported separately, with exact CWDs and counts.
- VS Code compile and host-test outcomes are reported separately. The host
  suite runs once; EBUSY cleanup is preserved and not retried or repaired.
- Editor help/spec/example links and the shared catalog behavior are
  confirmed on both surfaces. Service/RPC and Extension Host results do not
  imply visual UI acceptance.
- Any direct visual or native UI observation is labeled separately; no
  visual acceptance is inferred from builds or automated service tests.

## Residuals and Closeout

- Compare S152 root 834/9 original and 844/0 follow-up separately from S157
  root 875/0. Preserve S152 desktop `AMX3002` and later 9/0 separately from
  S157's 9/0; preserve all S152/S156/S157 VS Code EBUSY runs distinctly.
- The S156 desktop Playwright startup residual remains historical; S158's
  own `test:ui` result is independently classified.
- Verify `an.allclose` only if a separately authorized and completed S155
  correction is present with evidence. Otherwise retain the known
  omitted-tolerance issue as ATTENTION/NOT RUN and make no pass claim.
- Retain S157's existing-target CLI AMX6001 refusal as a residual. Do not
  rerun the file-writing command, choose a fresh path, or claim CLI file
  emission was verified.
- Record pre/post inventories for all authorized output/cache/temp roots,
  exact changed files, residual owners, first failures, and `git diff
  --check`. Do not clean or restore any output.
- The Builder submits a closeout recommendation. Product Owner acceptance
  remains separate; no release, publication, deployment, distribution,
  certification, or broader platform support is authorized.
