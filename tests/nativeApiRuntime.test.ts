import { describe, expect, it } from 'bun:test';
import { AmxError } from '../src/diagnostics/errors';
import { parseDocumentText } from '../src/parser/parseDocument';
import { parseExpression } from '../src/parser/parseExpression';
import { evaluateDocument, evaluateDocumentEnvironment } from '../src/runtime/evaluateDocument';
import { Environment } from '../src/runtime/environment';
import { evaluateNativeApiCall } from '../src/runtime/nativeApiRuntime';
import { isComplex } from '../src/runtime/complex';
import { isMeasurement, measurement, unitFromMetadata } from '../src/runtime/measurement';

const sourceDocument = (source: string) => parseDocumentText(`\`\`\`amx\n${source}\n\`\`\`\n`);
const run = (source: string) => evaluateDocument(sourceDocument(source), 'native-api-runtime.amx');

function measurementValue(value: unknown): { value: number; unit: { text: string; scale: number; offset: number } } {
  expect(isMeasurement(value)).toBe(true);
  return value as { value: number; unit: { text: string; scale: number; offset: number } };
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

function nativeNode(source: string) {
  const node = parseExpression(source);
  if (node.type !== 'qualifiedNativeCall') throw new Error(`Expected native call in '${source}'`);
  return node;
}

describe('Sprint 155 native API runtime adapter', () => {
  it('normalizes scalar, broadcast, Boolean, Complex, and tuple-shaped results', () => {
    const values = run([
      'let scalar = an.sum([1, 2, 3])',
      'let broadcast = an.add([[1, 2], [3, 4]], [10, 20])',
      'let predicate = an.less([1, 3], [2, 2])',
      'let spectrum = an.fft.fft([1, 0])'
    ].join('\n'));

    expect(values.scalar).toBe(6);
    expect(values.broadcast).toEqual([[11, 22], [13, 24]]);
    expect(values.predicate).toEqual([true, false]);
    expect(Array.isArray(values.spectrum)).toBe(true);
    expect((values.spectrum as unknown[]).every(isComplex)).toBe(true);

    const grids = evaluateNativeApiCall(
      nativeNode('an.meshgrid([1, 2], [10, 20])'),
      [[1, 2], [10, 20]],
      new Environment(),
      'native-api-runtime.amx'
    );
    expect(grids).toEqual([[[1, 2], [1, 2]], [[10, 10], [20, 20]]]);
  });

  it('converts physical Measurement results back into the selected display units', () => {
    const values = run([
      'dimension Length',
      'unit meter: Length',
      'unit kilometer = 1000 * meter',
      'unit square_kilometer = kilometer ^ 2',
      'let added = an.add(1 kilometer, 500 meter)',
      'let total = an.sum([1 kilometer, 2 kilometer])',
      'let average = an.mean([1 kilometer, 2 kilometer])',
      'let product = an.multiply(2 kilometer, 3 meter)',
      'let squared = an.square(2 kilometer)',
      'let root = an.sqrt(9 square_kilometer)',
      'let variance = an.var([1 kilometer, 3 kilometer])',
      'let difference = an.diff([1 kilometer, 2 kilometer])',
      'let inverse = an.linalg.inv([[1 kilometer, 0 kilometer], [0 kilometer, 1 kilometer]])',
      'let determinant = an.linalg.det([[1 kilometer, 0 kilometer], [0 kilometer, 1 kilometer]])'
    ].join('\n'));

    expect(measurementValue(values.added)).toMatchObject({ value: 1.5, unit: { text: 'kilometer', scale: 1000 } });
    expect(measurementValue(values.total)).toMatchObject({ value: 3, unit: { text: 'kilometer', scale: 1000 } });
    expect(measurementValue(values.average)).toMatchObject({ value: 1.5, unit: { text: 'kilometer', scale: 1000 } });
    expect(measurementValue(values.product)).toMatchObject({ value: 6, unit: { text: 'kilometer * meter', scale: 1000 } });
    expect(measurementValue(values.squared)).toMatchObject({ value: 4, unit: { text: 'kilometer ^ 2', scale: 1000000 } });
    expect(measurementValue(values.root)).toMatchObject({ value: 3, unit: { text: 'kilometer', scale: 1000 } });
    expect(measurementValue(values.variance)).toMatchObject({ value: 1, unit: { text: 'kilometer ^ 2', scale: 1000000 } });
    expect(values.difference).toMatchObject([{ value: 1, unit: { text: 'kilometer', scale: 1000 } }]);
    expect(values.inverse).toMatchObject([
      [{ value: 1, unit: { text: '1 / kilometer', scale: 0.001 } }, { value: 0, unit: { text: '1 / kilometer' } }],
      [{ value: 0, unit: { text: '1 / kilometer' } }, { value: 1, unit: { text: '1 / kilometer' } }]
    ]);
    expect(measurementValue(values.determinant)).toMatchObject({ value: 1, unit: { text: 'kilometer ^ 2', scale: 1000000 } });
  });

  it('uses physical differences with the left affine display scale, without applying its offset', () => {
    const values = run([
      'dimension Temperature',
      'unit kelvin: Temperature',
      'unit celsius = kelvin - 273.15',
      'unit fahrenheit = 32 + (9 / 5) * (kelvin - 273.15)',
      'let delta = an.subtract(32 fahrenheit, 20 celsius)',
      'let total = an.sum([10 celsius, 20 celsius])'
    ].join('\n'));

    const delta = measurementValue(values.delta);
    expect(delta.value).toBeCloseTo(-36, 12);
    expect(delta.unit.text).toBe('fahrenheit');
    expect(delta.unit.scale).toBeCloseTo(5 / 9, 12);
    expect(delta.unit.offset).toBeCloseTo(255.3722222222222, 12);
    expect(measurementValue(values.total)).toMatchObject({
      value: 303.15,
      unit: { text: 'celsius', offset: 273.15 }
    });
  });

  it('applies shared Measurement rules to comparisons, selection, unary transforms, and statistics', () => {
    const values = run([
      'dimension Length',
      'dimension Time',
      'unit meter: Length',
      'unit kilometer = 1000 * meter',
      'unit second: Time',
      'let comparison = an.less(1 kilometer, 1000 meter)',
      'let minimum = an.min([1 kilometer, 500 meter])',
      'let rounded = an.round(1.236 kilometer, 2)',
      'let copied = an.copy([1 kilometer, 500 meter])',
      'let cumulative = an.cumsum([1 kilometer, 2 kilometer])',
      'let median = an.median([1 kilometer, 3 kilometer])',
      'let deviation = an.std([1 kilometer, 3 kilometer])',
      'let product = an.dot([1 kilometer, 2 kilometer], [3 second, 4 second])',
      'let trace = an.trace([[1 kilometer, 0 kilometer], [0 kilometer, 2 kilometer]])'
    ].join('\n'));

    expect(values.comparison).toBe(false);
    expect(measurementValue(values.minimum)).toMatchObject({ value: 500, unit: { text: 'meter', scale: 1 } });
    expect(measurementValue(values.rounded)).toMatchObject({ value: 1.24, unit: { text: 'kilometer', scale: 1000 } });
    const copied = values.copied as unknown[];
    expect(measurementValue(copied[0])).toMatchObject({ value: 1, unit: { text: 'kilometer', scale: 1000 } });
    expect(measurementValue(copied[1])).toMatchObject({ value: 500, unit: { text: 'meter', scale: 1 } });
    expect(values.cumulative).toMatchObject([
      { value: 1, unit: { text: 'kilometer', scale: 1000 } },
      { value: 3, unit: { text: 'kilometer', scale: 1000 } }
    ]);
    expect(measurementValue(values.median)).toMatchObject({ value: 2, unit: { text: 'kilometer', scale: 1000 } });
    expect(measurementValue(values.deviation)).toMatchObject({ value: 1, unit: { text: 'kilometer', scale: 1000 } });
    expect(measurementValue(values.product)).toMatchObject({ value: 11, unit: { text: 'kilometer * second', scale: 1000 } });
    expect(measurementValue(values.trace)).toMatchObject({ value: 3, unit: { text: 'kilometer', scale: 1000 } });
  });

  it('handles omitted allclose and isclose tolerances without missing source arguments', () => {
    const values = run([
      'dimension Length',
      'unit meter: Length',
      'let allcloseNumericDefault = an.allclose(1, 1.000000001)',
      'let iscloseNumericDefault = an.isclose(1, 1.000000001)',
      'let allcloseNumericRtol = an.allclose(1, 1.005, 0.01)',
      'let iscloseNumericRtol = an.isclose(1, 1.005, 0.01)',
      'let allcloseMeasurementDefault = an.allclose(1 meter, 1.000000001 meter)',
      'let iscloseMeasurementDefault = an.isclose(1 meter, 1.000000001 meter)',
      'let allcloseMeasurementRtol = an.allclose(1 meter, 1.005 meter, 0.01)',
      'let iscloseMeasurementRtol = an.isclose(1 meter, 1.005 meter, 0.01)'
    ].join('\n'));

    expect(values.allcloseNumericDefault).toBe(true);
    expect(values.iscloseNumericDefault).toBe(true);
    expect(values.allcloseNumericRtol).toBe(true);
    expect(values.iscloseNumericRtol).toBe(true);
    expect(values.allcloseMeasurementDefault).toBe(true);
    expect(values.iscloseMeasurementDefault).toBe(true);
    expect(values.allcloseMeasurementRtol).toBe(true);
    expect(values.iscloseMeasurementRtol).toBe(true);

    for (const path of ['an.allclose', 'an.isclose']) {
      const error = expectAmxError(
        () => run([
          'dimension Length',
          'unit meter: Length',
          `let invalid = ${path}(1 meter, 1 meter, 1 meter)`
        ].join('\n')),
        'AMX3007'
      );
      expect(error.file).toBe('native-api-runtime.amx');
      expect(error.line).toBe(4);
    }
  });

  it('accepts only dimensionless Measurements for elementary functions and rejects unspecified rules', () => {
    const dimensionless = {
      scale: 1,
      offset: 0,
      vector: Object.freeze({}),
      factors: Object.freeze([]),
      text: '1'
    };
    const result = evaluateNativeApiCall(
      nativeNode('an.sin(value)'),
      [measurement(0.5, dimensionless)],
      new Environment(),
      'native-api-runtime.amx'
    );
    expect(result).toBeCloseTo(Math.sin(0.5), 12);

    const env = evaluateDocumentEnvironment(sourceDocument([
      'dimension Length',
      'unit meter: Length'
    ].join('\n')), 'native-api-runtime.amx');
    const meter = unitFromMetadata(env.dimensionRegistry!.units.get('meter')!);
    const measured = measurement(1, meter);
    expectAmxError(
      () => evaluateNativeApiCall(nativeNode('an.linalg.eigvals(values)'), [[measured]], env, 'native-api-runtime.amx'),
      'AMX3007'
    );
    expectAmxError(
      () => evaluateNativeApiCall(nativeNode('an.random.default_rng(seed)'), [measured], env, 'native-api-runtime.amx'),
      'AMX3007'
    );
    const close = evaluateNativeApiCall(
      nativeNode('an.allclose(left, right, rtol, atol)'),
      [
        [measured],
        [measurement(1.005, meter)],
        measurement(0.01, dimensionless),
        measurement(0.001, dimensionless)
      ],
      env,
      'native-api-runtime.amx'
    );
    expect(close).toBe(true);
  });

  it('rejects invalid shapes and dtypes with source context without mutating inputs', () => {
    expectAmxError(() => run('let result = an.add([[1], [2, 3]], [1])'), 'AMX3002');

    const typed = run([
      'let values = an.array([127], "int8")',
      'let booleans = an.array([true, false], "bool")'
    ].join('\n'));
    expect(typed.values).toEqual([127]);
    expect(typed.booleans).toEqual([true, false]);

    const env = new Environment();
    const matrix = [[1, 2], [2, 4]];
    const error = expectAmxError(
      () => evaluateNativeApiCall(nativeNode('an.linalg.inv(matrix)'), [matrix], env, 'runtime-input.amx'),
      'AMX1009'
    );
    expect(error.file).toBe('runtime-input.amx');
    expect(error.line).toBe(1);
    expect(error.column).toBe(11);
    expect((error as Error).cause).toBeDefined();
    expect(matrix).toEqual([[1, 2], [2, 4]]);

    const source = [1, 2];
    const sum = evaluateNativeApiCall(
      nativeNode('an.add(values, 1)'),
      [source, 1],
      env,
      'runtime-input.amx'
    );
    expect(sum).toEqual([2, 3]);
    expect(source).toEqual([1, 2]);

    const dtypeError = expectAmxError(
      () => evaluateNativeApiCall(nativeNode('an.array(values, "int8")'), [[128], 'int8'], env, 'runtime-input.amx'),
      'AMX3002'
    );
    expect(dtypeError.file).toBe('runtime-input.amx');
  });

  it('rejects Measurement FFT inputs except exact-preserving shifts', () => {
    const env = evaluateDocumentEnvironment(sourceDocument([
      'dimension Length',
      'unit meter: Length'
    ].join('\n')), 'native-api-runtime.amx');
    const unit = unitFromMetadata(env.dimensionRegistry!.units.get('meter')!);
    const first = measurement(1, unit);
    const second = measurement(2, unit);
    const values = [first, second];

    expectAmxError(
      () => evaluateNativeApiCall(nativeNode('an.fft.fft(values)'), [values], env, 'native-api-runtime.amx'),
      'AMX3007'
    );
    expectAmxError(
      () => evaluateNativeApiCall(nativeNode('an.fft.fftfreq(4, spacing)'), [4, first], env, 'native-api-runtime.amx'),
      'AMX3007'
    );

    const shifted = evaluateNativeApiCall(
      nativeNode('an.fft.fftshift(values)'),
      [values],
      env,
      'native-api-runtime.amx'
    ) as unknown[];
    expect(shifted[0]).toBe(second);
    expect(shifted[1]).toBe(first);
    expect(shifted[0]).toMatchObject({ value: 2, unit: { text: 'meter', scale: 1, offset: 0 } });

    const unshifted = evaluateNativeApiCall(
      nativeNode('an.fft.ifftshift(values)'),
      [shifted],
      env,
      'native-api-runtime.amx'
    ) as unknown[];
    expect(unshifted[0]).toBe(first);
    expect(unshifted[1]).toBe(second);
  });

  it('requires safe explicit seeds and keeps Generator handles within their evaluation', () => {
    const seedError = expectAmxError(
      () => evaluateNativeApiCall(
        nativeNode('an.random.default_rng(1.5)'),
        [1.5],
        new Environment(),
        'generator.amx'
      ),
      'AMX3002'
    );
    expect(seedError.file).toBe('generator.amx');

    const env = evaluateDocumentEnvironment(sourceDocument([
      'let firstGenerator = an.random.default_rng(17)',
      'let secondGenerator = an.random.default_rng(17)',
      'let first = an.random.random(firstGenerator, 4)',
      'let sameSeed = an.random.random(secondGenerator, 4)',
      'let next = an.random.random(firstGenerator, 4)'
    ].join('\n')), 'generator.amx');
    const result = env.toObject();
    expect(result).not.toHaveProperty('firstGenerator');
    expect(result).not.toHaveProperty('secondGenerator');
    expect(result.first).toEqual(result.sameSeed);
    expect(result.next).not.toEqual(result.first);

    const foreignGenerator = env.get('firstGenerator');
    expectAmxError(
      () => evaluateNativeApiCall(
        nativeNode('an.random.random(generator, 1)'),
        [foreignGenerator, 1],
        new Environment(),
        'other-evaluation.amx'
      ),
      'AMX3002'
    );
    env.set('nested', { generator: foreignGenerator });
    expectAmxError(() => env.toObject(), 'AMX3007');
  });
});
