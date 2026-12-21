# `numpy-ts` 1.8.0 API Inventory Notes

## Provenance and Enumeration

The inventory is for the exact latest stable release verified at execution:
`numpy-ts@1.8.0`, MIT, Node `>=22`, from
`https://github.com/dupontcyborg/numpy-ts`. Registry metadata, the published
package manifest, its package integrity, and hashes for all published files
are recorded in `evidence/registry-metadata.txt`,
`evidence/registry-package-details.txt`,
`evidence/numpy-ts-package-summary.json`, and
`evidence/numpy-ts-package-files.csv`.

`spike/scripts/inventory.ts` uses the pinned package's TypeScript declarations
and TypeScript's module/type checker to enumerate callable exports in all
three published import entries: `.`, `./node`, and `./core`. It recursively
enumerates declared callable members of the `linalg`, `fft`, and `random`
namespace objects, seeded-Generator return methods, exported class
constructors/statics, `ArrayStorage` and `NDArray`/`NDArrayCore` prototype
methods, and symbol-keyed iterator/disposal methods. It compares the
declaration inventory against runtime module exports, namespace members,
class statics/prototypes, symbol methods, and seeded-Generator return methods;
no runtime-only callable was found. Methods inherited only from
JavaScript/TypeScript built-in prototypes are not package exports and are
omitted. Each CSV row carries the declaration source and line, exact
overloads, inferred input/output categories, side effects, async/random/dtype/
Measurement notes, wrapper mapping, and classification.

The generated [api-inventory.csv](./api-inventory.csv) contains **2,047
callable rows**: 404 PROPOSE and 338 EXCLUDE for `.`, the same counts for
`./node` (an alias of the root entry), and 395 PROPOSE and 168 EXCLUDE for
`./core`. The repeated entry rows preserve the complete import surface.
Across aliases and entry points there are 406 distinct proposed AMX mappings.
All declared callable rows resolved to a runtime callable in the matching
entry point; the runtime audit found no undeclared callables.

## Classification Rules

- **PROPOSE** is a candidate for the version-scoped AMX API, not package
  adoption approval. Every mapping is restricted to checked, in-memory AMX
  scalar/list inputs and outputs. The adapter must reject ragged/unsupported
  leaves, unsupported dtypes, and BigInt before package execution.
- **EXCLUDE** rows retain their exact signature and source, with a specific
  boundary reason: path I/O, binary/text serialization, async results,
  process-global configuration or random state, backend constructors/storage,
  unsupported return containers, callback inputs, mutation without an
  approved AMX alias/error policy, or a duplicate ndarray method that already
  has a standalone function.
- `random.default_rng` is proposed only with a required explicit integer seed,
  despite the package's optional parameter. Its returned methods are listed
  as `an.random.<operation>(generator, ...)`; the adapter supplies and checks
  an evaluation-scoped, non-serializable Generator handle. Legacy
  process-global random functions are excluded. The method-only `shuffle`
  operation is excluded because it mutates its input.
- The eight proposed method-only wrappers are `astype`, `col`, `cols`, `get`,
  `iget`, `row`, `rows`, and `slice`, all under `an.ndarray.<method>(list,
  ...)`. Methods with a standalone/module equivalent are excluded as receiver
  wrappers and point to the standalone `an` mapping instead. No `np` alias or
  receiver-call syntax is proposed.
- ndarray mutations such as `set`, `iset`, `put`, and `fill`, explicit memory
  disposal, and methods returning opaque backend data are excluded from this
  candidate surface. The AMX mutation/alias invariants for future inclusion
  are defined separately in `numerical-contract.md`.

The `./node` and `./core` entries are audited package exports, not new AMX
namespaces. Their candidate rows map back to the same reserved `an` root; no
raw JavaScript property access or backend class is exposed.
