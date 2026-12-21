# V0.27 Numerical and Measurement Contract — Candidate for `numpy-ts@1.8.0`

This is the Builder's versioned candidate contract for the later API/catalog
decision. It does not add a production dependency or authorize implementation.
The exact callable roster, overloads, source lines, classifications, and
wrapper mappings are in [`api-inventory.csv`](./api-inventory.csv); only its
`PROPOSE` rows are candidates. Alias and package-entry duplicates in that CSV
have the same operation semantics.

## AMX Boundary and Values

- The reserved root is `an`, with fixed catalogued paths such as
  `an.linalg.inv`. `np` is not an alias. There is no arbitrary JavaScript
  property access, backend constructor access, or receiver-call syntax such as
  `matrix.reshape(...)`.
- ndarray methods without a standalone/module equivalent are mapped only as
  `an.ndarray.<method>(list, ...)`: `astype`, `col`, `cols`, `get`, `iget`,
  `row`, `rows`, and `slice`.
- Public inputs and results remain AMX scalars and nested lists. Backend
  `NDArray` instances are temporary per-call values and never escape the
  adapter. Array outputs become fresh nested AMX lists; rank-zero outputs
  become scalars; multi-result tuples become an outer AMX list in the
  documented result order. Opaque records, binary buffers, callbacks, and
  backend objects are excluded.
- Supported array leaves are finite AMX `Number`, `Boolean`, and `Complex`
  values. A single input tree must be rectangular and type-coherent; ragged
  trees, mixed scalar categories, `Measurement` mixed with non-Measurements,
  `null`, `DateTime`, records, functions, typed arrays, `bigint`, `NaN`, and
  infinities are rejected before backend invocation.
- Shape is exactly list nesting. A scalar has shape `[]`; a nested list has
  its rectangular axis lengths. Standard NumPy trailing-axis broadcasting
  applies, with equal extents or an extent of one. Incompatible shapes fail
  explicitly; they are never padded or flattened implicitly.
- Empty results may be emitted only when their shape can be represented
  losslessly as AMX list nesting. Empty inputs require an explicit dtype where
  inference has no leaves. Empty `sum` returns numeric zero (or the canonical
  visible unit for a typed Measurement list); empty `mean`, `min`, and `max`
  fail explicitly. An empty leading axis that would erase trailing shape
  information is rejected.

## Dtype Contract

The package runtime probe observed `[1] -> float64`, `[true] -> bool`, and a
Complex leaf -> `complex128` under its default inference. Dtype is still an
adapter decision made from the current AMX values on every call; it is never
stored on a list or serialized.

| AMX input / result | Candidate backend mapping | Required guard |
| --- | --- | --- |
| finite `Number` leaves | Default to package `float64`; explicit `float16`, `float32`, `float64` or supported integer dtype only when requested | Preserve finite values; reject non-finite results. |
| `Boolean` leaves/results | `bool` | `numpy-ts` `tolist()` and `.item()` expose a bool array element as numeric `1`/`0`; the adapter must reconstitute AMX `true`/`false` from the catalogued Boolean result or `bool` dtype. Package Boolean scalar results such as `all()` remain Boolean. |
| AMX `Complex` leaves/results | `complex128` by default; `complex64` only when explicitly requested | Preserve the package `Complex` value as AMX Complex; reject non-finite real/imaginary parts. |
| `int64` / `uint64` and BigInt results | Unsupported | These dtypes use BigInt-backed typed arrays. Reject explicit requests and any operation whose promoted/result dtype is BigInt-backed before scalar/list conversion. |
| Other integer dtypes | Explicit per call only | Check integral values and dtype range before conversion. If package promotion yields `int64`/`uint64`, fail rather than coerce a BigInt result. |

An explicit dtype is forwarded only after allowlist and range validation.
Package promotion rules apply within that allowed set; later calls re-infer
from their AMX values. There is no retained dtype metadata. When an operation
returns a backend `NDArray`, the adapter uses its result dtype and the catalog
return category to normalize Boolean, Number, or Complex leaves correctly.

## Operation-Level Matrix

Each row is a named operation family; exact members and exact signatures are
the individual `PROPOSE` paths in the inventory. Operations not granted an
explicit Measurement rule below reject Measurement inputs rather than
discarding units.

