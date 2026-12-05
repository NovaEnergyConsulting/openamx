# Sprint 144 Graph Contract: V0.25

## Status and Authority

This is the proposed service contract for Sprint 144, derived from the
confirmed requirements in [`requirements.md`](requirements.md) and the V0.25
master plan. It is not an implementation record. Keep Product Owner-confirmed
behavior separate from the technical shape recommendations below; obtain
approval for material contract changes before implementation.

## RPC Boundary

- Add a separate `getProjectGraph` request with no caller-supplied filesystem
  paths. Do not overload `listProjectFiles`.
- Return a typed `DesktopRPCResponse<ProjectGraph>`.
- Resolve the active project root inside the desktop service. Reject calls
  without an active project using the repository-standard explicit RPC error.
- Read one consistent request snapshot: open tabs provide current buffer text;
  unopened files use bounded disk reads. Do not execute AMX or TypeScript.
- Keep all file references project-relative. Never serialize absolute paths,
  private mapping values, or file contents beyond the approved display snippet.

## Proposed DTO Shape

The following TypeScript-like shape is a recommendation for implementation;
final naming may follow existing RPC conventions while retaining the
invariants.

```ts
interface ProjectGraph {
  nodes: ProjectGraphNode[];
  edges: ProjectGraphEdge[];
  issues: ProjectGraphIssue[];
}

type ProjectGraphNode = ProjectFileGraphNode | ProjectEndpointNode;

interface ProjectFileGraphNode {
  id: string;
  kind: "file";
  path: string;
  fileKind: ProjectFileKind;
  title: string;
  snippet?: string;
}

interface ProjectEndpointNode {
  id: string;
  kind: "endpoint";
  endpointKind: "input" | "output" | "export";
  label: string;
}

interface ProjectGraphEdge {
  id: string;
  source: string;
  target: string;
  relationship: "import" | "data-input" | "data-output" | "export";
  label: string;
}

interface ProjectGraphIssue {
  code: string;
  path: string;
  message: string;
}
```

Recommended invariant: IDs are deterministic for the same project-relative
file, endpoint identity, or relationship. File-node identity is independent
of content. Endpoint identity must not include a private/absolute input path.
Sort nodes, edges, and issues deterministically to make tests, persistence,
and future layout stable.

## Node Contract

- Enumerate through the existing project-file listing and preserve its
  `ProjectFileKind`: `amx`, `csv`, `json`, `css`, `html-output`, `pdf-output`,
  or `docx-output`.
- Keep a file node if its content is unreadable or AMX parsing fails. Use its
  filename and kind as the fallback and add a safe path-specific issue when
  analysis failed.
- AMX title is the first H1 title. The opening-text snippet is capped at 240
  Unicode code points; append the literal `...` if and only if source text was
  truncated. Keep the title and snippet separate.
- Other readable project text files may show a safe snippet. Generated or
  binary files show filename and kind only; do not decode or parse PDF/DOCX
  payloads for graph display.
- Use contained relative paths and existing ignored/dot-file/symlink rules.
  Do not add a second, broader project enumeration policy.

## Edge and Endpoint Contract

| Relationship | Direction | Target handling |
| --- | --- | --- |
| AMX import | Importer file -> imported AMX file | If unresolved, cyclic, malformed, hidden, outside-root, or symlinked, omit the affected import edge and report an issue for the affected path. |
| Data input | Resolved project CSV/JSON file -> consuming AMX file | Only a validated project-scope mapping resolving to a listed file targets a file node. Local/private, per-run, external, missing, invalid, and otherwise targetless mappings use a labeled input endpoint. |
| Data output | AMX file -> output endpoint | Use an endpoint when static metadata does not identify a concrete listed project-file target. Do not execute a document to discover output values. |
| Export | AMX file -> export endpoint | Use a named endpoint unless a concrete listed file target is statically established. Preserve the export name in a safe label. |

Labels must communicate the relationship and relevant declared input, output,
or export name. They must not reveal external/private paths. Endpoint nodes
represent relationships, not the contents of external files.

## Static Analysis and Failure Isolation

- Reuse `analyzeEditorModules` for AMX parsing, imports, exports, and type
  information where its contract fits. Use existing input/output declaration
  helpers rather than inventing a second AMX grammar.
- Inspect validated project configuration and available input mapping
  metadata only. Do not call runtime evaluation, load data sources, or infer
  computed values.
- A malformed AMX file, missing import, or cyclic/unresolvable import does not
  remove its file node or abort analysis of other files. Omit only affected
  import edges and return a bounded issue containing the project-relative path.
- Project-wide inventory overflow fails the request explicitly. Per-document
  module-analysis overflow is a path-specific issue, preserving other nodes
  and edges. These limit outcomes are not parse diagnostics and are never
  represented as a successful but silently truncated graph.
- Bound issue count/message/path lengths according to existing RPC diagnostic
  conventions. Do not expose absolute/local/private paths in messages.

## Settings Persistence Recommendation

Store graph-only view state in an optional `graph` property of
`.openamx/project.json`. Recommended minimal payload:

```json
{
  "graph": {
    "positions": {
      "stable-node-id": { "x": 0, "y": 0 }
    },
    "viewport": { "x": 0, "y": 0, "zoom": 1 }
  }
}
```

This is a proposed shape, not an additional user-confirmed requirement.
Validate exact keys and finite numeric coordinates; reject malformed values
explicitly. Apply sensible bounded counts/ranges in implementation tests so
settings cannot grow without bound. Keep configuration version 1 unless
compatibility analysis proves a version change is necessary. Preserve
`inputs`, `report`, revision conflict detection, and the existing atomic write
path. Node positions are keyed by stable node ID; explorer sizing/collapse
state is not stored here.

## Open Implementation Checks

- Confirm how `analyzeEditorModules` reports cycle and module-bound errors in
  the desktop service, and isolate those outcomes per document.
- Verify that RPC contract tests cover the discriminated node/edge payload and
  reject any accidental absolute-path or full-content field.
- Confirm settings validation remains strict for both absent and present
  `graph` properties, including unknown nested keys, invalid numbers, and
  excessive state.
- If Vue Flow qualification fails, stop and request a Product Owner decision
  before choosing or adding an alternative.
