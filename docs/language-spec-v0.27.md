# OpenAMX V0.27 Numerical API and Transpiler Specification

V0.27 adds a catalogued numerical API under the qualified `an` namespace and
defines the parity boundary for generated TypeScript. This document supplements
the [V0.24 affine-unit specification](./language-spec-v0.24.md) and the earlier
language contracts. It does not add a public array or Generator type.

## Qualified calls and catalog

Call an operation with its qualified catalog path:

```amx
let inverse = an.linalg.inv([[4, 7], [2, 6]])
let shifted = an.fft.fftshift([1, 2, 3, 4])
```

`an` is reserved as the native namespace root. `np`, arbitrary JavaScript
property access, receiver-call syntax, dynamic package lookup, and package
imports in AMX are not supported. The accepted surface is the S153 inventory
for `numpy-ts@1.8.0`: 406 canonical AMX paths backed by 1,203 proposed and 844
excluded inventory rows. Catalog generation and checking preserve the pinned
inventory; result-shape metadata does not add, remove, or rename operations.

The eight method-only wrappers are called as functions with an AMX list first:
`an.ndarray.astype`, `col`, `cols`, `get`, `iget`, `row`, `rows`, and `slice`.
Methods with an approved standalone equivalent use that catalog path instead.
The wrapper API does not expose arbitrary receiver methods.

## Values, shape, and broadcasting

AMX Numbers, Booleans, Complex values, Measurements, and rectangular nested
lists are converted for a call and normalized back to AMX values. Lists and
nested lists are the public representation; an ndarray instance is never
exposed. List nesting represents shape, and supported operations follow the
catalogued broadcasting and result rules. Ragged or unsupported trees,
unsupported leaves, and invalid shapes fail with source-located diagnostics.

Dtype is selected per call. An explicit dtype affects that call only; it is
not stored on the returned AMX list. The next call infers its dtype from its
own inputs. Boolean and Complex element categories remain distinct from
Number categories, including when an overload leaves more than one category
possible.

The checker infers scalar-versus-list shape only where catalog metadata and
arguments establish it. Catalogued scalar-preserving operations such as
`an.abs` and `an.multiply` return a scalar for scalar inputs and preserve the
input list shape for supported list inputs. For seeded random operations with
an optional `size`, omitting `size` gives the scalar result; a statically
numeric `size` gives a one-dimensional list. Other ambiguous shapes or value
categories remain private and cannot be used to satisfy a concrete
annotation or exported declaration.

## Measurements and Complex values

Measurement inputs follow the existing catalogued dimensional policy. The
adapter normalizes compatible units for computation and reconstructs allowed
Measurement results using the selected display unit. It rejects unsupported
dimensional operations, incompatible dimensions, and non-finite or invalid
values with their AMX diagnostic context. Measurements remain typed values,
not bare Numbers.

Within the FFT namespace, only `an.fft.fftshift` and `an.fft.ifftshift` accept
Measurements; both preserve the original Measurement leaves and their display
units. Other FFT operations reject Measurement input. Complex FFT outputs
remain Complex values and are not Measurements.

## Randomness and execution state

Create a Generator with an explicit finite safe-integer seed:

```amx
let generator = an.random.default_rng(2027)
let samples = an.random.random(generator, 3)
```

Unseeded and process-global random operations are not part of the catalog.
Generator handles are evaluation-scoped: they cannot be exported, returned,
serialized, or placed in a view. Each generated top-level `run()` creates a
fresh private native context. Imported modules and user functions invoked
within that run share its context; a later `run()` receives independent module
and random state.

## Errors, lists, and views

Native failures preserve AMX diagnostic code and source file, line, and
column. Invalid types and unsupported catalog paths fail during checking;
invalid shapes and package-domain failures report runtime diagnostics.
Generated code delegates to the shared `openamx/transpiler-runtime` helper,
which uses the same native adapter as interpreter evaluation. Generated
modules do not import `numpy-ts` directly.

Existing list semantics are unchanged. Function list parameters receive
recursive copies, local mutation remains isolated from the caller, imported
lists remain immutable, and ordinary output serialization continues to use
AMX scalar/list values. Native results can be used to prepare table and chart
values during document evaluation. Dynamic diagram frames remain on the
package-free evaluator; precompute any native values before the diagram and
pass those AMX values into it.

## Transpilation and compatibility limits

The CLI command
`openamx transpile analysis.amx --out-dir generated` writes a checked
TypeScript module graph. Generated code is strict-TypeScript compatible at
the tested scope and uses `openamx/transpiler-runtime`; transpilation does not
execute the document or render a report. Execute the original AMX document
separately to validate its results.

The accepted catalog excludes BigInt conversions, path-based I/O,
asynchronous-only operations, callbacks, process-global random state,
unapproved mutating operations, arbitrary package properties, and backend
objects that cannot be represented safely as AMX values. No claim is made for
an operation outside the pinned inventory.

`an.allclose` remains in the accepted catalog, but its current runtime fails
when optional tolerance arguments are omitted. That call form is a known
implementation limitation assigned to a separate S155 runtime replan; this
specification does not claim it works. Use a verified predicate such as
`an.array_equal` in examples until the separate correction is validated.

S156's VS Code host suite retained one Windows `EBUSY` cleanup failure, and
the desktop Playwright runner failed before test startup. Those are not clean
host/UI passes. S157's language and parity checks do not certify a platform,
visual acceptance, release, or distribution.

## References

[Project README](../README.md) |
[V0.24 affine-unit specification](./language-spec-v0.24.md) |
[Numerical computing example](../examples/18_Numerical_Computing_with_Native_API.amx)
