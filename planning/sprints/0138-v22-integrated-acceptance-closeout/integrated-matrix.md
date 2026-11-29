# Sprint 138 Integrated Acceptance Matrix

## Status

Candidate test matrix for the separately authorized S138 run. The matrix
validates accepted S133-S137 behavior; it does not authorize implementation,
artifact mutation, release activity, or platform claims.

## Language and Runtime

| Area | Positive evidence | Negative/failure evidence | Cross-surface oracle |
| --- | --- | --- | --- |
| Fence and AST | Exact lowercase backtick `ts`, raw body and locations | Case/alias/tilde/extra-token fences inert; unclosed exact fence errors | Parser tests and example 17 parse |
| Static analysis | Prior AMX/input/import/TS bindings and supported mappings | Future name, collision, unsupported output/import/async rejected | Same code/file/line/column in core, CLI, desktop and extension |
| Static preflight | Entire valid document checks before execution | Later static error prevents earlier AMX side effect | Core/CLI and desktop job sentinel |
| Runtime bridge | Source-ordered reads, outputs, mutable updates | Invalid scalar/list/record/enum/DateTime crossing rejected | Core evaluator and CLI/job fixture results |
| Runtime failure | First failing TS block reported | Later AMX/TS blocks do not execute; earlier effects not rolled back | Core, CLI, desktop worker; report wrappers preserve original cause |
| Generated graph | Example and mixed graph compile and match core results | Unsafe cast/runtime-validation mismatches probed | Strict TS compile plus separate generated execution harness |
| Non-execution | Graph analysis/emission leaves sentinel unchanged | No implicit `run` from transpile/API/CLI/desktop graph export | Sentinel checked before separate explicit execution |

## Surface and Packaging Matrix

| Surface | Required evidence | Residual distinction |
| --- | --- | --- |
| Core API | `loadEntryModule` results/errors on fixtures and example 17 | API tests are not CLI packaging evidence |
| CLI | Run, render, PDF/DOCX and named-data routes | Isolated compiled CLI is not a published install |
| Desktop worker | Actual job protocol run/preview/HTML/PDF/DOCX/data operations | Worker bundle is not outer Electrobun app evidence |
| Outer desktop app | Build/run if separately authorized in isolated outputs | Otherwise retain S135/S136 residual; do not infer from worker |
| VS Code extension | Extension Host diagnostics, multi-file ownership, example 17, no execution | Node extension host never executes TS |
| VSIX | Isolated package contains/resolves TypeScript and extension entry | Package inspection is not marketplace/distribution evidence |
| Runtime versions | Root Bun 1.4.5 and Hutch-managed Bun 1.4.4 as available | Earlier versions and other OS/architectures remain unverified unless directly tested |

## S137 Residual Probes

- Open example 17 in the configured Extension Development Host and capture
  actual OpenAMX diagnostics. Determine whether `adjusted` is reported as an
  error by the extension or only by the editor's inferred TypeScript/AMX
  diagnostics view. Do not change example/source to silence tooling noise
  without an independently reproduced product defect.
- Execute generated fixtures with unsafe/cast values and compare acceptance
  or rejection with the S135 core bridge. Include finite-number, scalar,
  nullable, nested array, exact record fields, enum member, and DateTime
  reassignment cases as supported by the ratified contract.
- Report each parity case separately. A failure is an acceptance finding, not
  permission to broaden S138 into an unapproved implementation sprint.
