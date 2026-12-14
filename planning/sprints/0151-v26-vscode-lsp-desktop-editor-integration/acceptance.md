# Sprint 151 Acceptance Criteria

Sprint 151 is complete when VS Code uses a real Langium LSP path and desktop
provides equivalent language capabilities over its existing RPC/CodeMirror
transport, while existing behavior, source coordinates, freshness, and
workspace containment remain intact. S152 integrated parity remains separate.

## Runtime and LSP Architecture

- VS Code extension starts and stops a real Langium Language Client/Server
  using the selected Langium 4.4.2 stack and a compatible client package.
  The server/client bundles run at the supported Node 22 floor and the
  directly tested VS Code `^1.143.1` host. Record exact package versions,
  licenses, Node/VS Code runtime, and build outputs; do not claim an earlier
  historical VS Code runtime floor.
- Existing extension activation, language registration, settings, and
  project/workspace behavior remain valid. Text synchronization is
  version-aware; cancellation and stale document versions do not publish
  diagnostics, tokens, hints, symbols, or edits.
- Shared services and RPC payloads do not expose Langium generated AST,
  LangiumDocument, Typir internals, or S150's private runtime-model registry.
  Desktop remains on its current typed RPC; no desktop LSP transport exists.

## Existing Capability Parity

- Diagnostics preserve AMX code/message, file identity, severity, and
  original-document range for current and imported modules.
- Completion works in valid/incomplete AMX contexts and is withheld in
  Markdown, ordinary code fences, and TypeScript fences.
- Formatting changes only executable AMX content and preserves CRLF/LF,
  front matter, narrative, and TS blocks. Quick fixes are revision-safe.
- Hover, definition/navigation, document symbols/outline, references, and
  rename retain current behavior across reachable modules and open-buffer
  overlays; unsafe/conflicting rename remains rejected.

## New Feature Contracts

- Signature help covers built-in, local, and imported functions and updates
  the active parameter across commas/nested calls, including incomplete
  calls. Non-call contexts provide no stale signature.
- Semantic tokens classify AMX code only and use original-document
  coordinates. Narrative Markdown and `ts` fence syntax remain host-owned.
- Inlay hints appear only for unannotated `let` declarations with a supported
  S149 inferred type. Explicitly annotated or unsupported/ambiguous bindings
  do not receive redundant or guessed hints.
- Workspace symbols are limited to the current VS Code workspace folder(s)
  or desktop project. Current open-buffer text wins over disk text; hidden,
  ignored, symlinked, outside-root, and otherwise unadmitted files are not
  exposed. Results are bounded and path-safe.
- Folding covers AMX declarations and nested AMX blocks at original source
  positions. Markdown folding remains host behavior; TS fences are not claimed
  as AMX folding ranges.
- Desktop parity uses the existing RPC/CodeMirror path. Requests and replies
  carry revision/project-generation or equivalent identity; stale responses
  are discarded. Semantic token, hint, fold, signature, and workspace-symbol
  DTOs are bounded and framework-neutral.

## Manual Acceptance Matrix

Builder records a separate status and evidence for each client and row in
`builder-evidence.md`:

| Capability | Direct acceptance |
| --- | --- |
| Existing diagnostics | Valid, malformed, type-invalid, imported source; stable diagnostics and original coordinates. |
| Existing completion | Valid and incomplete AMX; no AMX results in Markdown/ordinary/TS fences. |
| Existing formatting and quick fixes | Preserve non-AMX text and line endings; fixes reject stale revisions. |
| Existing hover, definition, symbols | Local/imported declarations navigate and outline correctly. |
| Existing references and rename | Reachable graph references include declarations as configured; unsafe/conflicting rename is rejected. |
| Signature help | Built-in/local/imported signatures, active parameter, nested/incomplete calls. |
| Semantic tokens | Correct AMX-only token classes and offsets; Markdown/TS tokenization unchanged. |
| Inlay hints | Inferred types only on supported unannotated `let`; no fabricated hints. |
| Workspace symbols | Current workspace/project only, open-buffer precedence, bounded results, no path disclosure. |
| Folding | AMX declarations/nested blocks; no Markdown or TS ranges captured. |
| Freshness/cancellation | Edit or switch project during request; stale replies are not applied. |
| Desktop RPC parity | Each existing/new capability works through the current RPC with revision/project-generation checks and framework-neutral DTOs; no LSP transport is added. |

Each matrix row is PASS, FAIL, BLOCKED, or NOT RUN for VS Code and desktop.
Where desktop native/manual access or a supported browser path is unavailable,
record the missing prerequisite rather than inferring a pass from RPC/build
evidence.

## Automated Verification and Residuals

- Run existing root/desktop/VS Code checks unchanged. No test files are added,
  edited, removed, or weakened. The documented manual matrix covers new LSP
  behavior because automated regression test changes are prohibited.
- Compare root `bun test` with S150's 834 passing / 9 inherited failures.
  Preserve the inherited desktop V0.12 RPC `AMX3002`, Windows UI server
  startup failure, and VS Code 31/1 EBUSY cleanup failure; classify any new
  result separately and do not claim inherited failures are passes.
- Preserve S150's 23 missing VS Code host-cache entries and all observed
  output/cache deltas. Do not clean/restore them. Record a fresh S151
  pre-run inventory before any write-capable verification.
- Record exact commands/CWDs, runtime and package versions, test host, manual
  matrix statuses, all first failures/uncapped retries, dependency licenses,
  output/cache deltas, and final file list. `git diff --check` passes.
- No release, publication, deployment, distribution, certification, or
  platform-wide claim follows from this sprint.