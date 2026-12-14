# Sprint 148 Acceptance Criteria

Sprint 148 is complete when the selected framework is directly qualified on
its supported runtime and the Langium parser/facade preserves existing
complete-document behavior without changing public contracts or test files.

## Runtime and Dependency Gate

- Before production dependency/source edits, the isolated Langium 4.4.2 /
  Typir-Langium 0.3.4 probe executes successfully on Node `22.23.2`; exact
  `node --version`, package engine values, command, CWD, and raw result are
  recorded.
- Official evidence identifies the minimum supported VS Code release and
  confirms its Extension Host Node runtime is within
  `^22.23.2 || ^24.15.0 || >=26`. The existing test harness's pinned 1.143.1
  host runtime is recorded without changing the runner or test files.
- If either runtime check is unavailable/incompatible, production integration
  is not started; S148 is reported BLOCKED with the missing prerequisite.
- After the gate passes, the root dependency graph uses Langium 4.4.2,
  Langium CLI 4.4.1, and Typir-Langium 0.3.4 with one Langium copy and no
  unnecessary duplicate framework installs.

## Parser and Compatibility

- The generated Langium grammar/parser covers the current executable AMX
  statements and expressions in the agreed S148 scope and is generated
  reproducibly.
- `parseDocument` and `parseDocumentText` continue to accept complete
  documents and return the existing public `OpenAmxDocument`/AST shapes.
- YAML front matter, Markdown narrative, ordinary fences, exact `amx` fences,
  and `ts` blocks retain current behavior. Only executable AMX block contents
  are parsed by Langium; TypeScript blocks remain opaque to the AMX parser.
- Multiple executable blocks, LF/CRLF, front matter offsets, block-relative
  ranges, and original-document source locations map correctly.
- Existing parse diagnostics, error codes/messages, file identity, source
  ordering, and parse recovery remain compatible. No generated Langium node
  leaks into the public AST/API.
- Checker and evaluator entry points/results remain compatible and continue
  using their existing implementations. No type-analysis, linking, runtime,
  or editor-provider migration is claimed.

## Runtime and Verification

- VS Code bundle output targets Node 22. The declared minimum VS Code engine
  is evidence-based and its Extension Host meets the selected Langium Node
  range; Node 18 is no longer claimed as supported.
- Existing root tests/build, desktop typecheck/test/web build, and VS Code
  tests/compile run unchanged. Record the S147 root baseline of 833 passing,
  10 failing and classify any changed failures explicitly; no test files are
  changed.
- Bun root behavior, desktop worker/web bundling, and VS Code Extension Host
  behavior are each classified using direct evidence. A successful compile
  is not reported as runtime proof.
- Builder evidence records exact commands, CWDs, versions, package graph,
  outputs, first failures/retries, inherited residuals, and final worktree
  boundaries. `git diff --check` passes.

## Scope and Handoff

- Production edits remain within the owned files and generated language
  outputs listed in `blueprint.md`; no test file changes occur.
- S147's plan correction is reflected: OpenAMX retains outer-document
  framing, while Langium owns executable AMX block parsing behind the facade.
- S149/S150/S151 responsibilities remain deferred. No release or platform
  certification authority is inferred from this sprint.