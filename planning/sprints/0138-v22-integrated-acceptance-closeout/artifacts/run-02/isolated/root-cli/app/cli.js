#!/usr/bin/env bun
/**
 * OpenAMX CLI entry point (Sprint 006).
 *
 * Implements `render <input> [--out <path>]` and `run <input>` using the
 * existing parseDocument / evaluateDocument / renderHtml pipeline.
 * Errors (including AMX1004 with location) are printed to stderr and cause
 * non-zero exit. No changes to parser, runtime, renderer, AST, or diagnostics.
 */
import { cac } from "cac";
import { readFileSync } from "node:fs";
import { basename, relative, resolve, sep } from "node:path";
import { renderPreparedHtml } from "./renderer/renderHtml";
import { AmxError } from "./diagnostics/errors";
import { loadEntryModule } from "./runtime/moduleLoader";
import { serializeOutputs, writeOutputs } from "./runtime/outputData";
import { preparePdfReport, serializePdfReport } from "./renderer/reportPdf";
import { preparePdfDestination, writePdfAtomically } from "./runtime/pdfDestination";
import { prepareDocxReport, serializeDocxReport } from "./renderer/reportDocx";
import { prepareDocxDestination, writeDocxAtomically } from "./runtime/docxDestination";
import { prepareReport } from "./renderer/reportPreparation";
import { transpileDocument } from "./transpiler";
import { resolveTranspileGraph } from "./transpiler/filesystemGraph";
import { TranspileOutputError, writeTranspiledGraph } from "./transpiler/outputWriter";
const cli = cac("openamx");
function suppliedMappings(options, name) {
    const option = `--${name}`;
    const supplied = process.argv.some(argument => argument === option || argument.startsWith(`${option}=`));
    return supplied ? options[name] : undefined;
}
function reportAmxError(error) {
    const diagnostics = error.diagnostics ?? [{
            code: error.code, message: error.message, file: error.file, line: error.line, column: error.column
        }];
    for (const diagnostic of diagnostics) {
        console.error(`${diagnostic.code}: ${displayDiagnosticMessage(diagnostic)}`);
        if (diagnostic.file)
            console.error(`File: ${displayDiagnosticPath(diagnostic.file)}`);
        if (diagnostic.line !== undefined)
            console.error(`Line: ${diagnostic.line}`);
        if (diagnostic.column !== undefined)
            console.error(`Column: ${diagnostic.column}`);
        if (diagnostic.inputName)
            console.error(`Input: ${diagnostic.inputName}`);
        if (diagnostic.dataPath !== undefined)
            console.error(`Data: ${diagnostic.dataPath || '/'}`);
        if (diagnostic.dataLine !== undefined)
            console.error(`Data line: ${diagnostic.dataLine}`);
        if (diagnostic.dataColumn !== undefined)
            console.error(`Data column: ${diagnostic.dataColumn}`);
        if (diagnostic.recordNumber !== undefined)
            console.error(`Record: ${diagnostic.recordNumber}`);
        if (diagnostic.expected)
            console.error(`Expected: ${diagnostic.expected}`);
        if (diagnostic.actual)
            console.error(`Actual: ${diagnostic.actual}`);
        if (diagnostic.declarationSource) {
            console.error(`Input declaration: ${diagnostic.declarationSource.line}:${diagnostic.declarationSource.column}`);
        }
        if (diagnostic.fieldSource) {
            console.error(`Field declaration: ${diagnostic.fieldSource.line}:${diagnostic.fieldSource.column}`);
        }
    }
    if (error instanceof TranspileOutputError) {
        for (const state of error.pathStates) {
            console.error(`Output ${state.outputPath}: ${state.state}${state.detail ? ` (${state.detail})` : ""}`);
        }
        if (error.retainedStagePath) {
            console.error(`Staging retained: ${displayDiagnosticPath(error.retainedStagePath)}`);
        }
    }
}
function reportTranspileDiagnostics(diagnostics) {
    for (const diagnostic of diagnostics) {
        const formatted = displayDiagnosticMessage({
            code: diagnostic.code ?? "",
            message: diagnostic.message,
            file: diagnostic.file
        });
        console.error(diagnostic.code ? `${diagnostic.code}: ${formatted}` : formatted);
        if (diagnostic.file)
            console.error(`File: ${displayDiagnosticPath(diagnostic.file)}`);
        if (diagnostic.line !== undefined)
            console.error(`Line: ${diagnostic.line}`);
        if (diagnostic.column !== undefined)
            console.error(`Column: ${diagnostic.column}`);
    }
}
function displayDiagnosticMessage(diagnostic) {
    let message = diagnostic.message;
    for (const file of [diagnostic.file, diagnostic.dataFile]) {
        if (file)
            message = message.replaceAll(file, displayDiagnosticPath(file));
    }
    return message.replace(/(['"])((?:[A-Za-z]:[\\/]|\/)[^'"]*)\1/g, (_match, quote, file) => `${quote}${displayDiagnosticPath(file)}${quote}`);
}
function displayDiagnosticPath(file) {
    const absolute = resolve(file);
    const fromWorkingDirectory = relative(process.cwd(), absolute);
    if (fromWorkingDirectory && fromWorkingDirectory !== '..' && !fromWorkingDirectory.startsWith(`..${sep}`)) {
        return fromWorkingDirectory;
    }
    return basename(absolute);
}
cli
    .command("export <format> <input>", "Export an .amx file to an offline report")
    .option("--out <path>", "Output PDF or DOCX file path")
    .option("--input <mapping>", "Map a logical input to a data file", { type: [String] })
    .option("--validation <mode>", "Validation mode: aggregate or fail-fast")
    .option("--project-root <path>", "Project root for report metadata and assets")
    .action(async (format, input, options) => {
    try {
        const inputMappings = suppliedMappings(options, "input");
        if (format === "docx") {
            const destination = await prepareDocxDestination(options.out, input, inputMappings);
            const { doc, env } = await loadEntryModule(input, {
                inputMappings,
                validation: options.validation
            });
            const report = await prepareReport(doc, env, { file: input, projectRoot: options.projectRoot, includeStylesheet: false });
            const bytes = await serializeDocxReport(await prepareDocxReport(report, {
                sourceDocumentPath: input,
                destinationPath: destination.path
            }));
            await writeDocxAtomically(destination, bytes);
            console.log(`Exported DOCX to ${destination.path}`);
            return;
        }
        if (format !== "pdf")
            throw new AmxError({ code: "AMX6001", message: `Unsupported export format '${format}'; use 'pdf' or 'docx'` });
        const destination = await preparePdfDestination(options.out, input, inputMappings);
        const { doc, env } = await loadEntryModule(input, {
            inputMappings,
            validation: options.validation
        });
        const report = await prepareReport(doc, env, { file: input, projectRoot: options.projectRoot, includeStylesheet: false });
        const bytes = await serializePdfReport(preparePdfReport(report, {
            sourceDocumentPath: input,
            destinationPath: destination.path
        }));
        await writePdfAtomically(destination, bytes);
        console.log(`Exported PDF to ${destination.path}`);
    }
    catch (err) {
        if (err instanceof AmxError) {
            reportAmxError(err);
        }
        else {
            reportAmxError(new AmxError({ code: "AMX6002", message: `PDF export failed: ${err instanceof Error ? err.message : String(err)}` }));
        }
        process.exit(1);
    }
});
cli
    .command("render <input>", "Render an .amx file to standalone HTML")
    .option("--out <path>", "Output HTML file path (default: input with .html extension)")
    .option("--input <mapping>", "Map a logical input to a data file", { type: [String] })
    .option("--output <mapping>", "Write an exported value to a JSON or CSV file", { type: [String] })
    .option("--validation <mode>", "Validation mode: aggregate or fail-fast")
    .option("--project-root <path>", "Project root for report metadata and assets")
    .action(async (input, options) => {
    try {
        const outPath = options.out || input.replace(/\.amx$/, ".html");
        const inputMappings = suppliedMappings(options, "input");
        const outputMappings = suppliedMappings(options, "output");
        const { doc, env, outputs } = await loadEntryModule(input, {
            inputMappings,
            validation: options.validation,
            outputMappings,
            reservedOutputPath: outputMappings?.length ? outPath : undefined
        });
        const report = await prepareReport(doc, env, { file: input, projectRoot: options.projectRoot });
        const html = renderPreparedHtml(report, {
            mode: "standalone",
            sourceDocumentPath: input,
            projectRoot: options.projectRoot,
            outputPath: resolve(outPath)
        });
        const serialized = serializeOutputs(outputs, env);
        await writeOutputs([{ path: outPath, contents: html }, ...serialized]);
        console.log(`Rendered to ${outPath}`);
    }
    catch (err) {
        if (err instanceof AmxError) {
            reportAmxError(err);
        }
        else {
            console.error("Error:", err.message);
        }
        process.exit(1);
    }
});
cli
    .command("run <input>", "Run an .amx file and print evaluated context as JSON")
    .option("--input <mapping>", "Map a logical input to a data file", { type: [String] })
    .option("--output <mapping>", "Write an exported value to a JSON or CSV file", { type: [String] })
    .option("--validation <mode>", "Validation mode: aggregate or fail-fast")
    .action(async (input, options) => {
    try {
        const inputMappings = suppliedMappings(options, "input");
        const outputMappings = suppliedMappings(options, "output");
        const { env, outputs } = await loadEntryModule(input, {
            inputMappings,
            validation: options.validation,
            outputMappings
        });
        const serialized = serializeOutputs(outputs, env);
        await writeOutputs(serialized);
        console.log(JSON.stringify(env.toObject(), null, 2));
    }
    catch (err) {
        if (err instanceof AmxError) {
            reportAmxError(err);
        }
        else {
            console.error("Error:", err.message);
        }
        process.exit(1);
    }
});
cli
    .command("transpile <input>", "Transpile an .amx module graph to TypeScript")
    .option("--out-dir <directory>", "Required output directory for the TypeScript module graph")
    .option("--import-root <directory>", "Import root (default: entry file directory)")
    .option("--overwrite", "Replace existing files owned by the generated graph")
    .action((input, options) => {
    try {
        if (!options.outDir)
            throw new AmxError({ code: "AMX6001", message: "Option --out-dir <directory> is required" });
        const graph = resolveTranspileGraph(input, { importRoot: options.importRoot });
        const result = transpileDocument(graph);
        if (!result.ok) {
            reportTranspileDiagnostics(result.diagnostics);
            process.exit(1);
        }
        const written = writeTranspiledGraph(result, options.outDir, { overwrite: options.overwrite });
        console.log(`Transpiled entry: ${written.entryPath}`);
        console.log(`Modules (${written.outputPaths.length}):`);
        for (const outputPath of written.outputPaths)
            console.log(`  ${outputPath}`);
    }
    catch (error) {
        if (error instanceof AmxError) {
            reportAmxError(error);
        }
        else {
            reportAmxError(new AmxError({
                code: "AMX6002",
                message: `Transpilation failed: ${error instanceof Error ? error.message : String(error)}`
            }));
        }
        process.exit(1);
    }
});
cli.help();
// src/ and dist/ both sit one level below the package manifest.
cli.version(JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version);
cli.parse();
