# Sprint 135 Blueprint: V0.22 Bun TypeScript Runtime Bridge

## Approach

1. Confirm the accepted S134 closeout and obtain exact S135 implementation
   authorization. Capture the source baseline, current dirty state, file
   allowlist, evidence root, command matrix, and retry/stop policy.
2. Read the ratified S134 mapping and S135 `runtime-bridge-contract.md`.
   Preserve the root production TypeScript `5.9.3` decision. Establish the
   actual Bun API and minimum version before making any engine/package change.
3. Design an internal `TypeScriptBlockRuntimePlan` from the source-ordered
   analyzer. It should carry each block's visible binding names/types and
   mutability, supported output definitions, enum objects/declarations,
   and original source locations without changing public module exports.
4. Ensure the checker exposes one detailed internal result to both
   `evaluateDocument` and existing module consumers. Avoid calling the full
   TypeScript compiler twice or re-running AMX checks just to recover the
   runtime plan. Keep public `checkDocument` compatibility where practical.
5. Add a narrow shared runtime validator for supported AMX values, reusing the
   existing validator in `evaluateExpression.ts` rather than implementing a
   second divergent record/array/DateTime validator. Include exact-value and
   recursive collection checks, enum member membership, and read-only enum
   runtime objects.
6. After the full document passes static checking, synchronously lower every
   TS body with the tested Bun transpiler before evaluating any node. Do not
   execute generated JavaScript during this preparation phase.
7. Walk nodes in source order. Evaluate AMX nodes as today; at TS nodes,
   provide only visible values through the explicit bridge, execute the
   transformed body synchronously, validate output and changed binding values,
   then publish them for later nodes. No import resolver or async path is
   introduced.
8. Replace the S134 `AMX3022` guard only after the bridge path is complete.
   Map transpilation/execution/validation errors to the raw TS body/source;
   stop at first runtime failure and preserve earlier side effects.
9. Add focused evaluator tests and actual CLI/desktop worker compatibility
   checks. Record Bun/compiler versions, package contents, exact commands,
   raw failures/retries, and per-host residuals.

## Runtime Plan Minimum Fields

- Document node index and source/body locations.
- Visible bindings at this node, each with CheckedType and immutable/mutable
  status plus origin (AMX, input/import, TS `const`, TS `let`).
- Supported TS outputs with name, CheckedType, mutability, declaration source.
- Named record declarations and resolved enum declarations/values needed by
  runtime validation and bridge-provided enum objects.
- A stable internal reference to precompiled/transpiled code, without
  evaluating it during static analysis or transpilation.

## Verification Matrix

| Area | Proof | Limitation |
| --- | --- | --- |
| Static preflight | Full-document error prevents all AMX/TS execution | No rollback claim for runtime effects |
| Bridge flow | AMX-to-TS reads, TS outputs to AMX, later TS visibility | Only approved type subset |
| Mutation | Mutable assignments/lists work; inputs/imports/const protected | Trusted code can use host/cast escape hatches; no sandbox |
| Runtime validation | Invalid casted values and recursive values fail at source | Record/enum runtime representation remains ordinary AMX data |
| Failure handling | Error stops later blocks and maps to TS source | Prior effects are not rolled back |
| Toolchain | Minimum Bun API and production TS in CLI/desktop worker proven | Only exercised host targets are evidenced |

## Stop Conditions

- Stop if Bun's available synchronous API cannot execute the accepted TS
  subset or map failures without adding module resolution/async semantics.
- Stop if the internal runtime plan requires a breaking public module contract
  or broad evaluator rewrite; request amendment before expanding scope.
- Stop if the minimum Bun requirement cannot be supported by the authorized
  desktop runtime/package or if TypeScript is absent from the packaged worker.
- Stop if runtime representation changes require hidden record/enum tags,
  serialization changes, or altered AMX import/input contracts not approved
  by the Product Owner.
- Stop on external network access, release-output mutation, sandbox claims,
  or any out-of-allowlist change.
