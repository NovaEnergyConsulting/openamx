# Sprint 139 Verification Plan

## Status and Authorization

Architect-prepared candidate. This packet is planning only and does not
authorize source changes, verification, package builds, or sprint
disposition. Obtain separate exact Product Owner authorization for the
baseline, allowed paths, commands, artifact roots, preservation, retry policy,
and closeout process.

## Baseline and Preservation

- Record branch/commit, `git status --short --untracked-files=all`, Bun and
  TypeScript versions, package state, and any authorized host/architecture.
- Preserve all unrelated dirty files and accepted S133-S138 evidence. Do not
  write to prior sprint artifacts, generated examples, desktop/extension
  bundles, or release outputs.
- Use a unique Sprint 139 evidence root after authorization. Record raw
  outputs and each retry chronologically; retain the initial failure.
- No public network, release, publication, deployment, distribution, or
  platform-certification work is authorized.

## Focused Root Checks

Run only after authorization. From the repository root, the initial focused
test candidate is:

```powershell
bun test tests/parser.test.ts tests/functionBodyTypeChecking.test.ts tests/listSemantics.test.ts tests/isTypeChecking.test.ts tests/evaluator.test.ts
```

Add the nearest existing imported-module test if enum identity crosses that
module boundary. Inspect `package.json` and use the narrowest non-emitting
typecheck available. Run `bun run build` only if it is required, explicitly
authorized, and its output can be isolated from existing user data. Finish
with:

```powershell
git diff --check
git status --short --untracked-files=all
```

Do not run the full root suite as a substitute for the focused acceptance
matrix; integrated V0.23 verification is Sprint 143 scope.

## Scenario Matrix

1. Check enum static identity across function arguments and returns,
   assignment, records, lists, nullable values, conditional merges, and
   imported declarations. Exercise string and numeric enums.
2. Use two distinct enum declarations with the same primitive member value.
   Verify static type incompatibility while preserving the existing runtime
   primitive and membership behavior.
3. Verify `DateTimeUnit` is present in both checker and runtime environments,
   has exactly six members, retains enum type statically, and exposes the
   specified primitive string labels at runtime. Do not test APIs assigned
   to Sprint 140 as if they were implemented.
4. Parse `5im`, `2 + 3im`, and unary signs. Assert AST kinds, source spans,
   source order, and existing expression precedence. Verify standalone `im`
   remains an identifier and malformed suffix cases fail clearly.
5. Check Complex static inference and the operator matrix in
   `foundation-contract.md`, including invalid ordering and Complex-valued
   exponent expressions. Ensure runtime evaluation is not claimed or used
   as evidence for S139.
6. Run existing parser, enum/function, collection, module, and runtime
   regression coverage. Confirm no DateTime offset requirement or unrelated
   V0.22 behavior changed.

## Evidence and Stop Rules

- Record every criterion as PASS, FAIL, BLOCKED, or NOT RUN with direct
  evidence. Include command, CWD, environment, tool versions, changed paths,
  raw failure/retry history, and remaining limitations.
- Stop if supporting the new AST requires Complex evaluation, if enum
  compatibility requires runtime tagging, if existing identifier/Number
  behavior must be broadened, or if a confirmed product contract must change.
- Stop on writes outside the authorized paths or to historical artifacts;
  preserve and report the incident rather than restoring files without
  explicit authorization.
- Submit a Builder recommendation and wait for separate Product Owner
  disposition. Do not infer V0.23 completion or release authority.