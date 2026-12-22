import { describe, expect, it } from 'bun:test';
import { mkdir, mkdtemp, readFile } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { safeNarrativeComments } from '../src/transpiler/source';
import { transpileDocument } from '../src/transpiler';
import { prepareGraph } from '../src/transpiler/graph';
import { loadEntryModule } from '../src/runtime/moduleLoader';
import { evaluateDocumentEnvironment } from '../src/runtime/evaluateDocument';
import { parseDocumentText } from '../src/parser/parseDocument';
import * as ts from 'typescript';

function transpilerTestArtifactRoot(): string {
  const configuredRoot = process.env.OPENAMX_S123_ARTIFACT_ROOT;
  return configuredRoot
    ? resolve(process.cwd(), configuredRoot)
    : join(process.cwd(), 'node_modules', '.cache', 'openamx-transpiler-tests');
}

describe('transpiler source comments', () => {
  it('encodes prose as inert one-line comments across source separators', () => {
    expect(safeNarrativeComments('first\r\n//# directive\rthird\u2028fourth\u2029last'))
      .toEqual(['// first', '// //# directive', '// third', '// fourth', '// last']);
  });

  it('emits narrative-only documents through the typed source API', () => {
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath: 'entry.amx', outputPath: 'entry.ts',
        sourceText: 'A report title\n{{ expression }}', resolvedImports: []
      }]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    expect(result.modules[0].code).toContain('// {{ expression }}');
    expect(result.modules[0].code).toContain('openamx/transpiler-runtime');
    expect(result.modules[0].code).toContain('AMXRunInputs = Readonly<Record<string, never>>');
  });

  it('returns checker diagnostics without partial generated modules', () => {
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath: 'entry.amx', outputPath: 'entry.ts',
        sourceText: '```amx\nlet value: String = 1\n```', resolvedImports: []
      }]
    });
    expect(result).toMatchObject({ ok: false, diagnostics: [{ code: 'AMX3002', file: 'entry.amx' }] });
    expect(result.ok && 'modules' in result).toBe(false);
  });

  it('strict-compiles Complex expressions and matches interpreter/generated behavior', async () => {
    const sourceText = [
      '```amx',
      'input fail: Boolean',
      'type Row {',
      '  label: String',
      '  value: Complex',
      '}',
      'export let sum: Complex = 2 + 3im',
      'export let difference: Complex = 5im - 2',
      'export let product: Complex = 2im * 3im',
      'export let quotient: Complex = 5im / 2',
      'export let power: Complex = (-1 + 0im) ^ 0.5',
      'export let magnitude: Number = abs(3 + 4im)',
      'export let conjugated: Complex = conjugate(sum)',
      'export let angle: Number = arg(-1 + 0im)',
      'export let root: Complex = sqrt(-4 + 0im)',
      'export let exponential: Complex = exp(0 + 0im)',
      'export let logarithm: Complex = log(-1 + 0im)',
      'export let sine: Complex = sin(0 + 0im)',
      'export let cosine: Complex = cos(0 + 0im)',
      'export let equal: Boolean = 2 == 2 + 0im',
      'export let result: Complex = if fail then log(0im) else sum',
      'let row: Row = Row { label = "value", value = conjugated }',
      'export let rows: Row[] = [row]',
      'table complexRows = table(rows) {',
      '  title: "Complex values"',
      '  column value as "Value"',
      '}',
      'show complexRows',
      '```'
    ].join('\n');
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath: 'complex.amx', outputPath: 'generated/complex.ts',
        sourceText, resolvedImports: []
      }]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;

    const artifactRoot = transpilerTestArtifactRoot();
    await mkdir(artifactRoot, { recursive: true });
    const fixtureDirectory = await mkdtemp(join(artifactRoot, 'complex-parity-'));
    const sourceDirectory = join(fixtureDirectory, 'source');
    const generatedDirectory = join(fixtureDirectory, 'generated');
    await mkdir(sourceDirectory, { recursive: true });
    await mkdir(generatedDirectory, { recursive: true });
    const sourcePath = join(sourceDirectory, 'complex.amx');
    const validInputPath = join(sourceDirectory, 'valid.json');
    const invalidInputPath = join(sourceDirectory, 'invalid.json');
    const generatedPath = join(generatedDirectory, 'complex.ts');
    const runtimeSpecifier = relative(dirname(generatedPath), join(process.cwd(), 'src', 'transpilerRuntime.ts')).split(sep).join('/');
    await Bun.write(sourcePath, sourceText);
    await Bun.write(validInputPath, 'false');
    await Bun.write(invalidInputPath, 'true');
    await Bun.write(generatedPath, result.modules[0].code.replace(
      "'openamx/transpiler-runtime'",
      `'${runtimeSpecifier}'`
    ));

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
    const compilerDiagnostics = ts.getPreEmitDiagnostics(ts.createProgram([generatedPath], compilerOptions));
    await Bun.write(join(fixtureDirectory, 'strict-compile.log'), compilerDiagnostics.length
      ? ts.formatDiagnosticsWithColorAndContext(compilerDiagnostics, {
        getCanonicalFileName: path => path,
        getCurrentDirectory: () => process.cwd(),
        getNewLine: () => '\n'
      })
      : 'PASS\n');
    expect(compilerDiagnostics.map(diagnostic => diagnostic.code)).toEqual([]);

    const projectSpecifier = relative(fixtureDirectory, process.cwd()).split(sep).join('/');
    const runner = join(fixtureDirectory, 'parity.ts');
    await Bun.write(runner, [
      "import { deepStrictEqual } from 'node:assert/strict';",
      "import { dirname, join } from 'node:path';",
      "import { fileURLToPath } from 'node:url';",
      `import { loadEntryModule } from '${projectSpecifier}/src/runtime/moduleLoader.ts';`,
      `import { Environment } from '${projectSpecifier}/src/runtime/environment.ts';`,
      `import { prepareOutputs, serializeOutputs } from '${projectSpecifier}/src/runtime/outputData.ts';`,
      `import { formatAmxValue } from '${projectSpecifier}/src/runtime/valueSerialization.ts';`,
      `import { isComplex } from '${projectSpecifier}/src/runtime/complex.ts';`,
      "import { run } from './generated/complex.ts';",
      'const directory = dirname(fileURLToPath(import.meta.url));',
      'const sourcePath = join(directory, "source/complex.amx");',
      'const core = await loadEntryModule(sourcePath, { inputMappings: [`fail=${join(directory, "source/valid.json")}`] });',
      'const generated = run({ fail: false });',
      'const names = Object.keys(generated.exports);',
      'deepStrictEqual(generated.exports, Object.fromEntries(names.map(name => [name, core.env.get(name)])));',
      'const report = generated.views[0] as unknown as { rows: readonly (readonly unknown[])[] };',
      'if (!isComplex(report.rows[0][0])) throw new Error("Generated Complex report view lost its runtime brand");',
      'deepStrictEqual(formatAmxValue(report.rows[0][0]), "2-3im");',
      'deepStrictEqual(generated.exports.magnitude, 5);',
      'deepStrictEqual(generated.exports.angle, Math.PI);',
      'const outputType = { kind: "list", element: { kind: "named", name: "Row" } };',
      'const exportedTypes = new Map([["rows", outputType]]);',
      'const jsonOutputs = prepareOutputs(["rows=rows.json"], exportedTypes, core.env.recordTypes);',
      'const csvOutputs = prepareOutputs(["rows=rows.csv"], exportedTypes, core.env.recordTypes);',
      'const generatedEnv = new Environment(core.env.recordTypes);',
      'for (const [name, value] of Object.entries(generated.exports)) generatedEnv.set(name, value);',
      'deepStrictEqual(serializeOutputs(jsonOutputs, generatedEnv)[0].contents, serializeOutputs(jsonOutputs, core.env)[0].contents);',
      'deepStrictEqual(serializeOutputs(csvOutputs, generatedEnv)[0].contents, serializeOutputs(csvOutputs, core.env)[0].contents);',
      'const capture = async (action: () => unknown | Promise<unknown>) => { try { await action(); return null; } catch (error) { const item = error as { code?: string; line?: number; column?: number; diagnostic?: { code?: string; line?: number; column?: number } }; return { code: item.code ?? item.diagnostic?.code, line: item.line ?? item.diagnostic?.line, column: item.column ?? item.diagnostic?.column }; } };',
      'const coreFailure = await capture(() => loadEntryModule(sourcePath, { inputMappings: [`fail=${join(directory, "source/invalid.json")}`] }));',
      'const generatedFailure = await capture(() => run({ fail: true }));',
      'deepStrictEqual(generatedFailure, coreFailure);',
      'if (!generatedFailure || generatedFailure.code !== "AMXSL001") throw new Error("Expected matching source-located Complex domain errors");',
      'console.log(JSON.stringify({ exports: generated.exports, json: serializeOutputs(jsonOutputs, generatedEnv)[0].contents, csv: serializeOutputs(csvOutputs, generatedEnv)[0].contents, failure: generatedFailure }));',
      ''
    ].join('\n'));
    const execution = Bun.spawnSync([process.execPath, runner], {
      cwd: fixtureDirectory,
      stdout: 'pipe',
      stderr: 'pipe'
    });
    const stdout = Buffer.from(execution.stdout).toString('utf8');
    const stderr = Buffer.from(execution.stderr).toString('utf8');
    await Bun.write(join(fixtureDirectory, 'parity.stdout.log'), stdout);
    await Bun.write(join(fixtureDirectory, 'parity.stderr.log'), stderr);
    await Bun.write(join(fixtureDirectory, 'parity.exit-code.txt'), `${execution.exitCode}\n`);
    expect(execution.exitCode).toBe(0);
    expect(stdout).toContain('2-3im');
  });

  it('strict-compiles native calls and preserves per-run parity across imported functions', async () => {
    const modelSource = [
      '```amx',
      'export fn scale(value: Number): Number = an.abs(value)',
      '```'
    ].join('\n');
    const entrySource = [
      '```amx',
      'import { scale } from "./model.amx"',
      'dimension Length',
      'unit meter: Length',
      'unit kilometer = 1000 * meter',
      'let distances: Length[] = [500 meter, 1 kilometer]',
      'let generator = an.random.default_rng(23)',
      'fn localRoot(value: Number): Number = an.sqrt(value)',
      'export let meanDistance: Length = an.mean(distances)',
      'export let broadcasted: Number[][] = an.add([[1, 2], [3, 4]], [10, 20])',
      'let predicates = an.less([1, 3], [2, 2])',
      'export let comparison: Boolean = an.array_equal([1, 3], [2, 2])',
      'let spectrum = an.fft.fft([1, 0])',
      'export let root: Number = localRoot(81)',
      'export let scaled: Number = scale(7)',
      'export let firstRandom: Number[] = an.random.random(generator, 3)',
      'export let secondRandom: Number[] = an.random.random(generator, 3)',
      'export let directSeeded: Number[] = an.random.random(an.random.default_rng(901), 2)',
      '```'
    ].join('\n');
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [
        {
          moduleId: 'entry', sourcePath: 'source/main.amx', outputPath: 'generated/main.ts',
          sourceText: entrySource, resolvedImports: [{ importPath: './model.amx', moduleId: 'model' }]
        },
        {
          moduleId: 'model', sourcePath: 'source/model.amx', outputPath: 'generated/model.ts',
          sourceText: modelSource, resolvedImports: []
        }
      ]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;

    for (const module of result.modules) {
      expect(module.code).toContain('openamx/transpiler-runtime');
      expect(module.code).toContain('__amxNativeCall(');
      expect(module.code).not.toContain('numpy-ts');
      expect(module.code).not.toMatch(/\b(?:NativeResult|NativeGenerator|NativeUnknown|NativeObject)\b/);
    }

    const artifactRoot = transpilerTestArtifactRoot();
    await mkdir(artifactRoot, { recursive: true });
    const fixtureDirectory = await mkdtemp(join(artifactRoot, 'native-parity-'));
    const sourceDirectory = join(fixtureDirectory, 'source');
    await mkdir(sourceDirectory, { recursive: true });
    await Bun.write(join(sourceDirectory, 'main.amx'), entrySource);
    await Bun.write(join(sourceDirectory, 'model.amx'), modelSource);
    const generatedPaths: string[] = [];
    for (const module of result.modules) {
      const target = join(fixtureDirectory, module.outputPath);
      await mkdir(dirname(target), { recursive: true });
      const runtimeSpecifier = relative(dirname(target), join(process.cwd(), 'src', 'transpilerRuntime.ts')).split(sep).join('/');
      await Bun.write(target, module.code.replace(
        "'openamx/transpiler-runtime'",
        `'${runtimeSpecifier}'`
      ));
      generatedPaths.push(target);
    }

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
    const compilerDiagnostics = ts.getPreEmitDiagnostics(ts.createProgram(generatedPaths, compilerOptions));
    await Bun.write(join(fixtureDirectory, 'strict-compile.log'), compilerDiagnostics.length
      ? ts.formatDiagnosticsWithColorAndContext(compilerDiagnostics, {
        getCanonicalFileName: path => path,
        getCurrentDirectory: () => process.cwd(),
        getNewLine: () => '\n'
      })
      : 'PASS\n');
    expect(compilerDiagnostics.map(diagnostic => diagnostic.code)).toEqual([]);

    const projectSpecifier = relative(fixtureDirectory, process.cwd()).split(sep).join('/');
    const interpreterEntrySource = entrySource
      .replace('import { scale } from "./model.amx"\n', '')
      .replace('export let scaled: Number = scale(7)\n', '');
    const runner = join(fixtureDirectory, 'parity.ts');
    await Bun.write(runner, [
      "import { deepStrictEqual } from 'node:assert/strict';",
      `import { parseDocumentText } from '${projectSpecifier}/src/parser/parseDocument.ts';`,
      `import { parseExpression } from '${projectSpecifier}/src/parser/parseExpression.ts';`,
      `import { evaluateDocumentEnvironment } from '${projectSpecifier}/src/runtime/evaluateDocument.ts';`,
      `import { evaluateExpression } from '${projectSpecifier}/src/runtime/evaluateExpression.ts';`,
      "import { run } from './generated/main.ts';",
      `const core = evaluateDocumentEnvironment(parseDocumentText(${JSON.stringify(interpreterEntrySource)}), "generated/main.ts");`,
      `const model = evaluateDocumentEnvironment(parseDocumentText(${JSON.stringify(modelSource)}), "generated/model.ts");`,
      'const importedScale = evaluateExpression(parseExpression("scale(7)"), model, "generated/model.ts");',
      'const firstRun = run({});',
      'const secondRun = run({});',
      'const names = ["meanDistance", "broadcasted", "comparison", "root", "scaled", "firstRandom", "secondRandom", "directSeeded"];',
      'deepStrictEqual(firstRun.exports, Object.fromEntries(names.map(name => [name, name === "scaled" ? importedScale : core.get(name)])));',
      'deepStrictEqual(secondRun.exports, firstRun.exports);',
      'deepStrictEqual(firstRun.exports.comparison, false);',
      'if (firstRun.exports.firstRandom[0] === firstRun.exports.secondRandom[0]) throw new Error("The imported Generator did not advance within one run");',
      `const { amxNativeCall } = await import('${projectSpecifier}/src/transpilerRuntime.ts');`,
      `const { isComplex } = await import('${projectSpecifier}/src/runtime/complex.ts');`,
      'const directSpectrum = amxNativeCall("an.fft.fft", [[1, 0]], { file: "source/main.amx", line: 1, column: 1, argumentContexts: [{ file: "source/main.amx", line: 1, column: 1 }], argumentShapes: [undefined], pathContext: { file: "source/main.amx", line: 1, column: 1 }, unitDescriptors: [] }, {});',
      'deepStrictEqual(directSpectrum, core.get("spectrum"));',
      'if (!Array.isArray(directSpectrum) || !directSpectrum.every(isComplex)) throw new Error("Complex FFT result lost its runtime type");',
      'console.log(JSON.stringify({ exports: firstRun.exports, repeatedRun: secondRun.exports }));',
      ''
    ].join('\n'));
    const execution = Bun.spawnSync([process.execPath, runner], {
      cwd: fixtureDirectory,
      stdout: 'pipe',
      stderr: 'pipe'
    });
    const stdout = Buffer.from(execution.stdout).toString('utf8');
    await Bun.write(join(fixtureDirectory, 'parity.stdout.log'), stdout);
    await Bun.write(join(fixtureDirectory, 'parity.stderr.log'), Buffer.from(execution.stderr).toString('utf8'));
    await Bun.write(join(fixtureDirectory, 'parity.exit-code.txt'), `${execution.exitCode}\n`);
    expect(execution.exitCode).toBe(0);
    expect(stdout).toContain('"meanDistance"');
  });

  it('matches transpiler and interpreter diagnostics for rejected native calls', () => {
    const cases = [
      { body: 'let rejected = an.load("input.npy")', code: 'AMX3004' },
      {
        body: [
          'dimension Length',
          'unit meter: Length',
          'let rejected = an.fft.fft([1 meter])'
        ].join('\n'),
        code: 'AMX3007'
      },
      { body: 'let rejected = an.linalg.inv("not a matrix")', code: 'AMX3002' }
    ];
    const diagnosticOf = (error: unknown) => {
      const item = error as { code?: unknown; file?: unknown; line?: unknown; column?: unknown };
      return { code: item.code, file: item.file, line: item.line, column: item.column };
    };

    for (const testCase of cases) {
      const sourceText = `\`\`\`amx\n${testCase.body}\n\`\`\`\n`;
      let interpreterDiagnostic: ReturnType<typeof diagnosticOf> | null = null;
      try {
        evaluateDocumentEnvironment(parseDocumentText(sourceText), 'diagnostics.amx');
      } catch (error) {
        interpreterDiagnostic = diagnosticOf(error);
      }
      expect(interpreterDiagnostic?.code).toBe(testCase.code);

      const result = transpileDocument({
        entryModuleId: 'entry',
        modules: [{
          moduleId: 'entry', sourcePath: 'diagnostics.amx', outputPath: 'generated/diagnostics.ts',
          sourceText, resolvedImports: []
        }]
      });
      expect(result.ok).toBe(false);
      if (result.ok) continue;
      expect(diagnosticOf(result.diagnostics[0])).toEqual(interpreterDiagnostic);
    }
  });

  it('strict-compiles native domain failures and preserves interpreter diagnostic identity', async () => {
    const sourceText = [
      '```amx',
      'let singularInverse = an.linalg.inv([[1, 2], [2, 4]])',
      '```'
    ].join('\n');
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath: 'singular.amx', outputPath: 'generated/singular.ts',
        sourceText, resolvedImports: []
      }]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;

    const artifactRoot = transpilerTestArtifactRoot();
    await mkdir(artifactRoot, { recursive: true });
    const fixtureDirectory = await mkdtemp(join(artifactRoot, 'native-error-parity-'));
    const generatedPath = join(fixtureDirectory, result.modules[0]!.outputPath);
    await mkdir(dirname(generatedPath), { recursive: true });
    const runtimeSpecifier = relative(dirname(generatedPath), join(process.cwd(), 'src', 'transpilerRuntime.ts')).split(sep).join('/');
    await Bun.write(generatedPath, result.modules[0]!.code.replace(
      "'openamx/transpiler-runtime'",
      `'${runtimeSpecifier}'`
    ));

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
    const compilerDiagnostics = ts.getPreEmitDiagnostics(ts.createProgram([generatedPath], compilerOptions));
    await Bun.write(join(fixtureDirectory, 'strict-compile.log'), compilerDiagnostics.length
      ? ts.formatDiagnosticsWithColorAndContext(compilerDiagnostics, {
        getCanonicalFileName: path => path,
        getCurrentDirectory: () => process.cwd(),
        getNewLine: () => '\n'
      })
      : 'PASS\n');
    expect(compilerDiagnostics.map(diagnostic => diagnostic.code)).toEqual([]);

    const projectSpecifier = relative(fixtureDirectory, process.cwd()).split(sep).join('/');
    const runner = join(fixtureDirectory, 'runtime-error.ts');
    await Bun.write(runner, [
      "import { deepStrictEqual } from 'node:assert/strict';",
      `import { evaluateDocumentEnvironment } from '${projectSpecifier}/src/runtime/evaluateDocument.ts';`,
      `import { parseDocumentText } from '${projectSpecifier}/src/parser/parseDocument.ts';`,
      "import { run } from './generated/singular.ts';",
      `const sourceText = ${JSON.stringify(sourceText)};`,
      'const capture = (action: () => unknown) => { try { action(); return null; } catch (error) { const item = error as { code?: string; file?: string; line?: number; column?: number }; return { code: item.code, file: item.file, line: item.line, column: item.column }; } };',
      'const coreFailure = capture(() => evaluateDocumentEnvironment(parseDocumentText(sourceText), "singular.amx"));',
      'const generatedFailure = capture(() => run({}));',
      'deepStrictEqual(generatedFailure, coreFailure);',
      'if (!generatedFailure || generatedFailure.code !== "AMX1009") throw new Error("Expected matching singular-matrix domain errors");',
      'console.log(JSON.stringify(generatedFailure));',
      ''
    ].join('\n'));
    const execution = Bun.spawnSync([process.execPath, runner], {
      cwd: fixtureDirectory,
      stdout: 'pipe',
      stderr: 'pipe'
    });
    const stdout = Buffer.from(execution.stdout).toString('utf8');
    await Bun.write(join(fixtureDirectory, 'runtime-error.stdout.log'), stdout);
    await Bun.write(join(fixtureDirectory, 'runtime-error.stderr.log'), Buffer.from(execution.stderr).toString('utf8'));
    await Bun.write(join(fixtureDirectory, 'runtime-error.exit-code.txt'), `${execution.exitCode}\n`);
    expect(execution.exitCode).toBe(0);
    expect(stdout).toContain('"code":"AMX1009"');
  });

  it('carries checked TypeScript block plans through graph preparation', () => {
    const graph = prepareGraph('entry', [{
      moduleId: 'entry', sourcePath: 'entry.amx', outputPath: 'entry.ts', resolvedImports: [],
      sourceText: [
        '```amx',
        'let prior: Number = 1',
        '```',
        '```ts',
        'const added: number = prior + 1',
        '```',
        '```amx',
        'let later: Number = 2',
        'export let result: Number = added + later',
        '```'
      ].join('\n')
    }]);

    expect(graph.entry.check.exportedBindings.has('result')).toBe(true);
    expect(graph.entry.typescriptBlocks.get(1)).toMatchObject({
      nodeIndex: 1,
      visibleBindings: [{ name: 'prior', mutable: true }],
      outputs: [{ name: 'added', mutable: false, type: { kind: 'named', name: 'Number' } }]
    });
    expect(graph.entry.typescriptBlocks.get(1)?.visibleBindings.some(binding => binding.name === 'later')).toBe(false);
  });

  it('emits mixed TypeScript blocks in source order with mutable bridge writeback', () => {
    const sourceText = [
      '```amx',
      'let prior: Number = 1',
      '```',
      '```ts',
      'prior = prior + 2',
      'const doubled: number = prior * 2',
      '```',
      '```amx',
      'export let result: Number = prior + doubled',
      '```'
    ].join('\n');
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath: 'entry.amx', outputPath: 'entry.ts', sourceText, resolvedImports: []
      }]
    });

    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    const code = result.modules[0].code;
    const rawBody = 'prior = prior + 2\nconst doubled: number = prior * 2';
    const tsPosition = code.indexOf(rawBody);
    const writebackPosition = code.indexOf(' = ', tsPosition);
    const followingAmxPosition = code.lastIndexOf(' = ', tsPosition + rawBody.length + 500);
    expect(tsPosition).toBeGreaterThan(0);
    expect(code).toContain('let prior: number =');
    expect(code).toContain('const doubled: number =');
    expect(code).toContain('result: number;');
    expect(code).not.toContain('doubled: number;\n}>;');
    expect(writebackPosition).toBeGreaterThan(tsPosition);
    expect(followingAmxPosition).toBeGreaterThan(writebackPosition);
  });

  it('strict-compiles and runs a mixed graph against core without executing during transpilation', async () => {
    const modelSource = [
      '```amx',
      'export type Coordinate {',
      '  x: Number',
      '  y: Number',
      '}',
      'export type LabeledCoordinate extends Coordinate {',
      '  override x: Number',
      '  label: String',
      '}',
      'export enum Status = {',
      '  READY = 1',
      '  FAILED = 2',
      '}',
      'export let seed: Number = 4',
      '```',
      '```ts',
      '(globalThis as unknown as { __openamxS137Sentinel: number }).__openamxS137Sentinel += 1',
      'const localHelper = 1',
      'const internalValue: number = seed + Status.READY',
      'const values: (number | null)[] = [internalValue, null]',
      '```',
      '```amx',
      'export let shared: Number = internalValue',
      'export let firstValue: Number? = values[1]',
      'export let nullableValue: Number? = values[2]',
      '```'
    ].join('\n');
    const entrySource = [
      '```amx',
      'import { Coordinate, LabeledCoordinate, Status, firstValue, nullableValue, shared } from "./model.amx"',
      'let running: Number = shared',
      '```',
      '```ts',
      '(globalThis as unknown as { __openamxS137Sentinel: number }).__openamxS137Sentinel += 1',
      'const localHelper = 1',
      'const firstItem: number | null = firstValue',
      'const nullableItem: number | null = nullableValue',
      'running = running + (firstItem === null ? 0 : firstItem)',
      'running = running + (nullableItem === null ? 0 : nullableItem)',
      'running = running + Status.READY',
      'const point: LabeledCoordinate = { x: running, y: 2, label: "origin" } as LabeledCoordinate',
      'let derived: number = point.x + running + localHelper',
      '```',
      '```ts',
      '(globalThis as unknown as { __openamxS137Sentinel: number }).__openamxS137Sentinel += 1',
      'const localHelper = 1',
      'running = running + 1',
      'derived = derived + running + localHelper',
      '```',
      '```amx',
      'export let result: Number = derived + running',
      'export let exportedPoint: LabeledCoordinate = point',
      'export let arrayResult: Number? = firstValue',
      'export let nullableResult: Number? = nullableValue',
      '```'
    ].join('\n');
    const modules = [
      {
        moduleId: 'entry', sourcePath: 'project/main.amx', outputPath: 'generated/main.ts',
        sourceText: entrySource,
        resolvedImports: [{ importPath: './model.amx', moduleId: 'model' }]
      },
      {
        moduleId: 'model', sourcePath: 'project/model.amx', outputPath: 'generated/model.ts',
        sourceText: modelSource, resolvedImports: []
      }
    ];
    const sentinel = '__openamxS137Sentinel';
    const globalValues = globalThis as unknown as Record<string, unknown>;
    const previousSentinel = Object.getOwnPropertyDescriptor(globalThis, sentinel);
    Object.defineProperty(globalThis, sentinel, { configurable: true, writable: true, value: 0 });
    let result: ReturnType<typeof transpileDocument>;
    try {
      result = transpileDocument({ entryModuleId: 'entry', modules });
      expect(globalValues[sentinel]).toBe(0);
    } finally {
      if (previousSentinel) Object.defineProperty(globalThis, sentinel, previousSentinel);
      else delete globalValues[sentinel];
    }

    expect(result!).toMatchObject({ ok: true });
    if (!result!.ok) return;

    const artifactRoot = transpilerTestArtifactRoot();
    await mkdir(artifactRoot, { recursive: true });
    const fixtureDirectory = await mkdtemp(join(artifactRoot, 'parity-attempt-'));
    const sourceDirectory = join(fixtureDirectory, 'source');
    const generatedDirectory = join(fixtureDirectory, 'generated');
    await mkdir(sourceDirectory, { recursive: true });
    await mkdir(generatedDirectory, { recursive: true });
    await Bun.write(join(sourceDirectory, 'main.amx'), entrySource);
    await Bun.write(join(sourceDirectory, 'model.amx'), modelSource);
    for (const module of result!.modules) {
      const target = join(fixtureDirectory, module.outputPath);
      await mkdir(dirname(target), { recursive: true });
      await Bun.write(target, module.code);
    }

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
    const generatedPaths = result!.modules.map(module => join(fixtureDirectory, module.outputPath));
    const program = ts.createProgram(generatedPaths, compilerOptions);
    const compilerHost: ts.FormatDiagnosticsHost = {
      getCanonicalFileName: path => path,
      getCurrentDirectory: () => process.cwd(),
      getNewLine: () => '\n'
    };
    const compilerDiagnostics = ts.getPreEmitDiagnostics(program);
    const compilerOutput = ts.formatDiagnosticsWithColorAndContext(compilerDiagnostics, compilerHost);
    await Bun.write(join(fixtureDirectory, 'strict-compile.log'), compilerOutput || 'PASS\n');
    expect(compilerDiagnostics.map(diagnostic => diagnostic.code)).toEqual([]);

    const projectSpecifier = relative(fixtureDirectory, process.cwd()).split(sep).join('/');
    const runner = join(fixtureDirectory, 'parity.ts');
    await Bun.write(runner, [
      "import { deepStrictEqual } from 'node:assert/strict';",
      "import { dirname, join } from 'node:path';",
      "import { fileURLToPath } from 'node:url';",
      `import { loadEntryModule } from '${projectSpecifier}/src/runtime/moduleLoader.ts';`,
      "import { run } from './generated/main.ts';",
      'const directory = dirname(fileURLToPath(import.meta.url));',
      'const sentinel = globalThis as unknown as { __openamxS137Sentinel: number };',
      'sentinel.__openamxS137Sentinel = 0;',
      'const amx = await loadEntryModule(join(directory, "source/main.amx"));',
      'if (sentinel.__openamxS137Sentinel !== 3) throw new Error("Core execution sentinel mismatch");',
      'sentinel.__openamxS137Sentinel = 0;',
      'const generated = run({});',
      'if (sentinel.__openamxS137Sentinel !== 3) throw new Error("Generated execution sentinel mismatch");',
      'deepStrictEqual(Object.keys(generated.exports).sort(), ["arrayResult", "exportedPoint", "nullableResult", "result"]);',
      'deepStrictEqual(generated.exports, { result: amx.env.get("result"), exportedPoint: amx.env.get("exportedPoint"), arrayResult: amx.env.get("arrayResult"), nullableResult: amx.env.get("nullableResult") });',
      'deepStrictEqual(generated.exports.result, 48);',
      'deepStrictEqual(generated.exports.exportedPoint, { x: 11, y: 2, label: "origin" });',
      'deepStrictEqual(generated.exports.arrayResult, 5);',
      'deepStrictEqual(generated.exports.nullableResult, null);',
      'console.log(JSON.stringify({ exports: generated.exports, sentinel: sentinel.__openamxS137Sentinel }));',
      ''
    ].join('\n'));
    const execution = Bun.spawnSync([process.execPath, runner], {
      cwd: fixtureDirectory,
      stdout: 'pipe',
      stderr: 'pipe'
    });
    const stdout = Buffer.from(execution.stdout).toString('utf8');
    const stderr = Buffer.from(execution.stderr).toString('utf8');
    await Bun.write(join(fixtureDirectory, 'parity.stdout.log'), stdout);
    await Bun.write(join(fixtureDirectory, 'parity.stderr.log'), stderr);
    await Bun.write(join(fixtureDirectory, 'parity.exit-code.txt'), `${execution.exitCode}\n`);
    expect(execution.exitCode).toBe(0);
    expect(stdout).toContain('"sentinel":3');
  });

  it('validates generated TypeScript outputs and mutable writebacks against core', async () => {
    const cases = [
      {
        name: 'non-finite-number',
        source: ['```ts', 'const value: number = Infinity;', '```', '```amx', 'export let result: Number = value', '```']
      },
      {
        name: 'cast-scalar',
        source: ['```ts', "const value: number = 'not-a-number' as unknown as number;", '```', '```amx', 'export let result: Number = value', '```']
      },
      {
        name: 'nullable-element',
        source: ['```ts', "let value: number | null = 'not-a-number' as unknown as number | null;", '```', '```amx', 'export let result: Number? = value', '```']
      },
      {
        name: 'nested-array',
        source: ['```ts', 'let values: number[][] = [[1]];', "values[0] = ['not-a-number'] as unknown as number[];", '```', '```amx', 'export let result: Number = len(values)', '```']
      },
      {
        name: 'inherited-record-extra-field',
        source: ['```amx', 'type Identity {', '  id: String', '}', 'type Point extends Identity {', '  x: Number', '}', '```', '```ts', 'const point: Point = { id: "P-1", x: 1, extra: true } as unknown as Point;', '```', '```amx', 'export let result: Number = 1', '```']
      },
      {
        name: 'invalid-enum-member',
        source: ['```amx', 'enum Status = {', '  OPEN = 1,', '  CLOSED = 2', '}', '```', '```ts', 'const status: Status = 99 as Status;', '```', '```amx', 'export let result: Number = 1', '```']
      },
      {
        name: 'datetime-reassignment',
        source: ['```amx', 'let timestamp: DateTime = "2026-01-01T00:00:00Z"', '```', '```ts', 'timestamp = "not-a-date" as DateTime;', '```', '```amx', 'export let result: Number = 1', '```']
      }
    ];
    const fixtureRoot = join(transpilerTestArtifactRoot(), 'runtime-validation-parity');
    await mkdir(fixtureRoot, { recursive: true });
    const sentinelName = '__openamxS138ValidationSentinel';
    const globalValues = globalThis as unknown as Record<string, unknown>;

    for (const testCase of cases) {
      const fixtureDirectory = await mkdtemp(join(fixtureRoot, `${testCase.name}-`));
      const sourceText = `${[
        ...testCase.source,
        '```ts',
        `(globalThis as unknown as { ${sentinelName}: boolean }).${sentinelName} = true;`,
        '```'
      ].join('\n')}\n`;
      const sourcePath = join(fixtureDirectory, `${testCase.name}.amx`);
      await Bun.write(sourcePath, sourceText);

      let coreOutcome: { kind: string; code?: string; line?: number; laterBlockRan?: boolean };
      globalValues[sentinelName] = false;
      try {
        await loadEntryModule(sourcePath, { importRoot: fixtureDirectory });
        coreOutcome = { kind: 'accepted', laterBlockRan: globalValues[sentinelName] === true };
      } catch (error) {
        const diagnostic = error as { code?: string; line?: number };
        coreOutcome = {
          kind: 'rejected', code: diagnostic.code, line: diagnostic.line,
          laterBlockRan: globalValues[sentinelName] === true
        };
      } finally {
        delete globalValues[sentinelName];
      }
      expect(coreOutcome.kind).toBe('rejected');
      expect(coreOutcome.code).toBe('AMX4003');
      expect(coreOutcome.laterBlockRan).toBe(false);

      const graph = transpileDocument({
        entryModuleId: 'entry',
        modules: [{
          moduleId: 'entry', sourcePath, outputPath: 'generated/main.ts', sourceText, resolvedImports: []
        }]
      });
      expect(graph).toMatchObject({ ok: true });
      if (!graph.ok) continue;

      const generatedDirectory = join(fixtureDirectory, 'generated');
      await mkdir(generatedDirectory, { recursive: true });
      const generatedPath = join(generatedDirectory, 'main.ts');
      await Bun.write(generatedPath, graph.modules[0].code);
      const program = ts.createProgram([generatedPath], {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        strict: true,
        skipLibCheck: true,
        noEmit: true,
        allowImportingTsExtensions: true,
        types: []
      });
      const compilerDiagnostics = ts.getPreEmitDiagnostics(program);
      await Bun.write(join(fixtureDirectory, 'strict-compile.log'), compilerDiagnostics.length
        ? ts.formatDiagnosticsWithColorAndContext(compilerDiagnostics, {
          getCanonicalFileName: path => path,
          getCurrentDirectory: () => process.cwd(),
          getNewLine: () => '\n'
        })
        : 'PASS\n');
      expect(compilerDiagnostics.map(diagnostic => diagnostic.code)).toEqual([]);

      const runnerPath = join(fixtureDirectory, 'run-generated.ts');
      await Bun.write(runnerPath, [
        'import { run } from "./generated/main.ts";',
        `const globalValues = globalThis as unknown as { ${sentinelName}: boolean };`,
        `globalValues.${sentinelName} = false;`,
        `try { run({}); console.log(JSON.stringify({ kind: "accepted", laterBlockRan: globalValues.${sentinelName} })); }`,
        `catch (error) { const item = error as { code?: string; line?: number; diagnostic?: { code?: string; line?: number } }; const diagnostic = item.diagnostic ?? item; console.log(JSON.stringify({ kind: "rejected", code: diagnostic.code, line: diagnostic.line, laterBlockRan: globalValues.${sentinelName} })); }`,
        ''
      ].join('\n'));
      const execution = Bun.spawnSync([process.execPath, runnerPath], {
        cwd: fixtureDirectory,
        stdout: 'pipe',
        stderr: 'pipe'
      });
      const generatedStdout = Buffer.from(execution.stdout).toString('utf8');
      const generatedStderr = Buffer.from(execution.stderr).toString('utf8');
      await Bun.write(join(fixtureDirectory, 'generated.stdout.log'), generatedStdout);
      await Bun.write(join(fixtureDirectory, 'generated.stderr.log'), generatedStderr);
      expect(execution.exitCode).toBe(0);
      const generatedOutcome = JSON.parse(generatedStdout.trim());
      await Bun.write(join(fixtureDirectory, 'parity.json'), `${JSON.stringify({ core: coreOutcome, generated: generatedOutcome }, null, 2)}\n`);
      expect(generatedOutcome).toEqual(coreOutcome);
    }
  }, 30_000);

  it('strict-compiles DateTime builtins and matches interpreter values and runtime locations', async () => {
    const sourceText = [
      '```amx',
      'input invalid: Boolean',
      'export let created: DateTime = createDateTime(29, 2, 2024, 12, 30, 0)',
      'export let monthEnd: DateTime = addToDateTime("2024-01-31T12:30:00.123456789-00:00", 1, DateTimeUnit.months)',
      'export let elapsed: Number = dateDiff("2024-01-01T00:00:00.123456789+02:00", "2024-01-01T00:00:01.123456789+02:00", DateTimeUnit.seconds)',
      'export let adjusted: DateTime = if invalid then addToDateTime("2024-01-01T00:00:00Z", 1.5, DateTimeUnit.seconds) else subtractFromDateTime("2024-01-01T00:00:00Z", -1, DateTimeUnit.days)',
      '```'
    ].join('\n');
    const result = transpileDocument({
      entryModuleId: 'datetime',
      modules: [{
        moduleId: 'datetime', sourcePath: 'datetime.amx', outputPath: 'generated/datetime.ts',
        sourceText, resolvedImports: []
      }]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;

    const artifactRoot = transpilerTestArtifactRoot();
    await mkdir(artifactRoot, { recursive: true });
    const fixtureDirectory = await mkdtemp(join(artifactRoot, 'datetime-parity-'));
    const sourceDirectory = join(fixtureDirectory, 'source');
    const generatedPath = join(fixtureDirectory, 'generated', 'datetime.ts');
    await mkdir(sourceDirectory, { recursive: true });
    await mkdir(dirname(generatedPath), { recursive: true });
    const sourcePath = join(sourceDirectory, 'datetime.amx');
    const validInputPath = join(sourceDirectory, 'valid.json');
    const invalidInputPath = join(sourceDirectory, 'invalid.json');
    const runtimeSpecifier = relative(dirname(generatedPath), join(process.cwd(), 'src', 'transpilerRuntime.ts')).split(sep).join('/');
    await Bun.write(sourcePath, sourceText);
    await Bun.write(validInputPath, 'false');
    await Bun.write(invalidInputPath, 'true');
    await Bun.write(generatedPath, result.modules[0].code.replace(
      "'openamx/transpiler-runtime'",
      `'${runtimeSpecifier}'`
    ));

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
    const compilerDiagnostics = ts.getPreEmitDiagnostics(ts.createProgram([generatedPath], compilerOptions));
    await Bun.write(join(fixtureDirectory, 'strict-compile.log'), compilerDiagnostics.length
      ? ts.formatDiagnosticsWithColorAndContext(compilerDiagnostics, {
        getCanonicalFileName: path => path,
        getCurrentDirectory: () => process.cwd(),
        getNewLine: () => '\n'
      })
      : 'PASS\n');
    expect(compilerDiagnostics.map(diagnostic => diagnostic.code)).toEqual([]);

    const projectSpecifier = relative(fixtureDirectory, process.cwd()).split(sep).join('/');
    const runner = join(fixtureDirectory, 'parity.ts');
    await Bun.write(runner, [
      "import { deepStrictEqual } from 'node:assert/strict';",
      "import { dirname, join } from 'node:path';",
      "import { fileURLToPath } from 'node:url';",
      `import { loadEntryModule } from '${projectSpecifier}/src/runtime/moduleLoader.ts';`,
      "import { run } from './generated/datetime.ts';",
      'const directory = dirname(fileURLToPath(import.meta.url));',
      'const sourcePath = join(directory, "source/datetime.amx");',
      'const capture = async (action: () => unknown | Promise<unknown>) => { try { await action(); return null; } catch (error) { const item = error as { code?: string; line?: number; column?: number; diagnostic?: { code?: string; line?: number; column?: number } }; return { code: item.code ?? item.diagnostic?.code, line: item.line ?? item.diagnostic?.line, column: item.column ?? item.diagnostic?.column }; } };',
      'const core = await loadEntryModule(sourcePath, { inputMappings: [`invalid=${join(directory, "source/valid.json")}`] });',
      'const generated = run({ invalid: false });',
      'const expected = Object.fromEntries(["created", "monthEnd", "elapsed", "adjusted"].map(name => [name, core.env.get(name)]));',
      'deepStrictEqual(generated.exports, expected);',
      'deepStrictEqual(generated.exports.monthEnd, "2024-02-29T12:30:00.123456789-00:00");',
      'deepStrictEqual(generated.exports.elapsed, 1);',
      'const coreFailure = await capture(() => loadEntryModule(sourcePath, { inputMappings: [`invalid=${join(directory, "source/invalid.json")}`] }));',
      'const generatedFailure = await capture(() => run({ invalid: true }));',
      'deepStrictEqual(generatedFailure, coreFailure);',
      'if (!generatedFailure || generatedFailure.code !== "AMX3002") throw new Error("Expected matching source-located DateTime integer validation errors");',
      'console.log(JSON.stringify({ exports: generated.exports, failure: generatedFailure }));',
      ''
    ].join('\n'));
    const execution = Bun.spawnSync([process.execPath, runner], {
      cwd: fixtureDirectory,
      stdout: 'pipe',
      stderr: 'pipe'
    });
    const stdout = Buffer.from(execution.stdout).toString('utf8');
    const stderr = Buffer.from(execution.stderr).toString('utf8');
    await Bun.write(join(fixtureDirectory, 'parity.stdout.log'), stdout);
    await Bun.write(join(fixtureDirectory, 'parity.stderr.log'), stderr);
    await Bun.write(join(fixtureDirectory, 'parity.exit-code.txt'), `${execution.exitCode}\n`);
    expect(execution.exitCode).toBe(0);
  });

  it('keeps DateTime builtins and DateTimeUnit outside TypeScript-block visibility', () => {
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath: 'entry.amx', outputPath: 'entry.ts',
        sourceText: ['```amx', 'let value: Number = 1', '```', '```ts', 'const unit = DateTimeUnit.years', 'const current = now()', '```', '```amx', 'export let result: Number = value', '```'].join('\n'),
        resolvedImports: []
      }]
    });
    expect(result.ok).toBe(false);
  });

  it('checks, evaluates, compiles, and compares example 17', async () => {
    const examplePath = join(process.cwd(), 'examples', '17_TypeScript_Blocks.amx');
    const sourceText = await readFile(examplePath, 'utf8');
    const core = await Bun.spawnSync([process.execPath, '-e', [
      `import { loadEntryModule } from ${JSON.stringify(join(process.cwd(), 'src', 'runtime', 'moduleLoader.ts'))};`,
      `const result = await loadEntryModule(${JSON.stringify(examplePath)});`,
      'console.log(JSON.stringify({ result: result.env.get("finalScore") }));'
    ].join('\n')], { cwd: process.cwd(), stdout: 'pipe', stderr: 'pipe' });
    expect(core.exitCode).toBe(0);
    expect(Buffer.from(core.stdout).toString('utf8')).toContain('"result":20');

    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath: 'examples/17_TypeScript_Blocks.amx',
        outputPath: '17_TypeScript_Blocks.ts', sourceText, resolvedImports: []
      }]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;

    const artifactRoot = transpilerTestArtifactRoot();
    const fixtureDirectory = await mkdtemp(join(artifactRoot, 'example-17-attempt-'));
    const generatedPath = join(fixtureDirectory, '17_TypeScript_Blocks.ts');
    await Bun.write(generatedPath, result.modules[0].code);
    const program = ts.createProgram([generatedPath], {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      strict: true,
      skipLibCheck: true,
      noEmit: true,
      allowImportingTsExtensions: true,
      types: []
    });
    const diagnostics = ts.getPreEmitDiagnostics(program);
    await Bun.write(join(fixtureDirectory, 'strict-compile.log'), diagnostics.length
      ? ts.formatDiagnosticsWithColorAndContext(diagnostics, {
        getCanonicalFileName: path => path,
        getCurrentDirectory: () => process.cwd(),
        getNewLine: () => '\n'
      })
      : 'PASS\n');
    expect(diagnostics.map(diagnostic => diagnostic.code)).toEqual([]);

    const generated = await Bun.spawnSync([process.execPath, '-e', [
      `import { run } from ${JSON.stringify(generatedPath)};`,
      'console.log(JSON.stringify(run({}).exports));'
    ].join('\n')], { cwd: fixtureDirectory, stdout: 'pipe', stderr: 'pipe' });
    const generatedOutput = Buffer.from(generated.stdout).toString('utf8');
    const generatedError = Buffer.from(generated.stderr).toString('utf8');
    await Bun.write(join(fixtureDirectory, 'parity.stdout.log'), generatedOutput);
    await Bun.write(join(fixtureDirectory, 'parity.stderr.log'), generatedError);
    await Bun.write(join(fixtureDirectory, 'parity.exit-code.txt'), `${generated.exitCode}\n`);
    expect(generated.exitCode).toBe(0);
    expect(generatedOutput).toContain('"finalScore":20');
  });

  it('attaches source identity to parser failures', () => {
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath: 'broken.amx', outputPath: 'broken.ts', resolvedImports: [],
        sourceText: '```amx\nlet value: String = "unterminated\n```'
      }]
    });
    expect(result).toMatchObject({
      ok: false,
      diagnostics: [{ code: 'AMX3006', file: 'broken.amx', line: 2 }]
    });
  });

  it('lowers records, enums, functions, matches, loops, and constructors', () => {
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath: 'ast.amx', outputPath: 'ast.ts', resolvedImports: [],
        sourceText: [
          '```amx', 'type Point {', '  x: Number', '  y: Number', '}',
          'enum State = {', '  READY', '  FAILED', '}',
          'fn square(value: Number): Number = value ^ 2',
          'let values: Number[] = for item in [1 to 3] {', '  return square(item)', '}',
          'let selected: Number = match true {', '  case true => 7', '  default => 0', '}',
          'let point: Point = Point { x = values[1], y = selected }',
          'export let result: Number = point.x + point.y', '```'
        ].join('\n')
      }]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    const code = result.modules[0].code;
    expect(code).toContain('interface __amx_');
    expect(code).toContain('function __amx_');
    expect(code).toContain('Object.freeze({');
    expect(code).toContain('__amxIterate<number>');
    expect(code).toContain('new Map<string, unknown>');
  });

  it('emits resolved imports in dependency-first initialization order', () => {
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [
        {
          moduleId: 'entry', sourcePath: 'project/main.amx', outputPath: 'gen/reports/main.ts',
          sourceText: '```amx\nimport { base, double } from "../lib.amx"\nexport let total: Number = double(base)\n```',
          resolvedImports: [{ importPath: '../lib.amx', moduleId: 'lib' }]
        },
        {
          moduleId: 'lib', sourcePath: 'project/lib.amx', outputPath: 'gen/lib.ts',
          sourceText: '```amx\nexport let base: Number = 5\nexport fn double(value: Number): Number = value * 2\n```',
          resolvedImports: []
        }
      ]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    expect(result.modules.map(module => module.moduleId)).toEqual(['lib', 'entry']);
    expect(result.modules[1].code).toContain('from "../lib.ts"');
    expect(result.modules[1].code).toContain('__amxInitialize as __amxInit_');
  });

  it('rejects cyclic, missing-target, and unreachable in-memory graphs', () => {
    const cycle = transpileDocument({
      entryModuleId: 'entry',
      modules: [
        {
          moduleId: 'entry', sourcePath: 'entry.amx', outputPath: 'entry.ts',
          sourceText: '```amx\nimport { value } from "./dep.amx"\n```',
          resolvedImports: [{ importPath: './dep.amx', moduleId: 'dep' }]
        },
        {
          moduleId: 'dep', sourcePath: 'dep.amx', outputPath: 'dep.ts',
          sourceText: '```amx\nimport { value } from "./entry.amx"\nexport let value: Number = 1\n```',
          resolvedImports: [{ importPath: './entry.amx', moduleId: 'entry' }]
        }
      ]
    });
    expect(cycle).toMatchObject({ ok: false, diagnostics: [{ code: 'AMX5003', file: 'entry.amx' }] });

    const missingTarget = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath: 'entry.amx', outputPath: 'entry.ts',
        sourceText: '```amx\nimport { value } from "./dep.amx"\n```',
        resolvedImports: [{ importPath: './dep.amx', moduleId: 'missing' }]
      }]
    });
    expect(missingTarget).toMatchObject({ ok: false, diagnostics: [{ code: 'AMX5001', file: 'entry.amx' }] });

    const unreachable = transpileDocument({
      entryModuleId: 'entry',
      modules: [
        { moduleId: 'entry', sourcePath: 'entry.amx', outputPath: 'entry.ts', sourceText: '', resolvedImports: [] },
        { moduleId: 'unused', sourcePath: 'unused.amx', outputPath: 'unused.ts', sourceText: '', resolvedImports: [] }
      ]
    });
    expect(unreachable).toMatchObject({ ok: false, diagnostics: [{ code: 'AMX5001', file: 'unused.amx' }] });
  });

  it('marks imported list mutation helpers immutable', () => {
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [
        {
          moduleId: 'entry', sourcePath: 'project/main.amx', outputPath: 'main.ts',
          sourceText: '```amx\nimport { values } from "./lib.amx"\nadd 2 to values\n```',
          resolvedImports: [{ importPath: './lib.amx', moduleId: 'lib' }]
        },
        {
          moduleId: 'lib', sourcePath: 'project/lib.amx', outputPath: 'lib.ts',
          sourceText: '```amx\nexport let values: Number[] = [1]\n```', resolvedImports: []
        }
      ]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    expect(result.modules[1].code).toContain('targetName: "values", mutable: false');
  });

  it('emits recursive input descriptors for imported records', () => {
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [
        {
          moduleId: 'entry', sourcePath: 'project/main.amx', outputPath: 'gen/main.ts',
          sourceText: '```amx\nimport { Payload } from "./types.amx"\ninput payload: Payload\nexport let amount: Number = payload.amount\n```',
          resolvedImports: [{ importPath: './types.amx', moduleId: 'types' }]
        },
        {
          moduleId: 'types', sourcePath: 'project/types.amx', outputPath: 'gen/types.ts',
          sourceText: '```amx\nexport type Payload {\n  amount: Number\n  note?: String?\n}\n```', resolvedImports: []
        }
      ]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    const entryCode = result.modules[1].code;
    expect(entryCode).toContain('payload: __AMXExternal_');
    expect(entryCode).toContain('recordName: "Payload"');
    expect(entryCode).toContain("kind: 'number'");
    expect(entryCode).toContain('__amxValidateValue<__AMXValidatedInputs>');
    expect(result.modules[0].code).toContain('export interface __AMXExternal_');
  });

  it('uses declaration-visible units for imported measurement record inputs', () => {
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [
        {
          moduleId: 'entry', sourcePath: 'project/main.amx', outputPath: 'main.ts',
          sourceText: '```amx\nimport { Payload } from "./types.amx"\ninput payload: Payload\nexport let ready: Boolean = true\n```',
          resolvedImports: [{ importPath: './types.amx', moduleId: 'types' }]
        },
        {
          moduleId: 'types', sourcePath: 'project/types.amx', outputPath: 'types.ts',
          sourceText: '```amx\nimport { Length, meter, centimeter } from "./units.amx"\nexport type Payload {\n  distance: Length\n}\n```',
          resolvedImports: [{ importPath: './units.amx', moduleId: 'units' }]
        },
        {
          moduleId: 'units', sourcePath: 'project/units.amx', outputPath: 'units.ts',
          sourceText: '```amx\nexport dimension Length\nexport unit meter: Length\nexport unit centimeter = 0.01 * meter\n```',
          resolvedImports: []
        }
      ]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    const entryCode = result.modules.find(module => module.moduleId === 'entry')!.code;
    expect(entryCode).toContain('dimensionName: "Length"');
    expect(entryCode).toContain('"meter": { identity:');
    expect(entryCode).toContain('"centimeter": { identity:');
  });

  it('mangles wrapper-like AMX names and is deterministic across checkout roots', () => {
    const make = (sourcePath: string) => transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath, outputPath: 'generated/main.ts', resolvedImports: [],
        sourceText: '```amx\nexport let run: Number = 1\nexport let AMXRunInputs: Number = 2\nexport let AMXRunExports: Number = 3\n```'
      }]
    });
    const first = make('C:/worktree-one/main.amx');
    const second = make('D:/worktree-two/main.amx');
    expect(first).toMatchObject({ ok: true });
    expect(second).toMatchObject({ ok: true });
    if (!first.ok || !second.ok) return;
    expect(first.modules[0].code).toBe(second.modules[0].code);
    expect(first.modules[0].code).toContain('"run":');
    expect(first.modules[0].code).toContain('"AMXRunInputs":');
    expect(first.modules[0].code).toContain('"AMXRunExports":');
    expect(first.modules[0].code).not.toContain('C:/worktree-one');
    expect(first.modules[0].code).not.toContain('D:/worktree-two');
  });

  it('emits table/chart snapshots and structured-v2 diagram declarations', () => {
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry', sourcePath: 'views.amx', outputPath: 'views.ts', resolvedImports: [],
        sourceText: [
          '```amx', 'type Row {', '  x: Number', '  y: Number', '}',
          'let rows: Row[] = [Row { x = 1, y = 2 }]', 'let labels: String[] = ["A"]', 'let values: Number[] = [2]',
          'table data = table(rows) {', '  title: "Rows"', '  column x as "X"', '  column y as "Y"', '}',
          'chart trend = column(values) {', '  title: "Trend"', '  description: "Values"', '  labels: labels', '  series "Load"', '  showTable true', '}',
          'show data', 'show trend',
          'diagram scene {', '  title: "Scene"', '  description: "Initial frame"', '  width: 10', '  height: 10',
          '  time t from 0 to 1 duration 1',
          '  for item in values {', '    if item > 1 {', '      circle point {', '        cx: item', '        cy: t', '        r: 2', '        stroke: "#263238"', '        lineWidth: 1', '      }', '    }', '  }', '}', '```'
        ].join('\n')
      }]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    const code = result.modules[0].code;
    expect(code).toContain('__amxTableView("data"');
    expect(code).toContain('__amxChartView({ name: "trend"');
    expect(code).toContain('schema: \'structured-v2\'');
    expect(code).toContain('Number of elements in this diagram exceed the maximum (64)');
  });

  it('generates a strict multi-module oracle fixture with recursive inputs and ordered view parity', async () => {
    const unitsSource = [
      '```amx', 'export dimension Length', 'export unit meter: Length',
      'export unit centimeter = 0.01 * meter', '```', ''
    ].join('\n');
    const typesSource = [
      '```amx', 'import { Length, meter, centimeter } from "./units.amx"',
      'export enum Status = {', '  READY = "ready"', '  FAILED = "failed"', '}',
      'export enum Priority = {', '  LOW = 1', '  HIGH = 2', '}',
      'export type BaseRow {', '  label: String', '}',
      'export type Row extends BaseRow {', '  override label: String', '  value: Length', '  rating: Number = 7', '  measuredAt: DateTime', '  note?: String?', '}',
      'export type Payload {', '  distance: Length', '  status: Status', '  priority: Priority', '  observedAt: DateTime', '  locations: Row[]', '  labels: String?[]', '}',
      'diagram importedScene {',
      '  title: "Imported"', '  description: "Dependency frame"', '  width: 20', '  height: 10', '  time t from 0 to 1 duration 1',
      '  line axis {', '    x1: 0', '    y1: 0', '    x2: 10', '    y2: 10', '    stroke: "#263238"', '    lineWidth: 1', '    arrow: "end"', '  }',
      '  rectangle plate {', '    x: 1', '    y: 1', '    width: 4', '    height: 2', '    stroke: "#263238"', '    fill: "#ffffff"', '    lineWidth: 1', '  }',
      '  circle hub {', '    cx: 5', '    cy: 5', '    r: 1', '    stroke: "#263238"', '    lineWidth: 1', '  }',
      '  text caption {', '    x: 2', '    y: 2', '    value: "Dependency"', '    fill: "#263238"', '  }',
      '}',
      '```', ''
    ].join('\n');
    const source = [
      '---', 'title: Calculation', '---', 'This stays literal: {{ 1 + 1 }}', '```amx',
      'import { Payload, Priority, Row, Status } from "./types.amx"',
      'import { Length, meter, centimeter } from "./units.amx"',
      'input payload: Payload',
      'fn square(value: Number): Number = value ^ 2',
      'fn adjust(count: Number): Number {',
      '  let total = count',
      '  total = total + 1',
      '  count += 2',
      '  return total + count',
      '}',
      'let values: Number[] = for item in [1 to 3] {', '  return square(item)', '}',
      'let selected: Number = match 1 {', '  case 1 => values[1]', '  default => 0', '}',
      'let ready: Boolean = payload.status is Status',
      'let total: Number = sum(values)',
      'let totalText: String = "Total ${total}"',
      'let rows: Row[] = [Row { label = "A", value = 1 meter, measuredAt = "2024-02-29T12:30:00Z" }, Row { label = "B", value = 200 centimeter, measuredAt = "2024-02-29T13:30:00Z" }]',
      'table data = table(rows) {', '  title: "Rows"', '  column label as "Label"', '  column value as "Value"', '}',
      'chart trend = column(rows) {', '  title: "Trend"', '  description: "Values"', '  category: label', '  series value as "Load"', '  showTable total > 0', '}',
      'chart barTrend = bar(rows) {', '  title: "Bar"', '  description: "Ratings"', '  category: label', '  series rating as "Rating"', '}',
      'chart lineTrend = line(rows) {', '  title: "Line"', '  description: "Timeline"', '  x: measuredAt', '  series rating as "Rating"', '}',
      'chart scatterTrend = scatter(rows) {', '  title: "Scatter"', '  description: "Coordinates"', '  x: rating', '  y: rating', '  group: label', '}',
      'let scalarValues: Number[] = [1, 2]',
      'let scalarLabels: String[] = ["One", "Two"]',
      'chart scalarTrend = bar(scalarValues) {', '  title: "Scalar"', '  description: "Labels"', '  labels: scalarLabels', '  series "Value"', '}',
      'show data', 'add Row { label = "C", value = 3 meter, measuredAt = "2024-02-29T14:30:00Z" } to rows at 2', 'show data',
      'export let distanceMeters: Number = payload.distance / 1 meter',
      'export let converted: Length = payload.distance in centimeter',
      'export let result: Number = total + selected + distanceMeters + adjust(2)',
      'export let summary: String = totalText',
      'export let observedAt: DateTime = payload.observedAt',
      'export let firstLocationRating: Number = payload.locations[1].rating',
      'export let firstLocationNote: String? = payload.locations[1].note',
      'export let secondLabel: String? = payload.labels[2]',
      'diagram scene {', '  title: "Scene"', '  description: "Initial frame"', '  width: 100', '  height: 50', '  time t from 0 to 1 duration 1',
      '  for item in values {', '    if item > 2 {', '      circle point {', '        cx: item * 10', '        cy: t', '        r: 2', '        stroke: "#263238"', '        lineWidth: 1',
      '      }', '    }', '  }',
      '}', 'show trend',
      'show barTrend', 'show lineTrend', 'show scatterTrend', 'show scalarTrend',
      'export let readyExport: Boolean = ready',
      'export let distanceMetersAgain: Number = distanceMeters',
      '```', ''
    ].join('\n');
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [
        {
          moduleId: 'entry', sourcePath: 'project/main.amx', outputPath: 'main.ts', sourceText: source,
          resolvedImports: [
            { importPath: './types.amx', moduleId: 'types' },
            { importPath: './units.amx', moduleId: 'units' }
          ]
        },
        {
          moduleId: 'types', sourcePath: 'project/types.amx', outputPath: 'types.ts', sourceText: typesSource,
          resolvedImports: [{ importPath: './units.amx', moduleId: 'units' }]
        },
        { moduleId: 'units', sourcePath: 'project/units.amx', outputPath: 'units.ts', sourceText: unitsSource, resolvedImports: [] }
      ]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;
    const entryCode = result.modules.find(module => module.moduleId === 'entry')!.code;
    const typesCode = result.modules.find(module => module.moduleId === 'types')!.code;
    expect(entryCode).toContain('// This stays literal: {{ 1 + 1 }}');
    expect(entryCode).toContain('__amxDiagramView(');
    expect(typesCode).toContain(`__AMXMeasurementInput<${JSON.stringify(JSON.stringify(['units.ts', 'Length']))}>`);
    expect(entryCode.split('\n').filter(line => line.includes('1 + 1')).every(line => line.trimStart().startsWith('//'))).toBe(true);

    const artifactRoot = transpilerTestArtifactRoot();
    const fixtureDirectory = join(artifactRoot, 'fixtures');
    await mkdir(fixtureDirectory, { recursive: true });
    await Bun.write(join(fixtureDirectory, 'main.amx'), source);
    await Bun.write(join(fixtureDirectory, 'types.amx'), typesSource);
    await Bun.write(join(fixtureDirectory, 'units.amx'), unitsSource);
    await Bun.write(join(fixtureDirectory, 'payload.json'), JSON.stringify({
      distance: { value: 1.5, unit: 'meter' }, status: 'ready', priority: 2,
      observedAt: '2024-02-29T12:30:00Z',
      locations: [{ label: 'Site A', value: { value: 500, unit: 'centimeter' }, measuredAt: '2024-02-29T12:30:00Z' }],
      labels: ['First', null]
    }));
    await Bun.write(join(fixtureDirectory, 'invalid-payload.json'), JSON.stringify({
      distance: { value: 1.5, unit: 'meter' }, status: 'unknown', priority: 2,
      observedAt: '2024-02-29T12:30:00Z',
      locations: [{ label: 'Site A', value: { value: 500, unit: 'centimeter' }, measuredAt: '2024-02-29T12:30:00Z' }],
      labels: ['First', null]
    }));
    for (const module of result.modules) {
      const target = join(fixtureDirectory, module.outputPath);
      await mkdir(dirname(target), { recursive: true });
      await Bun.write(target, module.code);
    }
    await Bun.write(join(fixtureDirectory, 'oracle.ts'), [
      "import { deepStrictEqual } from 'node:assert/strict';",
      "import { dirname, join } from 'node:path';",
      "import { fileURLToPath } from 'node:url';",
      "import { loadEntryModule } from '../../../../../../src/runtime/moduleLoader.ts';",
      "import { run } from './main.ts';",
      'const directory = dirname(fileURLToPath(import.meta.url));',
      'const amx = await loadEntryModule(join(directory, "main.amx"), { inputMappings: [`payload=${join(directory, "payload.json")}`] });',
      'const payload = { payload: { distance: { value: 1.5, unit: "meter" }, status: "ready", priority: 2, observedAt: "2024-02-29T12:30:00Z", locations: [{ label: "Site A", value: { value: 500, unit: "centimeter" }, measuredAt: "2024-02-29T12:30:00Z" }], labels: ["First", null] } } as unknown as Parameters<typeof run>[0];',
      'const generated = run(payload);',
      'const replay = run(payload);',
      'if (replay.exports === generated.exports || replay.views === generated.views) throw new Error("Generated run state was reused");',
      'function normalizeVector(vector: unknown): unknown { if (!vector || typeof vector !== "object") return vector; return Object.fromEntries(Object.entries(vector).map(([identity, exponent]) => { let name = identity; try { const key = JSON.parse(identity) as unknown; if (Array.isArray(key) && typeof key[1] === "string") name = key[1]; } catch {} return [name, exponent]; })); }',
      'function normalize(value: unknown): unknown { if (Array.isArray(value)) return value.map(normalize); if (!value || typeof value !== "object") return value; const result: Record<string, unknown> = {}; for (const [key, item] of Object.entries(value)) { if (key === "vector") result[key] = normalizeVector(item); else if (key === "factors" && Array.isArray(item)) result[key] = item.map(factor => { const entry = factor as { name: string; exponent: number }; return { name: entry.name, exponent: entry.exponent }; }); else result[key] = normalize(item); } return result; }',
      'deepStrictEqual(normalize(generated.exports), normalize({ result: amx.env.get("result"), readyExport: amx.env.get("readyExport"), distanceMeters: amx.env.get("distanceMeters"), converted: amx.env.get("converted"), summary: amx.env.get("summary"), observedAt: amx.env.get("observedAt"), firstLocationRating: amx.env.get("firstLocationRating"), firstLocationNote: amx.env.get("firstLocationNote"), secondLabel: amx.env.get("secondLabel"), distanceMetersAgain: amx.env.get("distanceMetersAgain") }));',
      'const events: Array<{ moduleOrder: number; documentNodeIndex: number; statementIndex: number; view: unknown }> = [];',
      'for (const emission of amx.viewEmissions) {',
      '  if (emission.kind === "table") {',
      '    const columns = emission.declaration.options.filter(option => option.type === "tableColumnOption").map(option => ({ field: option.field, label: option.label }));',
      '    const title = emission.declaration.options.find(option => option.type === "viewTitleOption")?.value ?? emission.name;',
      '    const rows = emission.data.map(item => columns.map(column => (item as Record<string, unknown>)[column.field] ?? null));',
      '    events.push({ moduleOrder: 1, documentNodeIndex: emission.documentNodeIndex, statementIndex: emission.statementIndex, view: { kind: "table", name: emission.name, title, description: "", columns, rows } });',
      '  } else {',
      '    const title = emission.declaration.options.find(option => option.type === "viewTitleOption")?.value ?? emission.name;',
      '    const description = emission.declaration.options.find(option => option.type === "viewDescriptionOption")?.value ?? "";',
      '    events.push({ moduleOrder: 1, documentNodeIndex: emission.documentNodeIndex, statementIndex: emission.statementIndex, view: { kind: "chart", name: emission.name, chartKind: emission.declaration.kind, title, description, data: emission.data, ...(emission.labels === undefined ? {} : { labels: emission.labels }), ...(emission.headings === undefined ? {} : { headings: emission.headings }), ...(emission.measurementDescriptors?.length ? { measurementDescriptors: emission.measurementDescriptors } : {}), showTable: emission.showTable } });',
      '  }',
      '}',
      'for (const { model } of amx.diagramEmissions) {',
      '  const elements = model.initialFrame.elements.map(element => { const { source, ...primitive } = element; return primitive; });',
      '  events.push({ moduleOrder: model.file?.endsWith("types.amx") ? 0 : 1, documentNodeIndex: model.documentNodeIndex, statementIndex: model.statementIndex, view: { kind: "diagram", schema: "structured-v2", name: model.name, title: model.title, description: model.description, canvas: model.canvas, timeline: model.timeline, initialFrame: { time: model.initialFrame.time, elements } } });',
      '}',
      'events.sort((left, right) => left.moduleOrder - right.moduleOrder || left.documentNodeIndex - right.documentNodeIndex || left.statementIndex - right.statementIndex);',
      'deepStrictEqual(normalize(generated.views), normalize(events.map(event => event.view)));',
      'let generatedInputCode = ""; try { run({ payload: { distance: { value: 1.5, unit: "meter" }, status: "unknown" } } as unknown as Parameters<typeof run>[0]); } catch (error) { generatedInputCode = (error as { code?: string }).code ?? ""; }',
      'let amxInputCode = ""; try { await loadEntryModule(join(directory, "main.amx"), { inputMappings: [`payload=${join(directory, "invalid-payload.json")}`] }); } catch (error) { amxInputCode = (error as { code?: string }).code ?? ""; }',
      'if (generatedInputCode !== "AMX4003" || amxInputCode !== generatedInputCode) throw new Error(`Input diagnostic mismatch: ${generatedInputCode} !== ${amxInputCode}`);',
      'console.log(JSON.stringify({ exports: generated.exports, views: generated.views, generatedInputCode, amxInputCode }));',
      ''
    ].join('\n'));
  });

  it('uses graph-wide Measurement identities for imported units and equal-vector aliases', async () => {
    const libraryOutputPath = 'libraries/travel-measurements.ts';
    const librarySource = [
      '```amx',
      'export dimension Length',
      'export dimension Time',
      'export dimension Speed = Length / Time',
      'export dimension SpeedAlias = Length / Time',
      'export unit meter: Length',
      'export unit kilometer = 1000 * meter',
      'export unit second: Time',
      'export unit hour = 3600 * second',
      'export unit kilometer_per_hour = kilometer / hour',
      'export unit kilometer_per_hour_alias = kilometer_per_hour',
      'export fn averageSpeed(distance: Length, duration: Time): Speed = round((distance / duration) in kilometer_per_hour, 2)',
      'export fn averageSpeedAlias(distance: Length, duration: Time): SpeedAlias = round((distance / duration) in kilometer_per_hour_alias, 2)',
      '```', ''
    ].join('\n');
    const entrySource = [
      '```amx',
      'import { Speed, SpeedAlias, averageSpeed, averageSpeedAlias, meter, second } from "./libraries/travel-measurements.amx"',
      'export let averageSpeedResult: Speed = averageSpeed(1500 meter, 120 second)',
      'export let averageSpeedAliasResult: SpeedAlias = averageSpeedAlias(1500 meter, 120 second)',
      '```', ''
    ].join('\n');
    const modules = [
      {
        moduleId: 'entry', sourcePath: 'C:/primary/project/16_TypeScript_Transpilation.amx',
        outputPath: '16_TypeScript_Transpilation.ts', sourceText: entrySource,
        resolvedImports: [{ importPath: './libraries/travel-measurements.amx', moduleId: 'travel' }]
      },
      {
        moduleId: 'travel', sourcePath: 'C:/primary/project/libraries/travel-measurements.amx',
        outputPath: libraryOutputPath, sourceText: librarySource, resolvedImports: []
      }
    ];
    const result = transpileDocument({ entryModuleId: 'entry', modules });
    const alternateRoots = transpileDocument({
      entryModuleId: 'entry',
      modules: [...modules].reverse().map(module => ({
        ...module,
        sourcePath: module.sourcePath.replace('C:/primary/', 'D:/other-checkout/')
      }))
    });
    expect(result).toMatchObject({ ok: true });
    expect(alternateRoots).toMatchObject({ ok: true });
    if (!result.ok || !alternateRoots.ok) return;

    const entryCode = result.modules.find(module => module.moduleId === 'entry')!.code;
    const libraryCode = result.modules.find(module => module.moduleId === 'travel')!.code;
    const brand = (name: string) => JSON.stringify(JSON.stringify([libraryOutputPath, name]));
    const lengthBrand = brand('Length');
    const timeBrand = brand('Time');
    const speedBrand = brand('Speed');
    expect(lengthBrand).not.toBe(timeBrand);
    expect(lengthBrand).not.toBe(speedBrand);
    expect(timeBrand).not.toBe(speedBrand);
    expect(libraryCode).toContain(`arg_0_distance: __AMXMeasurement<${lengthBrand}>`);
    expect(libraryCode).toContain(`arg_1_duration: __AMXMeasurement<${timeBrand}>`);
    expect(libraryCode).toContain(`): __AMXMeasurement<${speedBrand}> {`);
    const entryType = (name: string) => `__amx_${Array.from('16_TypeScript_Transpilation.ts', character => character.codePointAt(0)!.toString(16)).join('_')}_${name}`;
    expect(entryCode).toContain(`as (arg0: ${entryType('Length')}, arg1: ${entryType('Time')}) => __AMXMeasurement<${speedBrand}>;`);
    expect(entryCode).toContain(`as unknown as ${entryType('Length')}`);
    expect(entryCode).toContain(`as unknown as ${entryType('Time')}`);
    expect(entryCode).toContain(`averageSpeedResult: __AMXMeasurement<${speedBrand}>`);
    expect(entryCode).toContain(`averageSpeedAliasResult: __AMXMeasurement<${speedBrand}>`);
    for (const module of result.modules) {
      expect(alternateRoots.modules.find(candidate => candidate.outputPath === module.outputPath)?.code)
        .toBe(module.code);
    }

    const artifactRoot = transpilerTestArtifactRoot();
    const fixtureDirectory = join(artifactRoot, 'measurement-identity');
    const sourceDirectory = join(fixtureDirectory, 'source');
    await mkdir(join(sourceDirectory, 'libraries'), { recursive: true });
    await mkdir(join(fixtureDirectory, 'generated'), { recursive: true });
    await Bun.write(join(sourceDirectory, '16_TypeScript_Transpilation.amx'), entrySource);
    await Bun.write(join(sourceDirectory, 'libraries', 'travel-measurements.amx'), librarySource);
    for (const module of result.modules) {
      const target = join(fixtureDirectory, 'generated', module.outputPath);
      await mkdir(dirname(target), { recursive: true });
      await Bun.write(target, module.code);
    }
    const projectSpecifier = relative(fixtureDirectory, process.cwd()).split(sep).join('/');
    await Bun.write(join(fixtureDirectory, 'oracle.ts'), [
      "import { deepStrictEqual } from 'node:assert/strict';",
      "import { dirname, join } from 'node:path';",
      "import { fileURLToPath } from 'node:url';",
      `import { loadEntryModule } from '${projectSpecifier}/src/runtime/moduleLoader.ts';`,
      "import { run } from './generated/16_TypeScript_Transpilation.ts';",
      'const directory = dirname(fileURLToPath(import.meta.url));',
      'const amx = await loadEntryModule(join(directory, "source/16_TypeScript_Transpilation.amx"));',
      'const generated = run({});',
      'const measurement = (value: unknown) => value as { value: number; unit: { text: string } };',
      'const actual = Object.fromEntries(Object.entries(generated.exports).map(([name, value]) => { const result = measurement(value); return [name, { value: result.value, unit: result.unit.text }]; }));',
      'const expected = Object.fromEntries(["averageSpeedResult", "averageSpeedAliasResult"].map(name => { const result = measurement(amx.env.get(name)); return [name, { value: result.value, unit: result.unit.text }]; }));',
      'deepStrictEqual(Object.keys(generated.exports).sort(), ["averageSpeedAliasResult", "averageSpeedResult"]);',
      'deepStrictEqual(actual, expected);',
      'deepStrictEqual(actual.averageSpeedResult, { value: 45, unit: "kilometer_per_hour" });',
      'deepStrictEqual(actual.averageSpeedAliasResult, { value: 45, unit: "kilometer_per_hour_alias" });',
      'console.log(JSON.stringify({ exports: actual }));',
      ''
    ].join('\n'));
  });

  it('strict-compiles imported Asset and travel measurement modules against the interpreter', async () => {
    const projectRoot = process.cwd();
    const entrySource = [
      '```amx',
      'import { Asset, FailureMode } from "./libraries/asset-management.amx"',
      'import { Speed, averageSpeed, meter, second } from "./libraries/travel-measurements.amx"',
      'input asset: Asset',
      'export let assetName: String = asset.name',
      'export let averageSpeedResult: Speed = averageSpeed(1500 meter, 120 second)',
      '```',
      ''
    ].join('\n');
    const assetSource = await readFile(join(projectRoot, 'examples', 'libraries', 'asset-management.amx'), 'utf8');
    const measurementSource = await readFile(join(projectRoot, 'examples', 'libraries', 'travel-measurements.amx'), 'utf8');
    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [
        {
          moduleId: 'entry', sourcePath: 'project/16_TypeScript_Transpilation.amx',
          outputPath: '16_TypeScript_Transpilation.ts', sourceText: entrySource,
          resolvedImports: [
            { importPath: './libraries/asset-management.amx', moduleId: 'assets' },
            { importPath: './libraries/travel-measurements.amx', moduleId: 'measurements' }
          ]
        },
        {
          moduleId: 'assets', sourcePath: 'project/libraries/asset-management.amx',
          outputPath: 'libraries/asset-management.ts', sourceText: assetSource, resolvedImports: []
        },
        {
          moduleId: 'measurements', sourcePath: 'project/libraries/travel-measurements.amx',
          outputPath: 'libraries/travel-measurements.ts', sourceText: measurementSource, resolvedImports: []
        }
      ]
    });
    expect(result).toMatchObject({ ok: true });
    if (!result.ok) return;

    const artifactRoot = transpilerTestArtifactRoot();
    const fixtureDirectory = join(artifactRoot, 'measurement-identity-retained');
    const sourceDirectory = join(fixtureDirectory, 'source');
    await mkdir(join(sourceDirectory, 'libraries'), { recursive: true });
    await mkdir(join(fixtureDirectory, 'generated'), { recursive: true });
    await Bun.write(join(sourceDirectory, '16_TypeScript_Transpilation.amx'), entrySource);
    await Bun.write(join(sourceDirectory, 'libraries', 'asset-management.amx'), assetSource);
    await Bun.write(join(sourceDirectory, 'libraries', 'travel-measurements.amx'), measurementSource);
    for (const module of result.modules) {
      const target = join(fixtureDirectory, 'generated', module.outputPath);
      await mkdir(dirname(target), { recursive: true });
      await Bun.write(target, module.code);
    }
    const projectSpecifier = relative(fixtureDirectory, projectRoot).split(sep).join('/');
    const assetPath = JSON.stringify(join(projectRoot, 'examples', 'data', 'asset.json'));
    await Bun.write(join(fixtureDirectory, 'oracle.ts'), [
      "import { deepStrictEqual } from 'node:assert/strict';",
      "import { dirname, join } from 'node:path';",
      "import { fileURLToPath } from 'node:url';",
      `import { loadEntryModule } from '${projectSpecifier}/src/runtime/moduleLoader.ts';`,
      "import { run } from './generated/16_TypeScript_Transpilation.ts';",
      'const directory = dirname(fileURLToPath(import.meta.url));',
      `const assetPath = ${assetPath};`,
      'const amx = await loadEntryModule(join(directory, "source/16_TypeScript_Transpilation.amx"), { inputMappings: [`asset=${assetPath}`] });',
      'const generated = run({ asset: amx.env.get("asset") } as Parameters<typeof run>[0]);',
      'const amxSpeed = amx.env.get("averageSpeedResult") as { value: number; unit: { text: string } };',
      'const generatedSpeed = generated.exports.averageSpeedResult as unknown as { value: number; unit: { text: string } };',
      'deepStrictEqual(Object.keys(generated.exports).sort(), ["assetName", "averageSpeedResult"]);',
      'deepStrictEqual(generated.exports.assetName, amx.env.get("assetName"));',
      'deepStrictEqual([generatedSpeed.value, generatedSpeed.unit.text], [amxSpeed.value, amxSpeed.unit.text]);',
      'deepStrictEqual([generatedSpeed.value, generatedSpeed.unit.text], [45, "kilometer_per_hour"]);',
      'console.log(JSON.stringify({ exports: { assetName: generated.exports.assetName, averageSpeedResult: generatedSpeed } }));',
      ''
    ].join('\n'));
  });
});
