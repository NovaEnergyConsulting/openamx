import { describe, expect, it } from 'bun:test';
import { readFileSync } from 'node:fs';
import { parse } from 'csv-parse/sync';
import { AmxError } from '../src/diagnostics/errors';
import { parseAmxBlock } from '../src/language/amx-module';
import { parseExpression } from '../src/parser/parseExpression';
import { parseAmxExpression } from '../src/parser/langiumAdapter';
import { parseDocumentText } from '../src/parser/parseDocument';
import { Environment } from '../src/runtime/environment';
import { evaluateExpression } from '../src/runtime/evaluateExpression';
import { checkDocument } from '../src/typechecker/checkDocument';
import { transpileDocument } from '../src/transpiler';
import { editorCompletionFacts, prepareEditorCompletion } from '../src/editor/completion';
import { editorHighlightFacts } from '../src/editor/highlighting';
import { editorSignatureHelpFacts } from '../src/editor/signatureHelp';
import { editorSymbolFacts } from '../src/editor/symbols';
import {
  NATIVE_API_CATALOG,
  NATIVE_API_EXCLUSIONS,
  NATIVE_API_INTEGRITY,
  NATIVE_API_VERSION,
  NATIVE_MEASUREMENT_RULE_IDS,
  nativeMeasurementRuleForPath,
  type NativeApiInventoryRow
} from '../src/numeric/nativeApi';
import { assertNativeApiCatalogConsistent, type NativeApiConsistencyInput } from '../scripts/check-native-api-catalog';

function document(source: string) {
  return parseDocumentText(`\`\`\`amx\n${source}\n\`\`\`\n`);
}

function expectAmxError(action: () => unknown, code: string): AmxError {
  try {
    action();
  } catch (error) {
    expect(error).toBeInstanceOf(AmxError);
    expect((error as AmxError).code).toBe(code);
    return error as AmxError;
  }
  throw new Error(`Expected ${code} but no error was thrown`);
}

function catalogSnapshot(): NativeApiConsistencyInput {
  const inventory = parse(
    readFileSync('planning/sprints/0153-v27-numpy-ts-qualification/api-inventory.csv', 'utf8'),
    { columns: true, skip_empty_lines: true, bom: true }
  ) as NativeApiInventoryRow[];
  return {
    packageVersion: NATIVE_API_VERSION,
    packageIntegrity: NATIVE_API_INTEGRITY,
    inventory,
    catalog: NATIVE_API_CATALOG,
    exclusions: NATIVE_API_EXCLUSIONS
  };
}

