# Sprint 147 Acceptance Criteria

Sprint 147 is complete when the feasibility gate is evidence-backed and its
remaining decisions are explicit. It is not complete by documentation review
alone.

## Package and API Qualification

- Exact Langium, Langium CLI, and Typir-Langium versions are recorded with
  license, peer/dependency ranges, Node/Bun support evidence, official sources,
  and a clear compatibility conclusion.
- The isolated prototype generates a Langium parser and exercises the actual
  Typir-Langium integration API for representative inference/assignability.
- Prototype evidence covers complete-document framing, `amx`/`ts`/ordinary
  fences, front matter/narrative separation, LF/CRLF source coordinates, and
  the agreed representative expression ASTs, including right-associative
  exponentiation.
- Every current pipeline/editor responsibility is classified in a matrix;
  unresolved rows have a named question or explicit reason. The compatibility
  facade contract covers existing public APIs/AST, diagnostics and locations,
  source ranges, checker/module results, and evaluator access.

## Runtime and Build Boundaries

- Candidate-package results are directly demonstrated by the isolated Bun
  runtime/worker-target probe and Node 18 CommonJS bundle/runtime probe, or
  explicitly marked BLOCKED/NOT RUN with the missing prerequisite. A passing
  repository baseline is not presented as candidate-package qualification.
- The authorized root build/tests, desktop typecheck/web build, and current
  VS Code compile baseline are recorded with exact commands and CWDs. Desktop
  renderer/service boundaries remain consistent with existing RPC.
- Each required check is classified PASS, FAIL, BLOCKED, or NOT RUN. Failures,
  retries, host/tool versions, package provenance, and generated outputs are
  retained in `builder-evidence.md`.

## Scope and Handoff

- No production source/app file, test file, production package manifest, or
  production lockfile is changed. All spike files/outputs stay under this
  sprint's `spike/` directory.
- Sprint 146's graph decision, RPC-contract failure, and unrun matrix/platform
  residuals remain unchanged. `planning/STATUS.json` and prior sprint packets
  remain untouched.
- `planning/state.md` and `planning/decisions.md` record the S147 outcome;
  `planning/questions.md` records only unresolved Product Owner decisions.
- The Builder recommends a concrete S148 entry path, or requests a Product
  Owner decision if the gate fails. No S148 implementation, release, or
  platform-certification authority is implied.