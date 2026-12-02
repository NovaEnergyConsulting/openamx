# OpenAMX V0.24 Affine Unit Declaration Specification

V0.24 changes the meaning of affine unit declaration expressions. This
specification supplements V0.23 and supersedes the V0.19 affine declaration
direction. Existing affine declarations written for the previous direction
must be migrated; scale-only linear unit declarations are unchanged.

## Forward Affine Formulas

An affine declaration with a scalar offset defines the declared unit's
displayed value in terms of the referenced unit's displayed value:

$$
v_t = a v_r + b
$$

Here $v_t$ is the value in the declared unit, $v_r$ is the value in the
referenced unit, and $a$ and $b$ are finite scalar coefficients. The scale
$a$ must be positive. The expression must resolve to one compatible unit term
and scalar arithmetic; multiple unit terms, incompatible dimensions, invalid
scales, non-finite coefficients, and non-linear unit operations remain invalid.

The runtime stores the inverse mapping to the canonical physical value. If the
referenced unit has canonical transform $p=s_r v_r+o_r$, the declared unit
metadata is:

$$
s_t = \frac{s_r}{a}, \qquad o_t = o_r - \frac{s_r b}{a}
$$

Attachment, conversion, comparison, and serialization continue to use
$p=s_t v_t+o_t$. Aliases of an affine unit retain its scale and offset. Pure
scale-only unit declarations such as `unit kilometer = 1000 * meter` keep
their existing meaning.

```amx
dimension Temperature
unit celsius: Temperature
unit fahrenheit = 32 + celsius * 9 / 5
unit kelvin = celsius + 273.15

let boilingFahrenheit = 100 celsius in fahrenheit
```

`boilingFahrenheit` is `212 fahrenheit`. With Kelvin as the base unit, the
equivalent declarations are:

```amx
unit kelvin: Temperature
unit celsius = kelvin - 273.15
unit fahrenheit = 32 + (9 / 5) * (kelvin - 273.15)
```

## Migration

The previous direction described the canonical value as a function of the
declared unit value. Rewrite those declarations as forward conversions. For
example, when Kelvin is the base unit:

```amx
unit celsius = kelvin + 273.15
unit fahrenheit = (5 / 9) * kelvin + (273.15 - 160 / 9)
```

becomes:

```amx
unit celsius = kelvin - 273.15
unit fahrenheit = 32 + (9 / 5) * (kelvin - 273.15)
```

The language does not tag documents with an affine-semantics version, so
documents using the previous declaration direction must be updated before
running with a V0.24-compatible implementation. Historical specifications
remain unchanged as records of their original contracts.