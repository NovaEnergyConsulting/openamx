# OpenAMX for VS Code

targets do not navigate. It requires VS Code 1.85.0 or newer. Editor analysis does
The extension uses a Langium-backed Language Server Protocol client/server for
executable AMX blocks. It provides diagnostics, completion, formatting, quick
fixes, hover, navigation, outline, references and rename, plus signature help,
AMX-only semantic tokens, inferred-type hints, workspace symbols and AMX folding.
Workspace symbols stay within the active workspace; imports use contained files
and open unsaved buffers. Markdown and TypeScript behavior remain host-owned.
Editor analysis does not run documents or load CSV/JSON inputs; runtime
validation remains a CLI concern. The directly tested host floor is VS Code
1.143.1 (`engines.vscode: ^1.143.1`); earlier historical compatibility is not
claimed.

The [V0.16 numbered learning guide](../examples/00_Table_of_Contents.amx)
provides the current example path. Its [formula-driven diagrams lesson](../examples/08_Formula_Driven_Diagrams.amx)
and [battery-resistor reference](../examples/14_Battery_Resistor_Circuit.amx)
illustrate the V0.13 contract documented in the
[V0.13 diagram language specification](../docs/language-spec-v0.13.md).

The additive [V0.14 language specification](../docs/language-spec-v0.14.md)
and the numbered guide's [runtime type checks](../examples/09_Runtime_Type_Checks.amx),
[math and Measurements](../examples/10_Mathematics_and_Measurement_Operations.amx),
and [text and formatting](../examples/11_Text_and_Numeric_Formatting.amx)
lessons describe the implemented V0.14 authoring features and their limits.

The additive [V0.16 language specification](../docs/language-spec-v0.16.md)
and standalone [function-body reference](../examples/15_Function_Bodies.amx)
describe statement-bodied functions, return paths, lexical scope, and list
argument isolation while preserving expression-bodied functions.

The [V0.27 language specification](../docs/language-spec-v0.27.md) and
[numerical-computing example](../examples/18_Numerical_Computing_with_Native_API.amx)
document catalogued `an` calls and generated-TypeScript behavior. The
extension provides authoring analysis; it does not execute documents. The
specification records the current `an.allclose` optional-tolerance runtime
limitation, which is assigned to a separate runtime replan.

The root package is the release version authority; the current extension
package version is `0.25.0` and its publisher is `EngineersTools`. The quick fix rechecks document version,
token and live diagnostic when the action is resolved, but VS Code 1.85
`WorkspaceEdit` has no apply-time version precondition; a stale already-resolved
edit cannot be guaranteed safe. This package's contents are platform-neutral
(Node-hosted JavaScript and JSON resources), but that does not certify native
desktop targets or Marketplace acceptance.

## Local Development

From this directory:

```sh
bun install
bun run compile
bun run test
```

`bun run test` launches the pinned VS Code 1.143.1 Extension Development Host. To launch it manually, open this directory in VS Code and select **Run OpenAMX Extension** from Run and Debug.

## Package and Install

```sh
CI=1 bun run package
bun run install-local
code --list-extensions --show-versions
```

Run `bun run package` from this directory to create a local VSIX for installation.
The package helper stages the root `LICENSE.md` unchanged because vsce expects the
referenced license file beside the extension package metadata.
It runs the installed vsce JavaScript entry point directly with Node, without a
shell or package-manager-specific executable shims (such as `vsce.cmd` on Windows).
From the repository root, `bun run release:extension` instead requires a clean
committed source tree and writes the versioned bundle under
`releases/<version>/extension/`. Neither workflow publishes the extension.
Marketplace submission remains a manual operator action under the
`EngineersTools` publisher.

The root `LICENSE.md` now contains full AGPLv3 terms. The extension package
declares `SEE LICENSE IN LICENSE.md`, and the packaging helper stages that file
unchanged beside the manifest; `vsce` includes it as the VSIX license asset
without a missing-license warning. The package's AGPL reference has not been
confirmed as the correct Marketplace metadata for the project's separate
commercial option, and required third-party notices (or confirmation that none
are required) remain unresolved. Release verification and GitHub publication
stay blocked until the license owner confirms those requirements. Marketplace
submission remains manual.