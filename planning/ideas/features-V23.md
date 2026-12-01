# OpenAMX Language Features

This is a repository of new feature ideas for the language syntax and other aspects of this project, including the accompanying CLI or Desktop App.
The core of the language can be found on the `src` directory.
When modifying the language, ensure the syntax highlighting tools are also updated both for the `vscode-extension` and the `desktop-app`.

# Enums

Currently, when an enum is passed on as a function argument, the input value is resolved to the Enum's primitive, i.e. String or Number.

However, when the argument is then used inside the function, it cannot be used to assign this value to a type that is expecting an Enum.

For example, the following code generates an error when the function is invoked.

```amx
enum VectorGroup = {
  Dyn11 = "Dyn11",
  YNd1 = "YNd1"
}

type PowerTransformer {
  vectorGroup: VectorGroup
}

fn buildTransformer(vectorGroup: VectorGroup): PowerTransformer {
  return PowerTransformer {
    vectorGroup = vectorGroup,
  }
}

let tx1 = buildTransformer(VectorGroup.Dyn11)
```

In the example above, when the tx1 value is creaated by assigning the result of the buildTransformer() function, the typechecker throws the following error at the location of the VectorGroup.Dyn11 aregument: "Error: Expected VectorGroup, got String OpenAMX(AMX3002)"

The typing of Enums needs to allow to pass them to functions and then use them inside functions while preserving their Enum type compatibility.

# DateTime

The DateTime type currently expects a datetime formatted with the ISO format, i.e. "2026-12-02T00:00:00". This is correct and expected behaviour.

In this version we need to add functionality around the construction and manipulation of DateTime types. The in-built functions should now expand to include the following DateTime specific manipulation functions:

- now() => returns the current system datetime as a valid DateTime type
- createDateTime(day, month, year, hours?, minutes?, seconds?) => Creates a valid DateTime type value using the arguments passed into it. The hours, minutes and seconds are optional and if they're not specified, the value will be considered to be "00"
- dateDiff(from, to, units) => returns the difference between the "from" and "to" dates in the specified units, which can accept one of the following: years, months, days, hours, minutes or seconds. These input units can be members of an in-built Enum type called DateTimeUnit.
- addToDateTime(datetime, value, units) => Adds the "value" in the corresponding "units" to the given "datetime", which is a DateTime type.
- subtractFromDateTime(datetime, value, units) => Subtracts the "value" in the corresponding "units" to the given "datetime", which is a DateTime type.

# Complex Numbers

This version introduces complex numbers by adding the new keyword 'im', which stands for imaginary.

A complex number will be defined by the presence of this im keyword.

The following will be valid syntax after this feature:

```amx
let myComplexNumberWithRealPart = 2 + 3im
let myComplexNumberWithJustImaginaryPart = 5im
```

Complex numbers will allow all the operations and functions that one would expect from this type.