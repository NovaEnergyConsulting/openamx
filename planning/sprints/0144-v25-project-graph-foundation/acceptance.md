# Sprint 144 Acceptance Criteria

Sprint 144 is complete when the graph contract, bounded service/RPC behavior,
and project settings persistence needed by Sprint 145 have direct evidence;
Vue Flow qualification and blockers are accurately recorded; and the Builder
submits a separate closeout recommendation. Sprint 144 does not deliver the
graph UI or close V0.25.

## Authority and Preservation

- The accepted S143 closeout remains the Sprint 144 numbering baseline.
- Separate exact Product Owner authorization covers implementation,
  verification, dependency/network/cache actions, output roots, and
  closeout procedure.
- Initial worktree/tool/host state and all S144 write destinations are
  recorded. User changes, build outputs, caches, prior evidence, and
  historical residuals are preserved.
- No release/version/publication/deployment/distribution/platform-
  certification authority is inferred.

## Nodes and Content

- `getProjectGraph` returns a node for every file returned by the existing
  project listing, preserving all current `ProjectFileKind` values and
  excluding hidden, ignored, symlinked, and outside-root paths.
- Every project file node remains present if its content is malformed,
  unreadable, unsupported, or too large for safe display.
- AMX nodes show the first H1 title and an opening-text snippet capped at 240
  Unicode code points, with `...` appended only when truncated. Readable
  non-AMX text may show a safe snippet; generated/binary kinds show filename
  and kind only.
- Node IDs are deterministic and independent of file contents. Output is
  stably ordered for equivalent project snapshots.

## Relationships and Endpoints

- Import edges point from importer to imported AMX file.
- Data-input edges point from a validated project-mapped, listed data file to
  its consuming AMX file.
- Local/private and per-run mappings use labeled endpoint nodes, including
  when their path resolves inside the project. No private or absolute path is
  serialized.
- Data outputs and exports point from the AMX file to a named endpoint when
  no concrete listed project-file target is statically established.
- Relationship types and labels identify the import/input/output/export and
  relevant declared name. Endpoint IDs remain stable without encoding private
  paths.

## Static Analysis, Freshness, and Failures

- Open-tab text overrides disk text only for that tab; unopened project files
  use disk text.
- Graph discovery uses static parsing, module analysis, and configuration
  inspection only. No AMX evaluation, TypeScript execution, or mapped-data
  loading occurs.
- Malformed documents, missing imports, and cyclic/unresolvable imports keep
  their file nodes, omit affected import edges, and yield path-specific issues
  without blocking unrelated graph content.
- Project inventory overflow at the existing 5,000-file/folder bounds fails
  the graph request with an explicit limit result; there is no silent partial
  graph.
- The existing 101-reachable-module bound produces a per-document issue;
  unrelated graph content remains available.
- Limit errors are distinct from parse/import issues. Issue text and paths
  are bounded and do not expose absolute/local/private paths.
- Path containment, symlink exclusion, ignored/dot-file policy, and existing
  text bounds remain enforced.

## Settings and RPC

- `getProjectGraph` is a separate typed RPC; `listProjectFiles` retains its
  current response and behavior.
- Graph layout/viewport state is accepted only in the validated optional
  `graph` section of `.openamx/project.json`.
- Invalid graph state, unknown fields, and oversized state fail explicitly.
  Existing `inputs` and `report` data survive graph updates unchanged.
- Revision conflict detection and atomic writes remain in effect. Explorer
  size/collapse state is not stored in graph state.
- RPC payloads contain only project-relative file paths and safe labels; they
  do not include full file contents or absolute/private paths.

## Verification and Handoff

- Focused graph-service and configuration tests pass, RPC contract check
  passes, and desktop typecheck passes; otherwise every unavailable or failed
  gate is classified with direct evidence.
- Vue Flow license/notices, Vue compatibility, bundle behavior, accessibility,
  and styling qualification are recorded against an exact candidate/version.
  A failed or incomplete qualification remains a blocker; no substitute is
  chosen without Product Owner approval.
- Builder evidence includes exact commands/CWDs, host/tool versions,
  dependency/output provenance, first failures and retries, and
  `PASS`/`FAIL`/`BLOCKED`/`NOT RUN` for each criterion.
- Sprint 145 entry criteria and remaining integration risks are explicit.
  Builder recommendation and Product Owner disposition are recorded
  separately.
