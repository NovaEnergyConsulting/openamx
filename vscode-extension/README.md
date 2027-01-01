# OpenAMX

![OpenAMX](../docs/images/open_amx_screenshot.png)

OpenAMX is a text-based format and toolset for **computable documents**. Write
an explanation in Markdown, add calculations in executable `amx` code blocks,
and refer to their results inline with `{{ expressions }}`. The document,
analysis, and report stay together in a readable, versionable `.amx` file.

OpenAMX is domain-neutral: you define the calculations and data structures for
your domain and use those types throughout your documents.

Every `.amx` file is plain text, so you can create and edit it with any text
editor.

## Why OpenAMX?

For 30 years, I have practiced engineering and built tools to support my work.
OpenAMX is my latest attempt to bring the representation and computation of
engineering knowledge together.

Many tasks are repetitive or low-value. One challenge I have seen among
colleagues is having to describe the same concept twice: once as a narrative
and again as a calculation. Keeping the two in sync is difficult.

I have written more about [computable documents](https://engineers.tools/articles/computable-documents/)
on [Engineers Tools](https://engineers.tools).

OpenAMX brings explanation, calculation, and reporting together in one
document. You can develop a model and present its results in HTML, PDF, or
Word.

## What you can do

- **Write and calculate in one document.** Markdown provides the narrative; only exact, case-sensitive `amx` fences execute. Inline expressions display evaluated results in the report.
- **Model domain data.** Use typed records, enums, pure functions, and local modules. Map JSON or CSV inputs explicitly, validate them, and export named results.
- **Work with measured quantities.** Define dimensions and units, convert quantities, and use them in calculations.
- **Build visual explanations.** Create tables, charts, and formula-driven 2D diagrams alongside the narrative.
- **Use TypeScript workflows.** Transpile AMX calculations and data workflows to TypeScript, or use TypeScript blocks with AMX.
- **Publish reports in familiar formats.** Render standalone, offline HTML or export PDF and DOCX. Charts are interactive in HTML.
- **Choose your authoring environment.** Use the command-line interface (CLI), the offline-first desktop workbench, or the VS Code extension.

## A small example

An `.amx` document combines Markdown with executable `amx` blocks. You can
refer to calculated values directly in the narrative:

Save this as `hello_world.amx`:

````markdown
# My first OpenAMX document

This document combines an explanation with a calculation.

```amx
let world = "AMX World!"
```

Hello {{ world }}.
````

The desktop preview renders it like this:

![OpenAMX Hello World](../docs/images/open_amx_hello_world.png)

## Installing OpenAMX

OpenAMX provides a VS Code extension for editing, a CLI for terminal
workflows, and an offline-first desktop workbench for project-based authoring.

### VS Code extension

The extension is available through the Visual Studio Marketplace. It provides
formatting, completion, diagnostics, hover, navigation, outline, references,
and contextual fixes. It analyzes source; running documents and validating
CSV/JSON inputs are CLI or desktop workbench tasks. See the
[VS Code guide](vscode-extension/README.md) for compatibility and setup details.

![OpenAMX VSCode Extension](../docs/images/open_amx_vscode_extension.png)

### CLI

To parse and run `*.amx` files on your terminal, we have made a CLI tool available.

The CLI is published to npm as `@nova-energy/openamx` and runs on
[Bun](https://bun.sh/). Node.js and Deno are not supported. See the
[package metadata](package.json) for the current Bun requirement.

1. Install Bun using the instructions at [bun.sh](https://bun.sh/).
2. Install OpenAMX:

   ```sh
   bun add -g @nova-energy/openamx
   ```

3. Verify it:

   ```sh
   openamx --version
   openamx --help
   ```

To try it without a global install, run `bunx @nova-energy/openamx --help`.
To uninstall the global package, run `bun remove -g @nova-energy/openamx`.

Use `openamx run` to evaluate a document, `openamx render` to produce HTML, or
`openamx export` to create PDF or DOCX reports.

### Desktop app

The offline-first desktop workbench lets you create, organize, run, and preview
documents within a project. It includes its own runtime, so Bun and Node.js are
not required.

Download the installer for your platform from the
[Releases page](https://github.com/NovaEnergyConsulting/openamx/releases). The
app includes its own runtime; Bun and Node.js are not required.

- **Linux x64:** extract the `OpenAMX-Desktop-<version>-linux-x64.tar.gz`
  archive and run `./installer`. The app requires WebKitGTK 4.1, GTK, and
  related system libraries. The current Linux x64 installer has been reported
  to launch and work, but broad Linux compatibility has not been established.
- **Windows:** extract the Setup `.zip` and run the Setup program it contains.
- **macOS:** open the `.dmg` and follow the installer.

Windows, macOS, and Linux arm64 builds have not been formally verified. See the
[desktop guide](desktop-app/README.md) for current platform notes and
installation details.

## Try OpenAMX

With the CLI installed, run a document, render it to HTML, or export a PDF:

```sh
openamx run examples/01_First_Computable_Document.amx
openamx render examples/01_First_Computable_Document.amx --out first-computable-document.html
openamx export pdf examples/01_First_Computable_Document.amx --out first-computable-document.pdf
openamx transpile examples/16_TypeScript_Transpilation.amx --out-dir ./typescript-output
```

For documents that use external data, map each declared logical input
explicitly with `--input name=path`. See the
[mapped-data lesson](examples/06_Mapped_Data_and_Validation.amx) and the CLI
help for all options. The desktop workbench offers project browsing, live
preview, structured JSON/CSV editing, input mapping, report settings, and a
unified HTML/PDF/DOCX export workflow.

## Examples and documentation

The examples provide an offline learning path and focused feature references.
In the desktop app, choose **Starter examples** to create a project containing
the guided tour.

- [OpenAMX learning guide](examples/00_Table_of_Contents.amx) is the offline,
  numbered path from the first computable document to a complete report.
- [First computable document](examples/01_First_Computable_Document.amx) is
  the guide's small, input-free first lesson.
- [Measurements and units](examples/05_Measurements_and_Units.amx) covers affine
  temperature conversions, PI/E declarations, subtraction, and physical aggregates.
- [Mapped data and validation](examples/06_Mapped_Data_and_Validation.amx)
  introduces explicit JSON/CSV input mappings.
- [Tables, charts, and named outputs](examples/07_Tables_Charts_and_Named_Outputs.amx)
  demonstrates omitted, false, true, and expression-controlled chart tables.
- [Complete asset screening report](examples/12_Complete_Asset_Screening_Report.amx)
  is the guided destination. Standalone references include
  [route measurements](examples/13_Route_Measurement_Report.amx), the
  [battery-resistor circuit](examples/14_Battery_Resistor_Circuit.amx),
  [function bodies](examples/15_Function_Bodies.amx),
  [TypeScript graph transpilation](examples/16_TypeScript_Transpilation.amx),
  [TypeScript blocks](examples/17_TypeScript_Blocks.amx), and
  [numerical computing with the native API](examples/18_Numerical_Computing_with_Native_API.amx).
- The additive [V0.27 language specification](docs/language-spec-v0.27.md)
  documents the catalogued `an` namespace, result shapes, seeded randomness,
  Measurement boundaries, and the current `an.allclose` optional-tolerance
  limitation.
- Focused lessons cover [expressions and decisions](examples/02_Expressions_and_Decisions.amx),
  [collections and functions](examples/03_Collections_and_Functions.amx),
  [records, enums, and modules](examples/04_Typed_Records_Enums_and_Modules.amx),
  [formula-driven diagrams](examples/08_Formula_Driven_Diagrams.amx),
  [runtime type checks](examples/09_Runtime_Type_Checks.amx),
  [math and measurement operations](examples/10_Mathematics_and_Measurement_Operations.amx),
  and [text and numeric formatting](examples/11_Text_and_Numeric_Formatting.amx).

## Licensing

OpenAMX is offered under a dual-licensing model. You may use it under either:

1. The [GNU Affero General Public License v3.0 (AGPLv3)](LICENSE.md), subject
   to its terms, including the source-code obligations that apply to covered
   modified versions used over a network.
2. A separate written commercial license from Nova Energy Consulting Pty Ltd,
   for organizations that need rights outside the AGPLv3 terms.

The [commercial license overview](COMMERCIAL-LICENSE.md) describes the
commercial option; the definitive terms are set out in a separately executed
agreement. For inquiries, contact
[licensing@novaenergy.digital](mailto:licensing@novaenergy.digital).

## Scope and limitations

OpenAMX is designed for local documents, local modules, and explicitly mapped
local data files; it does not load remote packages or data. Hiding source in a
report is a presentation choice, not a confidentiality boundary. Protect source
files and inputs independently. Report formats work offline, but exact visual
parity across HTML, PDF, DOCX, and office applications is not guaranteed.

The Asset Management library and examples are opt-in demonstrations and have
not been domain-certified. Review the calculations and obtain appropriate
domain validation before relying on results.

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for
development and contribution guidance.
