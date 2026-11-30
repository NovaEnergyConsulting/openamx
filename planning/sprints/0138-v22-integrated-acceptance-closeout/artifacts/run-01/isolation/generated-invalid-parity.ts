import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const repositoryRoot = resolve(".");
const caseRoot = resolve("planning/sprints/0138-v22-integrated-acceptance-closeout/artifacts/run-01/isolation/generated/invalid-cast-scalar");
const generatedDirectory = join(caseRoot, "generated");
const sourcePath = join(caseRoot, "invalid-cast-scalar.amx");
const generatedPath = join(generatedDirectory, "main.ts");
const runnerPath = join(caseRoot, "run-generated.ts");
const sourceText = [
  "```ts",
  "const invalid: number = 'not-a-number' as unknown as number;",
  "```",
  "```amx",
  "export let value: Number = invalid",
  "```",
  ""
].join("\n");

mkdirSync(generatedDirectory, { recursive: true });
writeFileSync(sourcePath, sourceText);

const { loadEntryModule } = await import(pathToFileURL(join(repositoryRoot, "src/runtime/moduleLoader.ts")).href);
const { transpileDocument } = await import(pathToFileURL(join(repositoryRoot, "src/transpiler/index.ts")).href);
let coreOutcome: Record<string, unknown>;
try {
  const loaded = await loadEntryModule(sourcePath, { importRoot: caseRoot });
  coreOutcome = { kind: "accepted", value: loaded.env.get("value") };
} catch (error) {
  const diagnostic = error as { code?: string; file?: string; line?: number; message?: string };
  coreOutcome = {
    kind: "rejected",
    code: diagnostic.code,
    file: diagnostic.file,
    line: diagnostic.line,
    message: diagnostic.message
  };
}

const graph = transpileDocument({
  entryModuleId: "entry",
  modules: [{
    moduleId: "entry",
    sourcePath,
    outputPath: "generated/main.ts",
    sourceText,
    resolvedImports: []
  }]
});
if (!graph.ok) throw new Error(`Graph transpilation failed: ${JSON.stringify(graph.diagnostics)}`);
writeFileSync(generatedPath, graph.modules[0].code);

const compilerOptions: ts.CompilerOptions = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  skipLibCheck: true,
  noEmit: true,
  allowImportingTsExtensions: true,
  types: []
};
const program = ts.createProgram([generatedPath], compilerOptions);
const compilerDiagnostics = ts.getPreEmitDiagnostics(program);
if (compilerDiagnostics.length) {
  throw new Error(ts.formatDiagnosticsWithColorAndContext(compilerDiagnostics, {
    getCanonicalFileName: path => path,
    getCurrentDirectory: () => process.cwd(),
    getNewLine: () => "\n"
  }));
}
writeFileSync(join(caseRoot, "strict-compile.log"), "PASS TypeScript 5.9.3 strict compile\n");
writeFileSync(runnerPath, [
  'import { run } from "./generated/main.ts";',
  'const result = run({});',
  'console.log(JSON.stringify({ kind: "accepted", value: result.exports.value }));',
  ""
].join("\n"));

const execution = Bun.spawnSync([process.execPath, "run", runnerPath], {
  cwd: caseRoot,
  stdout: "pipe",
  stderr: "pipe"
});
const generatedStdout = Buffer.from(execution.stdout).toString("utf8");
const generatedStderr = Buffer.from(execution.stderr).toString("utf8");
let generatedOutcome: Record<string, unknown>;
if (execution.exitCode === 0) {
  generatedOutcome = JSON.parse(generatedStdout.trim());
} else {
  generatedOutcome = { kind: "rejected", exitCode: execution.exitCode, stderr: generatedStderr };
}

const parity = coreOutcome.kind === generatedOutcome.kind
  && JSON.stringify(coreOutcome.value) === JSON.stringify(generatedOutcome.value);
const report = {
  case: "cast scalar string to number output",
  core: coreOutcome,
  generated: generatedOutcome,
  generatedExitCode: execution.exitCode,
  strictCompile: "PASS",
  parity
};
writeFileSync(join(caseRoot, "parity.json"), `${JSON.stringify(report, null, 2)}\n`);
writeFileSync(join(caseRoot, "generated.stdout.log"), generatedStdout);
writeFileSync(join(caseRoot, "generated.stderr.log"), generatedStderr);
console.log(JSON.stringify(report, null, 2));
if (!parity) process.exitCode = 2;
