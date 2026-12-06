# Sprint 146 Integrated Acceptance Matrix

## Status

Amended matrix for separately authorized integrated V0.25 acceptance.
S144 and S145 remain accepted at their recorded historical scopes. This
matrix applies the Product Owner's 2026-12-06 file-only graph amendment to
pending S146; it does not authorize source changes, package mutation, release
activity, or Product Owner closeout.

## Graph Model and Discovery

| Area | Required integrated evidence | Boundary/residual |
| --- | --- | --- |
| File nodes | Every listed project file kind is present with stable ID, safe path, title/snippet, and generated/binary fallback; every node is a file node | No endpoint or declaration node; hidden, ignored, symlinked, and outside-root files stay excluded |
| AMX snippets | First H1 title; opening snippet capped at 240 Unicode code points; `...` only when truncated; path scrubbing remains effective | Malformed/unreadable files remain as file nodes with bounded issues |
| Imports | Importer -> imported file, named labels, deterministic edge identity | Missing, invalid, cyclic, or unreadable imports omit affected edges and report path-specific issues |
| Inputs | A valid project-scope mapping to a listed CSV/JSON file uses that single ordinary file node -> consuming AMX; show its project-relative path and kind | No duplicate input-mapping node; local/private/per-run/outside-root/missing/invalid/unlisted mappings create no external file node or endpoint-only edge; no absolute/private paths or content |
| Outputs/exports | Exported declarations are implicit in file-to-file import edges; no export/output node or endpoint-only edge | Do not execute documents or load data; listed generated files remain ordinary file nodes |
| Freshness | Open tab text overrides disk for that tab; unopened files use disk | No cross-tab stale overlay or unrelated file mutation |
| Failure isolation | One bad AMX or mapping does not remove its file node or block unrelated graph content | Project inventory overflow is explicit request failure; 101-module overflow remains per-document issue |
| Safe bounds | Existing 5,000 file/folder and 101 module-analysis limits remain; issue/payload bounds hold | No successful silent truncation; no absolute/private paths or full document bodies in RPC output |

## Persistence and Workbench Integration

| Area | Required integrated evidence | Boundary/residual |
| --- | --- | --- |
| Graph state | Node positions and viewport survive Graph View re-entry and project restore | Respect max 10,000 positions, +/-1,000,000 coordinate/offset, zoom 0.1-4, and 2 MiB graph section |
| Existing settings | Graph updates preserve project `inputs` and `report`; revision conflict and atomic write behavior remain | Do not rewrite accepted S144 persistence evidence |
| Explorer session | Collapsed/expanded state persists per project and restores independently | State remains in existing session/recent-project mechanism, not graph settings |
| Initial layout | New/unpositioned nodes use deterministic project-path/folder grouping | No layout dependency added |
| Entry viewport | Active document is centered on entry; with no active document, fit the graph | Saved node positions are not discarded by centering or fitting |
| Pane composition | Graph replaces editor and active context/preview panes; explorer remains available | Graph and Project Files controls remain reachable when explorer is minimized |

## Navigation, Accessibility, and Documentation

| Area | Required integrated evidence | Boundary/residual |
| --- | --- | --- |
| Toggle | Graph toggle sits immediately left of Project Files and exposes accessible name/pressed state | No project means no graph mode |
| Editable activation | Click and Enter/Space on AMX/CSV/JSON/CSS activate the document and return to normal view | Existing unsaved-change and conflict flow remains authoritative |
| Generated outputs | HTML/PDF/DOCX use existing external-open behavior and graph remains active | No attempt to load generated/binary content in editor |
| File-only graph invariant | All graph nodes are listed project files; each edge source and target resolves to a file node; mapped input data files appear once | Only `import` and concrete project-mapped `data-input` edges are permitted; endpoint-only and duplicate mapping relations are omitted |
| Status states | Loading, empty, issue, RPC failure, graph-state failure/conflict, and rendering failure are distinguishable | Errors are not represented as an empty successful graph |
| Keyboard/ARIA | Candidate keyboard/ARIA affordances, accessible node names, visible focus, and Enter/Space activation verified | Evidence is Windows Chromium harness scope, not formal certification |
| Help Center | Guidance covers entry, document-node activation, generated output behavior, and explorer minimize/restore | No release/platform claims |
| Responsive UI | Graph controls and explorer remain usable at 820x720, 1024x720, and 1440x900 | Browser evidence does not establish native window behavior |

## Verification Lanes and Residual Register

| Lane/residual | S146 treatment |
| --- | --- |
| Focused graph/configuration/workflow/session tests | Re-run if authorized; record exact counts and raw output |
| Desktop typecheck and `build:web` | Run only at approved output/cache scope; distinguish Vite bundle from native/installed app |
| Playwright UI | Run relevant graph/explorer/resizable/help suite in the configured Chromium harness; record Windows server-launch workaround if used |
| RPC-contract runner | Preserve S144's earlier V0.12 `Expected Number, got Status` failure before graph assertions. A failure is not a graph-contract pass; do not fix unrelated editor behavior |
| Vue Flow archive status | Retain as a dependency watch-item despite S145 bundle/keyboard evidence; do not infer maintenance support or legal conclusions |
| Vite chunk-size warning | Record as observed in S145 and compare only with authorized current build evidence |
| Native/installed app | NOT RUN in S145; remain NOT RUN unless separately authorized and directly tested |
| Non-Windows/platform certification | No evidence in S144/S145; do not claim broader support |
| Release/publication/deployment/distribution | Not authorized; remain out of scope |

For each row, record `PASS`, `FAIL`, `BLOCKED`, or `NOT RUN`, the exact
artifact/raw command proving it, host/tool scope, and any residual owner.
Prior dispositions are not rewritten.