| Operation family and API paths | Shapes and result categories | Dtype and error behavior | Measurement dimensions and display units |
| --- | --- | --- | --- |
| Creation and conversion: `an.array`, `asarray`/`asanyarray`/`asarray_chkfinite`, `zeros`/`ones`/`empty`/`full`, `arange`, `linspace`, `logspace`, `geomspace`, `eye`, `identity`, `diag`, `diagflat`, `tri`, `vander`, `copy` | Scalars or rectangular list trees in; ndarray result is copied back as a scalar/list. Constructors use their declared shape arguments. | Per-call inference or explicit dtype; unsupported dtype, non-finite values, unrepresentable shape, or loss of integer range is an explicit AMX error. | `Measurement` inputs are rejected for constructors. `copy` preserves each element's Measurement pair only when its input is already a homogeneous Measurement list. |
| Elementwise arithmetic and rounding: arithmetic names in the inventory (`add`, `subtract`, `multiply`, `divide`/`true_divide`, `floor_divide`, `mod`, `remainder`, `power`, `sqrt`, `square`, `negative`, `positive`, `absolute`, `clip`, `minimum`/`maximum`, `fmin`/`fmax`, `round`/`around`, `ceil`, `floor`, `fix`, `rint`, `trunc`, and related scalar functions) | Standard trailing-axis broadcasting. Elementwise results keep the broadcast shape; scalar inputs may broadcast. Multi-result functions such as `divmod`/`modf` return an outer list of component results. | Package dtype promotion applies after the AMX allowlist. Reject unsupported Boolean arithmetic, BigInt promotion, non-finite output, division by zero where the package signals it, and malformed shape. | `+`/`-` require matching dimension vectors and use the left operand's display unit. Preserve the current AMX affine rule: if either operand is affine, addition is rejected; subtraction uses the existing physical-difference/left-scale behavior and retains the left unit. `*`/`/` compose unit factors/vectors; affine operands are rejected. Integer powers on dimensioned values use `powerUnit`; affine powers are rejected. `sqrtMeasurement` requires even integral exponents and rejects affine input; it uses a declared compatible unit whose scale is the square root of the input scale when available, otherwise the canonical visible unit. Elementwise unary sign/absolute/round operations preserve the corresponding input unit. |
| Dimensionless elementary functions: trigonometric, exponential, logarithmic, radian/degree conversion, and other listed scalar math | Same shape as input; scalar in gives scalar out. | Result must be finite. Complex support is operation-specific as declared by the package; unsupported complex overloads fail explicitly. | A Measurement is accepted only with a zero dimension vector and non-affine unit. Normalize to its physical value and return a plain Number because the operation's result is dimensionless. Nonzero dimensions fail; units are not silently dropped. |
| Comparisons and predicates: equality/order, `allclose`, `isclose`, logical, finite/complex predicates | Boolean scalar or Boolean list with broadcast shape. Reductions `all`/`any` return Boolean. | Normalize Boolean backend `0`/`1` values to AMX Boolean using result metadata; reject incompatible shapes and unsupported scalar categories. | Measurement comparison requires compatible vectors and compares physical values; results are Boolean. No Measurement result unit. Dimension-incompatible inputs fail. |
| Shape, indexing, sorting, set, and list-only wrappers: reshape/transpose/stack/split/broadcast/take/index/where/sort/unique families and the eight `an.ndarray` methods | Shape transforms follow their declared axes and return nested lists; `get`/`iget` return scalar; `row`/`col`/`rows`/`cols`/`slice` return lists. No receiver syntax. | Shape/index arguments are validated integers/lists; out-of-range and nonrectangular results fail. `astype` follows explicit dtype rules. | Pure reorder/select/shape transforms preserve the selected input Measurement values and their display units. `get`/`iget` return the selected Measurement. Measurement lists remain homogeneous in dimension vector. |
| Reductions and descriptive statistics: `sum`, `mean`, `min`, `max`, `median`, `average`, `std`, `var`/`variance`, quantile/percentile, cumulative, count, covariance/correlation, and histogram families | Axis reductions return scalar or a list with reduced axes removed; `keepdims` retains singleton axes where the package declares it. Multi-result statistics preserve component order. | Empty/invalid axis and non-finite results fail explicitly. NaN-specialized functions accept only finite AMX inputs; they do not enable NaN/Infinity values. | `sum`/`mean` normalize compatible values physically and display in the first input unit; typed empty `sum` uses the canonical visible unit. `min`/`max` compare physical values and preserve the selected value's unit. For non-affine Measurements, `median`/`average`/quantile/percentile use physical values and the first display unit for interpolated results; weights to `average` must be dimensionless Numbers. `std` uses the first display unit; `var` uses its squared unit via `powerUnit`. `prod`/`cumprod`, covariance/correlation, and histogram operations reject Measurement inputs; affine Measurement input is rejected for all statistics except the existing `sum`/`mean`/`min`/`max` rules. No units are stripped. |
| Linear algebra: `an.linalg.*` and the standalone matrix/vector products | Matrix/vector dimension errors follow the declared function; scalar outputs become scalars and array outputs become nested lists. Functions with opaque heterogeneous record returns are excluded in the inventory. | Reject invalid rank/shape, singular matrices, unsupported dtypes, and non-finite outputs with source context. | For `inv`, require a square homogeneous non-affine Measurement matrix of vector `d`; result vector is `-d` and display unit is the reciprocal of the first unit. For `det`, an `n × n` matrix of vector `d` yields vector `n*d` and first-unit power `n`. `trace` preserves `d` and the first display unit. Dot/matmul/inner/outer/tensordot/cross-style products combine vectors by addition and compose the first compatible units. Measurement input to other linear-algebra functions is rejected. |
| FFT and transforms: `an.fft.*` | FFT outputs have the package-declared shape and Complex/Number leaves; shifts preserve shape. Frequency constructors return numeric lists. | Validate rank, axes, lengths, and finite values; unsupported dtype/backend failures become source-located AMX errors. | FFT inputs must have one homogeneous non-affine Measurement vector; output keeps that vector and uses the first input display unit. Frequency spacing arguments are dimensionless Numbers; Measurements are rejected. |
| Differences, gradient, interpolation, polynomial, and remaining in-memory numeric operations | Follow exact package signatures and shape; scalar/list return normalization is from the inventory return category. | Callback-based APIs, path/binary I/O, async calls, BigInt, and unsupported object outputs are excluded. Remaining errors retain package causes and gain AMX source context. | Non-affine `diff`/`ediff1d`/`gradient` require homogeneous Measurements and dimensionless numeric spacing; output keeps the input vector and first display unit. Polynomial/interpolation and any operation without an explicit rule above reject Measurement inputs. |
| Explicit seeded random operations: `an.random.default_rng(seed)` and `an.random.<operation>(generator, ...)` | Factory yields a temporary Generator handle; distribution calls return scalar or shaped lists as their package signatures specify. | Seed is required by AMX, finite and a safe integer. Each operation must receive a handle from the current evaluation. Global-state random calls, omitted/time-derived seeds, BigInt outputs, and generator `shuffle` are excluded. | Measurement seeds, parameters, and outputs are not supported. Generator output is dimensionless Number/Boolean as declared and has no Measurement display unit. |
| Text formatting and type/shape inspection | String/Boolean/Number scalar outputs, or list-valued shape/index results. | No filesystem APIs, arbitrary object/property traversal, global print configuration, or binary serialization. | Measurement is rejected unless a specific API is already covered by a row above. |