describe('V0.27 qualified native API catalog', () => {
  it('covers the accepted canonical calls and preserves each inventory row', () => {
    expect(NATIVE_API_CATALOG).toHaveLength(406);
    expect(NATIVE_API_CATALOG.reduce((count, call) => count + call.provenance.length, 0)).toBe(1203);
    expect(NATIVE_API_EXCLUSIONS).toHaveLength(844);
    expect(new Set(NATIVE_API_CATALOG.map(call => call.path)).size).toBe(406);
    expect(() => assertNativeApiCatalogConsistent(catalogSnapshot())).not.toThrow();
  });

  it('assigns one valid Measurement rule to every path and fixes the FFT boundary', () => {
    const validRules = new Set<string>(NATIVE_MEASUREMENT_RULE_IDS);
    expect(NATIVE_API_CATALOG.every(operation => validRules.has(operation.measurementRule))).toBe(true);
    for (const operation of NATIVE_API_CATALOG) {
      expect(operation.measurementRule).toBe(nativeMeasurementRuleForPath(operation.path));
    }
    for (const operation of NATIVE_API_CATALOG.filter(item => item.path.startsWith('an.fft.'))) {
      const expected = operation.path === 'an.fft.fftshift' || operation.path === 'an.fft.ifftshift'
        ? 'fft-shift'
        : 'fft-reject';
      expect(operation.measurementRule).toBe(expected);
    }

    const staleRule = NATIVE_API_CATALOG.map((operation, index) => index === 0
      ? { ...operation, measurementRule: 'reject' as const }
      : operation);
    expect(() => assertNativeApiCatalogConsistent({
      ...catalogSnapshot(),
      catalog: staleRule
    })).toThrow(/Measurement rule/);
  });

  it('records every scalar element category admitted by FFT dtype unions', () => {
    const fft = NATIVE_API_CATALOG.find(operation => operation.path === 'an.fft.fft');
    expect(fft).toBeDefined();
    for (const signature of fft!.signatures) {
      expect(new Set(signature.resultElementCategories)).toEqual(new Set(['boolean', 'complex', 'number']));
    }
  });

  it('records and validates only catalog-driven native result-shape rules', () => {
    expect(NATIVE_API_CATALOG.find(operation => operation.path === 'an.abs')?.resultShapeRule)
      .toBe('scalar-preserving');
    expect(NATIVE_API_CATALOG.find(operation => operation.path === 'an.multiply')?.resultShapeRule)
      .toBe('scalar-preserving');
    expect(NATIVE_API_CATALOG.find(operation => operation.path === 'an.sqrt')?.resultShapeRule)
      .toBe('scalar-preserving');
    expect(NATIVE_API_CATALOG.find(operation => operation.path === 'an.add')?.resultShapeRule)
      .toBe('scalar-preserving');
    expect(NATIVE_API_CATALOG.find(operation => operation.path === 'an.less')?.resultShapeRule)
      .toBe('scalar-preserving');
    expect(NATIVE_API_CATALOG.find(operation => operation.path === 'an.all')?.resultShapeRule).toBeUndefined();
    expect(NATIVE_API_CATALOG.find(operation => operation.path === 'an.sum')?.resultShapeRule).toBeUndefined();
    expect(NATIVE_API_CATALOG.find(operation => operation.path === 'an.random.random')?.resultShapeRule)
      .toBe('optional-size');

    const stale = NATIVE_API_CATALOG.map(operation => operation.path === 'an.abs'
      ? { ...operation, resultShapeRule: undefined }
      : operation);
    expect(() => assertNativeApiCatalogConsistent({
      ...catalogSnapshot(),
      catalog: stale
    })).toThrow(/result-shape rule/);
  });

  it('rejects package-version drift, missing or stale entries, duplicates, and undeclared calls', () => {
    const snapshot = catalogSnapshot();
    expect(() => assertNativeApiCatalogConsistent({ ...snapshot, packageVersion: '1.8.1' })).toThrow(/version/);
    expect(() => assertNativeApiCatalogConsistent({ ...snapshot, catalog: snapshot.catalog.slice(1) })).toThrow(/coverage mismatch/);

    const stale = snapshot.catalog.map((entry, index) => index === 0
      ? { ...entry, signatures: [{ ...entry.signatures[0]!, declaration: '() => unknown' }, ...entry.signatures.slice(1)] }
      : entry);
    expect(() => assertNativeApiCatalogConsistent({ ...snapshot, catalog: stale })).toThrow(/signature/);
    const staleCategories = snapshot.catalog.map((entry, index) => index === 0
      ? {
        ...entry,
        signatures: entry.signatures.map((signature, signatureIndex) => signatureIndex === 0
          ? {
            ...signature,
            parameters: signature.parameters.map((parameter, parameterIndex) => parameterIndex === 0
              ? { ...parameter, categories: ['string'] as const }
              : parameter)
          }
          : signature)
      }
      : entry);
    expect(() => assertNativeApiCatalogConsistent({ ...snapshot, catalog: staleCategories })).toThrow(/signature metadata/);
    expect(() => assertNativeApiCatalogConsistent({ ...snapshot, catalog: [...snapshot.catalog, snapshot.catalog[0]!] })).toThrow(/duplicate/);
    expect(() => assertNativeApiCatalogConsistent({
      ...snapshot,
      catalog: [...snapshot.catalog, { ...snapshot.catalog[0]!, path: 'an.undeclared' }]
    })).toThrow(/undeclared/);
  });

  it('parses qualified calls with complete paths and original token locations', () => {
    const fallback = parseExpression('an.linalg.inv(matrix)', { line: 4, column: 7 });
    expect(fallback).toMatchObject({
      type: 'qualifiedNativeCall',
      path: ['an', 'linalg', 'inv'],
      pathSources: [{ line: 4, column: 7 }, { line: 4, column: 10 }, { line: 4, column: 17 }]
    });

    const parsed = parseAmxBlock('let value = an.linalg.inv(matrix)');
    expect(parsed.lexerErrors).toEqual([]);
    expect(parsed.parserErrors).toEqual([]);
    expect(parsed.value.statements[0]?.expression.$type).toBe('QualifiedNativeCall');

    const adapted = parseAmxExpression('an.linalg.inv(matrix)', { line: 4, column: 1 });
    expect(adapted).toMatchObject({
      type: 'qualifiedNativeCall',
      pathSources: [{ line: 4, column: 1 }, { line: 4, column: 4 }, { line: 4, column: 11 }]
    });
  });

  it('resolves catalogued calls and checks path, arity, and argument categories', () => {
    const checked = checkDocument(document('let result = an.add([1], [2])'));
    expect(checked.bindingTypes.get('result')).toEqual({ kind: 'list', element: { kind: 'named', name: 'Number' } });
    expect(checkDocument(document('let values = an.unique([1, 2])')).bindingTypes.get('values'))
      .toEqual({ kind: 'list', element: { kind: 'named', name: 'Number' } });
    expect(() => checkDocument(document('let inverse = an.linalg.inv([[1, 0], [0, 1]])'))).not.toThrow();

    expectAmxError(() => checkDocument(document('let value = np.linalg.inv([[1]])')), 'AMX3004');
    expectAmxError(() => checkDocument(document('let value = an.load("input.npy")')), 'AMX3004');
    expectAmxError(() => checkDocument(document('let value = an.linalg.inv()')), 'AMX3004');
    expectAmxError(() => checkDocument(document('let value = an.linalg.inv("not an array")')), 'AMX3002');
  });

  it('infers scalar-preserving and optional-size result shapes without widening CheckedType', () => {
    const checked = checkDocument(document([
      'fn absolute(value: Number): Number = an.abs(value)',
      'fn absoluteValues(values: Number[]): Number[] = an.abs(values)',
      'fn scale(value: Number): Number = an.multiply(value, 3)',
      'fn scaleValues(values: Number[]): Number[] = an.multiply(values, 3)',
      'fn root(value: Number): Number = an.sqrt(value)',
      'fn add(left: Number, right: Number): Number = an.add(left, right)',
      'fn compare(value: Number): Boolean = an.array_equal([value], [1])',
      'fn sample(seed: Number): Number = an.random.random(an.random.default_rng(seed))',
      'fn samples(seed: Number, count: Number): Number[] = an.random.random(an.random.default_rng(seed), count)',
      'let scalarAbs = an.abs(2)',
      'let listAbs = an.abs([2, 3])',
      'let scalarProduct = an.multiply(2, 3)',
      'let listProduct = an.multiply([2, 3], 3)',
      'let scalarRoot = an.sqrt(9)',
      'let scalarSum = an.add(2, 3)',
      'let scalarLess = an.less(1, 2)',
      'let listLess = an.less([1, 2], 2)',
      'let generator = an.random.default_rng(17)',
      'let scalarSample = an.random.random(generator)',
      'let listSample = an.random.random(generator, 3)'
    ].join('\n')));

    expect(checked.bindingTypes.get('scalarAbs')).toEqual({ kind: 'named', name: 'Number' });
    expect(checked.bindingTypes.get('listAbs')).toEqual({ kind: 'list', element: { kind: 'named', name: 'Number' } });
    expect(checked.bindingTypes.get('scalarProduct')).toEqual({ kind: 'named', name: 'Number' });
    expect(checked.bindingTypes.get('listProduct')).toEqual({ kind: 'list', element: { kind: 'named', name: 'Number' } });
    expect(checked.bindingTypes.get('scalarRoot')).toEqual({ kind: 'named', name: 'Number' });
    expect(checked.bindingTypes.get('scalarSum')).toEqual({ kind: 'named', name: 'Number' });
    expect(checked.bindingTypes.get('scalarLess')).toEqual({ kind: 'named', name: 'NativeResult<boolean|number>' });
    expect(checked.bindingTypes.get('listLess')).toEqual({
      kind: 'list',
      element: { kind: 'named', name: 'NativeResult<boolean|number>' }
    });
    expect(checked.bindingTypes.get('scalarSample')).toEqual({ kind: 'named', name: 'Number' });
    expect(checked.bindingTypes.get('listSample')).toEqual({ kind: 'list', element: { kind: 'named', name: 'Number' } });

    expectAmxError(() => checkDocument(document(
      'fn predicate(value: Number): Boolean = an.less(value, 1)'
    )), 'AMX3002');
    expectAmxError(() => checkDocument(document(
      'fn unresolved(seed: Number, shape: Number[]): Number[] = an.random.random(an.random.default_rng(seed), shape)'
    )), 'AMX3002');
  });

  it('reserves the namespace without treating a record property named an as the root', () => {
    expectAmxError(() => checkDocument(document('let an = 1')), 'AMX3005');
    expectAmxError(() => checkDocument(document('fn value(an: Number): Number = an')), 'AMX3005');
    expectAmxError(() => checkDocument(document('for an in [1] {\nlet value = an\n}')), 'AMX3005');

    expect(() => checkDocument(document([
      'type Row {',
      '  an: Number',
      '}',
      'let row = Row { an = 1 }',
      'let value = row.an'
    ].join('\n')))).not.toThrow();
  });

  it('keeps seeded Generator handles internal and applies the documented basic Measurement rules', () => {
    expect(() => checkDocument(document([
      'let generator = an.random.default_rng(17)',
      'let sample = an.random.normal(generator)'
    ].join('\n')))).not.toThrow();
    expectAmxError(() => checkDocument(document('let generator = an.random.default_rng()')), 'AMX3004');
    expectAmxError(() => checkDocument(document('export let generator = an.random.default_rng(17)')), 'AMX3005');

    expect(() => checkDocument(document([
      'dimension Length',
      'unit meter: Length',
      'let total = an.add(1 meter, 2 meter)',
      'let trig = an.sin(1)'
    ].join('\n')))).not.toThrow();
    expectAmxError(() => checkDocument(document([
      'dimension Length',
      'dimension Time',
      'unit meter: Length',
      'unit second: Time',
      'let total = an.add(1 meter, 2 second)'
    ].join('\n'))), 'AMX3007');
    expectAmxError(() => checkDocument(document([
      'dimension Length',
      'unit meter: Length',
      'let trig = an.sin(1 meter)'
    ].join('\n'))), 'AMX3007');
  });

  it('uses shared Measurement rules for arithmetic, comparisons, reductions, and FFT shifts', () => {
    const checked = checkDocument(document([
      'dimension Length',
      'dimension Time',
      'unit meter: Length',
      'unit second: Time',
      'let product = an.multiply(2 meter, 3 second)',
      'let comparison = an.less(1 meter, 2 meter)',
      'let total = an.sum([1 meter, 2 meter])',
      'let average = an.mean([1 meter, 2 meter])',
      'let shifted = an.fft.fftshift([1 meter, 2 meter])',
      'let unshifted = an.fft.ifftshift([1 meter, 2 meter])'
    ].join('\n')));
    expect(checked.bindingTypes.get('product')).toMatchObject({ kind: 'measurement' });
    expect(checked.bindingTypes.get('comparison')).toEqual({ kind: 'named', name: 'Boolean' });
    expect(checked.bindingTypes.get('total')).toMatchObject({ kind: 'measurement' });
    expect(checked.bindingTypes.get('average')).toMatchObject({ kind: 'measurement' });
    expect(checked.bindingTypes.get('shifted')).toMatchObject({ kind: 'list', element: { kind: 'measurement' } });
    expect(checked.bindingTypes.get('unshifted')).toMatchObject({ kind: 'list', element: { kind: 'measurement' } });
  });

  it('rejects Measurement inputs for every FFT path except the two exact-preserving shifts', () => {
    expectAmxError(() => checkDocument(document([
      'dimension Length',
      'unit meter: Length',
      'let transformed = an.fft.fft([1 meter])'
    ].join('\n'))), 'AMX3007');
    expectAmxError(() => checkDocument(document([
      'dimension Length',
      'unit meter: Length',
      'let frequency = an.fft.fftfreq(4, 1 meter)'
    ].join('\n'))), 'AMX3007');

    expect(() => checkDocument(document('let transformed = an.fft.fft([1, 0])'))).not.toThrow();
  });

  it('offers catalog-backed completions for root and nested namespace prefixes', () => {
    const source = '```amx\nlet matrix = [[1]]\nlet result = an.linalg.inv(matrix)\n```\n';
    const completionAt = (needle: string, length: number) => {
      const cursor = source.indexOf(needle) + length;
      const prepared = prepareEditorCompletion(source, cursor);
      if (!prepared) throw new Error(`Could not prepare completion at ${needle}`);
      return editorCompletionFacts(prepared.text, cursor, prepared.document, undefined, source).map(fact => fact.label);
    };
    expect(completionAt('an.linalg.inv', 'an.'.length)).toContain('add');
    expect(completionAt('an.linalg.inv', 'an.'.length)).toContain('linalg');
    expect(completionAt('an.linalg.inv', 'an.linalg.'.length)).toContain('inv');
    expect(completionAt('an.linalg.inv', 'an.linalg.i'.length)).toContain('inv');

    const incomplete = '```amx\nlet matrix = [[1]]\nlet result = an.linalg.\n';
    const cursor = incomplete.indexOf('an.linalg.') + 'an.linalg.'.length;
    const prepared = prepareEditorCompletion(incomplete, cursor);
    expect(prepared).toBeDefined();
    expect(editorCompletionFacts(prepared!.text, cursor, prepared!.document, undefined, incomplete).map(fact => fact.label)).toContain('inv');

    const record = '```amx\ntype Row {\n  an: Number\n}\nlet row = Row { an = 1 }\nlet value = row.an\n```\n';
    const fieldCursor = record.indexOf('row.an') + 'row.an'.length;
    const preparedRecord = prepareEditorCompletion(record, fieldCursor);
    expect(preparedRecord).toBeDefined();
    expect(editorCompletionFacts(preparedRecord!.text, fieldCursor, preparedRecord!.document, undefined, record).map(fact => fact.label)).toContain('an');
  });

  it('uses qualified catalog signatures and active parameters without changing legacy help', () => {
    const source = '```amx\nlet result = an.add([1], [2])\nlet total = sum([1, 2])\n```\n';
    const parsed = parseDocumentText(source);
    const native = editorSignatureHelpFacts(source, parsed, source.indexOf('[2]'));
    expect(native).toMatchObject({ activeParameter: 1 });
    expect(native?.label).toContain('an.add(');
    expect(native?.parameters[1]).toContain('x2');
    expect(native?.overloads?.some(overload => overload.parameters[1]?.includes('x2: number'))).toBe(true);
    expect(native?.overloads?.length).toBeGreaterThan(1);

    const nestedSource = '```amx\nlet result = an.add([1], an.array([2]))\n```\n';
    const nested = editorSignatureHelpFacts(
      nestedSource,
      parseDocumentText(nestedSource),
      nestedSource.indexOf('[2]')
    );
    expect(nested?.label).toContain('an.array(');
    expect(nested?.activeParameter).toBe(0);

    const builtin = editorSignatureHelpFacts(source, parsed, source.indexOf('[1, 2]') + 1);
    expect(builtin).toMatchObject({ label: 'sum(values)', activeParameter: 0 });
  });

  it('traverses native-call arguments for editor facts without binding the namespace root', () => {
    const source = '```amx\nlet matrix = [[1]]\nlet result = an.linalg.inv(matrix)\n```\n';
    const parsed = parseDocumentText(source);
    const namespaceOffset = source.indexOf('an.linalg.inv');
    expect(editorHighlightFacts(source, parsed).some(fact => fact.from === namespaceOffset)).toBe(false);

    const symbols = editorSymbolFacts(source, 'native.amx', parsed);
    expect(symbols.some(fact => fact.name === 'an')).toBe(false);
    expect(symbols.some(fact => fact.name === 'matrix' && !fact.declaration)).toBe(true);
  });

  it('fails evaluation without a native executor and lowers catalog calls through the transpiler runtime', () => {
    const expression = parseExpression('an.linalg.inv([[1]])', { line: 3, column: 5 });
    const runtimeFailure = expectAmxError(() => evaluateExpression(expression, new Environment(), 'native.amx'), 'AMX3004');
    expect(runtimeFailure).toMatchObject({ line: 3, column: 5, file: 'native.amx' });

    const result = transpileDocument({
      entryModuleId: 'entry',
      modules: [{
        moduleId: 'entry',
        sourcePath: 'native.amx',
        outputPath: 'native.ts',
        sourceText: '```amx\nlet result = an.linalg.inv([[1]])\n```\n',
        resolvedImports: []
      }]
    });
    expect(result).toMatchObject({ ok: true });
    if (result.ok) {
      expect(result.modules[0]?.code).toContain('amxNativeCall as __amxNativeCall');
      expect(result.modules[0]?.code).toContain('__amxNativeCall("an.linalg.inv"');
      expect(result.modules[0]?.code).not.toContain('numpy-ts');
    }
  });
});