## Random State and Mutability

- `numpy-ts` declares `default_rng(seedValue?: number)` and returns a Generator
  whose `random(size?)` and distribution methods are bound to that instance.
  The AMX adapter requires the seed argument even though the package makes it
  optional. It exposes the generator only as an evaluation-scoped opaque
  handle, not as an AMX list/scalar, input, export, or serialized value.
- Generator calls advance only their supplied handle. Equal seeds reproduce
  the same sequence in the qualified Bun, Node, worker, and browser probes;
  separately created handles maintain independent state. No global legacy RNG
  function is exposed.
- All candidate ndarray methods are read-only from AMX's perspective. The
  adapter constructs backend arrays from validated AMX values and deep-copies
  returned arrays back to fresh AMX lists; backend views never alias AMX lists.
  Mutating methods (`set`, `iset`, `put`, `fill`, `shuffle`, and related
  operations) are excluded, so failed numerical calls cannot partially mutate
  a caller's list. Existing alias identity, user-function deep-copy, and
  imported-value immutability rules remain unchanged.
- No dtype or generator metadata is serialized. JSON/CSV/report paths continue
  to accept only existing AMX scalar/list/Measurement values.

## Diagnostics and Explicit Exclusions

Validate input structure, scalar categories, dimensions, dtype, and operation
preconditions before calling the package. A failure must be a source-located
AMX diagnostic preserving the package cause; there is no silent fallback,
coercion to a different shape, unit stripping, or success-shaped default.
Errors leave AMX inputs unchanged.

Every `EXCLUDE` row in the inventory has its exact signature and reason. In
particular, exclude path-based I/O, async-only functions, callbacks, raw
`NDArray`/`NDArrayCore`/`Complex` constructors and backend methods, BigInt
dtypes/results, implicit/global random state, unsupported object/binary
returns, process-wide formatting/WASM configuration, and mutations without a
defined AMX alias/error policy. No package API outside the inventory's
`PROPOSE` rows is part of the candidate surface.
