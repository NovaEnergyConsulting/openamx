import * as numpy from 'numpy-ts';
import * as numpyCore from 'numpy-ts/core';
import { AmxError, staticError, throwMeasurementDomainError } from '../diagnostics/errors';
import type { QualifiedNativeCallNode, SourceLocation } from '../ast/types';
import {
  NATIVE_API_BY_PATH,
  NATIVE_API_EXCLUSIONS_BY_PATH,
  type NativeApiOperation,
  type NativeApiParameter,
  type NativeApiSignature,
  type NativeApiValueCategory,
  type NativeMeasurementRuleId
} from '../numeric/nativeApi';
import { createComplex, isComplex, type ComplexValue } from './complex';
import {
  createNativeGeneratorHandle,
  Environment,
  isNativeGeneratorHandle
} from './environment';
import {
  canonicalUnit,
  composeUnits,
  isAffineUnit,
  isMeasurement,
  measurement,
  measurementDisplayValue,
  measurementPhysicalValue,
  powerUnit,
  sqrtMeasurement,
  type MeasurementUnit,
  type MeasurementValue
} from './measurement';
import type { CheckedType } from '../typechecker/checkDocument';
import type { DType } from 'numpy-ts';

interface NativeCallContext {
  readonly path: string;
  readonly source?: SourceLocation;
  readonly argumentSources: readonly (SourceLocation | undefined)[];
  readonly file?: string;
}

type TreeCategory = 'number' | 'boolean' | 'complex' | 'measurement';

interface TreeInfo {
  readonly shape: readonly number[];
  readonly category?: TreeCategory;
  readonly leafCount: number;
}

interface MeasurementInput {
  readonly index: number;
  readonly values: readonly MeasurementValue[];
  readonly vector: ReadonlyMap<string, number>;
}

interface GeneratorState {
  readonly evaluationIdentity: object;
  readonly generator: unknown;
}

const generatorStates = new WeakMap<object, GeneratorState>();
const callableCache = new Map<string, Function>();
const safeDtypeNames = new Set<string>([
  'bool', 'complex64', 'complex128', 'float16', 'float32', 'float64',
  'int8', 'int16', 'int32', 'uint8', 'uint16', 'uint32'
]);
const integerRanges = new Map<string, readonly [number, number]>([
  ['int8', [-128, 127]],
  ['int16', [-32768, 32767]],
  ['int32', [-2147483648, 2147483647]],
  ['uint8', [0, 255]],
  ['uint16', [0, 65535]],
  ['uint32', [0, 4294967295]]
]);
const dimensionlessUnit: MeasurementUnit = Object.freeze({
  scale: 1,
  offset: 0,
  vector: Object.freeze({}),
  factors: Object.freeze([]),
  text: '1'
});

function fail(
  code: 'AMX3002' | 'AMX3004' | 'AMX3007',
  message: string,
  source?: SourceLocation,
  file?: string
): never {
  return staticError(code, message, source, file);
}

function argumentError(context: NativeCallContext, index: number, message: string): never {
  return fail('AMX3002', message, context.argumentSources[index] ?? context.source, context.file);
}

function measurementError(context: NativeCallContext, message: string, index?: number): never {
  return fail(
    'AMX3007',
    message,
    index === undefined ? context.source : context.argumentSources[index] ?? context.source,
    context.file
  );
}

function packageFailure(context: NativeCallContext, error: unknown): never {
  if (error instanceof AmxError) throw error;
  const detail = error instanceof Error ? error.message : String(error);
  const wrapped = new AmxError({
    code: 'AMX1009',
    message: `Native API '${context.path}' failed: ${detail}`,
    file: context.file,
    line: context.source?.line,
    column: context.source?.column
  });
  Object.defineProperty(wrapped, 'cause', { value: error, configurable: true });
  throw wrapped;
}

function isPackageArray(value: unknown): value is InstanceType<typeof numpy.NDArrayCore> {
  return value instanceof numpy.NDArrayCore;
}

function leafCategory(value: unknown): TreeCategory | undefined {
  if (isMeasurement(value)) return 'measurement';
  if (isComplex(value)) return 'complex';
  if (typeof value === 'number' && Number.isFinite(value)) return 'number';
  if (typeof value === 'boolean') return 'boolean';
  return undefined;
}

function inspectTree(
  value: unknown,
  context: NativeCallContext,
  argumentIndex: number,
  active = new WeakSet<object>()
): TreeInfo {
  if (!Array.isArray(value)) {
    const category = leafCategory(value);
    if (!category) argumentError(context, argumentIndex, `Unsupported or non-finite array value for '${context.path}'`);
    if (category === 'measurement') {
      const item = value as MeasurementValue;
      if (!Number.isFinite(item.value) || !Number.isFinite(measurementPhysicalValue(item))) {
        measurementError(context, 'Measurement input must be finite', argumentIndex);
      }
    }
    return { shape: [], category, leafCount: 1 };
  }

  const array = value as unknown[];
  if (Object.getPrototypeOf(array) !== Array.prototype) {
    argumentError(context, argumentIndex, `Only plain AMX lists are accepted by '${context.path}'`);
  }
  if (active.has(array)) argumentError(context, argumentIndex, `Cyclic lists are not supported by '${context.path}'`);
  active.add(array);
  try {
    const keys = Reflect.ownKeys(array);
    for (let index = 0; index < array.length; index++) {
      const descriptor = Object.getOwnPropertyDescriptor(array, String(index));
      if (!descriptor || !('value' in descriptor) || descriptor.enumerable !== true) {
        argumentError(context, argumentIndex, `Sparse or accessor lists are not supported by '${context.path}'`);
      }
    }
    if (keys.some(key => key !== 'length'
      && (typeof key !== 'string' || !/^(0|[1-9]\d*)$/.test(key) || Number(key) >= array.length))) {
      argumentError(context, argumentIndex, `Custom list properties are not supported by '${context.path}'`);
    }
    if (array.length === 0) return { shape: [0], leafCount: 0 };

    const children = array.map(item => inspectTree(item, context, argumentIndex, active));
    const first = children[0]!;
    for (const child of children.slice(1)) {
      if (child.shape.length !== first.shape.length || child.shape.some((size, axis) => size !== first.shape[axis])) {
        argumentError(context, argumentIndex, `Ragged arrays are not supported by '${context.path}'`);
      }
      if (child.category && first.category && child.category !== first.category) {
        argumentError(context, argumentIndex, `Mixed array element types are not supported by '${context.path}'`);
      }
    }
    const categories = new Set(children.flatMap(child => child.category ? [child.category] : []));
    if (categories.size > 1) argumentError(context, argumentIndex, `Mixed array element types are not supported by '${context.path}'`);
    return {
      shape: [array.length, ...first.shape],
      category: first.category ?? categories.values().next().value,
      leafCount: children.reduce((count, child) => count + child.leafCount, 0)
    };
  } finally {
    active.delete(array);
  }
}

function containsMeasurement(value: unknown): boolean {
  if (isMeasurement(value)) return true;
  return Array.isArray(value) && value.some(containsMeasurement);
}

function collectMeasurements(value: unknown, result: MeasurementValue[] = []): MeasurementValue[] {
  if (isMeasurement(value)) result.push(value);
  else if (Array.isArray(value)) value.forEach(item => collectMeasurements(item, result));
  return result;
}

function firstMeasurement(value: unknown): MeasurementValue | undefined {
  if (isMeasurement(value)) return value;
  if (Array.isArray(value)) {
    for (const item of value) {
      const found = firstMeasurement(item);
      if (found) return found;
    }
  }
  return undefined;
}

function measurementVector(type: CheckedType | undefined): ReadonlyMap<string, number> | undefined {
  if (!type) return undefined;
  if (type.kind === 'measurement') return type.vector;
  if (type.kind === 'list' || type.kind === 'nullable') return measurementVector(type.element);
  return undefined;
}

function sameVector(left: ReadonlyMap<string, number>, right: ReadonlyMap<string, number>): boolean {
  return left.size === right.size && [...left].every(([identity, exponent]) => right.get(identity) === exponent);
}

function parameterAt(signature: NativeApiSignature, index: number): NativeApiParameter | undefined {
  const parameter = signature.parameters[index];
  if (parameter) return parameter;
  const last = signature.parameters.at(-1);
  return last?.rest ? last : undefined;
}

function runtimeCategory(value: unknown): NativeApiValueCategory {
  if (isNativeGeneratorHandle(value)) return 'generator';
  if (isMeasurement(value)) return 'number';
  if (isComplex(value)) return 'complex';
  if (Array.isArray(value) || isPackageArray(value)) return 'array';
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'number') return 'number';
  if (typeof value === 'boolean') return 'boolean';
  if (typeof value === 'string') return 'string';
  if (typeof value === 'object') return 'object';
  return 'unknown';
}

function categoryMatches(value: unknown, accepted: readonly NativeApiValueCategory[], env: Environment): boolean {
  if (isNativeGeneratorHandle(value)) return accepted.includes('generator') && env.ownsNativeGenerator(value);
  if (isMeasurement(value)) return accepted.includes('number') || accepted.includes('array') || accepted.includes('unknown');
  const category = runtimeCategory(value);
  if (category === 'number' || category === 'boolean' || category === 'complex') {
    return accepted.includes(category) || accepted.includes('array') || accepted.includes('unknown');
  }
  if (category === 'array') return accepted.includes('array') || accepted.includes('object') || accepted.includes('unknown');
  if (category === 'string') return accepted.includes('string') || accepted.includes('dtype') || accepted.includes('unknown');
  if (category === 'null') return accepted.includes('null');
  if (category === 'object') return accepted.includes('object') || accepted.includes('unknown');
  return accepted.includes('unknown');
}

function findSignature(
  operation: NativeApiOperation,
  args: readonly unknown[],
  env: Environment,
  context: NativeCallContext
): NativeApiSignature {
  const arityCandidates = operation.signatures.filter(signature =>
    args.length >= signature.minimumArity
      && (signature.maximumArity === null || args.length <= signature.maximumArity));
  if (!arityCandidates.length) fail('AMX3004', `Invalid arity for '${context.path}'`, context.source, context.file);

  for (const signature of arityCandidates) {
    if (args.every((value, index) => {
      const parameter = parameterAt(signature, index);
      return !!parameter && categoryMatches(value, parameter.categories, env);
    })) return signature;
  }
  const signature = arityCandidates[0]!;
  const mismatch = args.findIndex((value, index) => {
    const parameter = parameterAt(signature, index);
    return !parameter || !categoryMatches(value, parameter.categories, env);
  });
  const expected = signature.parameters[mismatch]?.categories.join(' or ') ?? 'a catalogued argument';
  argumentError(context, mismatch, `Argument ${mismatch + 1} for '${context.path}' must be ${expected}; got ${runtimeCategory(args[mismatch])}`);
}

function explicitDtype(signature: NativeApiSignature, args: readonly unknown[], context: NativeCallContext): DType | undefined {
  const index = signature.parameters.findIndex(parameter => parameter.name === 'dtype');
  if (index < 0 || index >= args.length || args[index] === undefined) return undefined;
  const value = args[index];
  if (value === 'int64' || value === 'uint64') {
    argumentError(context, index, `BigInt-backed dtype '${value}' is not supported`);
  }
  if (typeof value !== 'string' || !safeDtypeNames.has(value)) {
    argumentError(context, index, `Unsupported dtype '${String(value)}' for '${context.path}'`);
  }
  return value as DType;
}

function validateIntegerDtypeValues(
  value: unknown,
  dtype: DType | undefined,
  context: NativeCallContext,
  index: number
): void {
  if (!dtype) return;
  const range = integerRanges.get(dtype);
  if (!range) return;
  const visit = (item: unknown): void => {
    if (Array.isArray(item)) item.forEach(visit);
    else if (typeof item === 'number'
      && (!Number.isSafeInteger(item) || item < range[0] || item > range[1])) {
      argumentError(context, index, `Value is outside the supported '${dtype}' integer range`);
    }
  };
  visit(value);
}

function shouldCreatePackageArray(parameter: NativeApiParameter, operation: NativeApiOperation, index: number, value: unknown): boolean {
  if (operation.wrapper === 'ndarray' && index === 0) return true;
  if (!parameter.categories.includes('array')
    || !/(?:NDArray|ArrayInput|ArrayLike|RngArray)/.test(parameter.sourceType)) return false;
  return Array.isArray(value) || leafCategory(value) !== undefined;
}

function resolvePackageCallable(operation: NativeApiOperation, context: NativeCallContext): Function {
  const cached = callableCache.get(operation.path);
  if (cached) return cached;
  const provenance = operation.provenance.find(item => item.packageEntry === '.')
    ?? operation.provenance.find(item => item.packageEntry === './node')
    ?? operation.provenance.find(item => item.packageEntry === './core');
  if (!provenance) fail('AMX3004', `No fixed package entry point is catalogued for '${operation.path}'`, context.source, context.file);
  const separator = provenance.packagePath.indexOf('::');
  if (separator < 0) fail('AMX3004', `Invalid fixed package mapping for '${operation.path}'`, context.source, context.file);
  const entry = provenance.packageEntry === './core' ? numpyCore : numpy;
  const callablePath = provenance.packagePath.slice(separator + 2).split('.');
  let value: unknown = entry;
  for (const segment of callablePath) {
    if (!value || (typeof value !== 'object' && typeof value !== 'function')) {
      fail('AMX3004', `Package mapping for '${operation.path}' is not callable`, context.source, context.file);
    }
    value = Reflect.get(value, segment);
  }
  if (typeof value !== 'function') {
    fail('AMX3004', `Package mapping for '${operation.path}' is not callable`, context.source, context.file);
  }
  callableCache.set(operation.path, value);
  return value;
}

function measurementArgumentIndices(
  operation: NativeApiOperation,
  args: readonly unknown[] = []
): readonly number[] {
  switch (operation.measurementRule) {
    case 'dimensionless':
    case 'sqrt':
    case 'integer-power':
    case 'sum':
    case 'cumulative-sum':
    case 'mean':
    case 'central-statistic':
    case 'standard-deviation':
    case 'variance':
    case 'linear-inverse':
    case 'linear-determinant':
    case 'linear-trace':
    case 'difference':
    case 'copy':
    case 'fft-shift':
      return [0];
    case 'add-subtract':
    case 'multiply-divide':
    case 'linear-product':
      return [0, 1];
    case 'unit-preserving':
      return operation.path === 'an.clip' ? [0, 1, 2] : [0];
    case 'minmax':
      return ['an.minimum', 'an.maximum', 'an.fmin', 'an.fmax'].includes(operation.path)
        ? [0, 1]
        : [0];
    case 'selection':
      if (operation.path === 'an.where') return [1, 2];
      if (operation.path === 'an.choose') return [1];
      if (operation.path === 'an.select') return [1, 2];
      if (['an.intersect1d', 'an.union1d', 'an.setdiff1d', 'an.setxor1d'].includes(operation.path)) return [0, 1];
      if (operation.path === 'an.broadcast_arrays') {
        return args.map((_, index) => index);
      }
      return [0];
    case 'comparison': {
      if (operation.path === 'an.allclose' || operation.path === 'an.isclose') {
        return args.map((_, index) => index);
      }
      const second = operation.signatures[0]?.parameters[1];
      return second && second.name !== 'axis' && second.name !== 'keepdims' && !second.optional
        ? [0, 1]
        : [0];
    }
    case 'reject':
    case 'seeded-random':
    case 'fft-reject':
      return [];
  }
}

function staticMeasurementVector(node: QualifiedNativeCallNode['arguments'][number], env: Environment): ReadonlyMap<string, number> | undefined {
  if (node.type === 'identifier') return measurementVector(env.bindingTypes.get(node.name));
  if (node.type === 'measurementAttachment') {
    return env.dimensionRegistry?.units.get(node.unit)?.vector;
  }
  if (node.type === 'measurementConversion') return staticMeasurementVector(node.value, env);
  if (node.type === 'listLiteral') {
    for (const element of node.elements) {
      const vector = staticMeasurementVector(element, env);
      if (vector) return vector;
    }
  }
  return undefined;
}

function getMeasurementInputs(
  operation: NativeApiOperation,
  args: readonly unknown[],
  node: QualifiedNativeCallNode,
  env: Environment,
  context: NativeCallContext
): MeasurementInput[] {
  const indices = measurementArgumentIndices(operation, args)
    .filter(index => index < node.arguments.length);
  const actualIndices = args.flatMap((value, index) => containsMeasurement(value) ? [index] : []);
  const unsupportedIndex = actualIndices.find(index => !indices.includes(index));
  if (unsupportedIndex !== undefined) {
    measurementError(context, `Measurement is not an accepted value argument for '${operation.path}'`, unsupportedIndex);
  }
  if (['reject', 'seeded-random', 'fft-reject'].includes(operation.measurementRule) && actualIndices.length) {
    measurementError(context, `'${operation.path}' does not accept Measurement values`, actualIndices[0]);
  }
  return indices.flatMap(index => {
    const values = collectMeasurements(args[index]);
    const vector = values[0]
      ? new Map(Object.entries(values[0].unit.vector))
      : staticMeasurementVector(node.arguments[index]!, env);
    if (!vector) return [];
    for (const value of values) {
      const valueVector = new Map(Object.entries(value.unit.vector));
      if (!sameVector(vector, valueVector)) {
        measurementError(context, `Measurement array for '${operation.path}' must have one dimension vector`, index);
      }
    }
    return [{ index, values, vector }];
  });
}

function ensureMeasurementRuleInputs(
  operation: NativeApiOperation,
  args: readonly unknown[],
  inputs: readonly MeasurementInput[],
  context: NativeCallContext
): void {
  if (!inputs.length) return;
  const values = inputs.flatMap(input => input.values);
  const path = operation.path;
  const first = inputs[0]!;
  const affine = values.some(value => isAffineUnit(value.unit));
  const comparisonWithTolerances = operation.measurementRule === 'comparison'
    && ['an.allclose', 'an.isclose'].includes(path);
  const dimensionInputs = comparisonWithTolerances
    ? inputs.filter(input => input.index <= 1)
    : inputs;
  const dimensionReference = dimensionInputs[0] ?? first;
  const vectorsMatch = dimensionInputs.every(input => sameVector(dimensionReference.vector, input.vector));
  switch (operation.measurementRule) {
    case 'reject':
    case 'seeded-random':
    case 'fft-reject':
      measurementError(context, `'${path}' does not accept Measurement values`, inputs[0]!.index);
    case 'dimensionless':
      if (inputs.some(input => input.vector.size) || affine) {
        measurementError(context, `'${path}' requires dimensionless, non-affine Measurements`, inputs[0]!.index);
      }
      return;
    case 'comparison':
    case 'selection':
    case 'minmax':
    case 'copy':
    case 'fft-shift':
      if (!vectorsMatch) measurementError(context, `'${path}' requires compatible Measurement dimensions`);
      if (operation.measurementRule === 'selection' || operation.measurementRule === 'minmax') {
        const valueIndices = measurementArgumentIndices(operation, args);
        for (const index of valueIndices) {
          if (args[index] !== undefined && !containsMeasurement(args[index]) && first.vector.size) {
            measurementError(context, `'${path}' requires compatible Measurement dimensions`, index);
          }
        }
      }
      if (operation.measurementRule === 'comparison') {
        if (comparisonWithTolerances) {
          const tolerance = inputs.find(input => input.index > 1 && (
            input.vector.size || input.values.some(value => isAffineUnit(value.unit))
          ));
          if (tolerance) {
            measurementError(context, `'${path}' tolerances must be dimensionless, non-affine Measurements`, tolerance.index);
          }
        }
        const second = operation.signatures[0]?.parameters[1];
        const binaryComparison = second && second.name !== 'axis'
          && second.name !== 'keepdims' && !second.optional;
        if (binaryComparison) {
          const left = inputs.find(input => input.index === 0)?.vector ?? new Map<string, number>();
          const right = inputs.find(input => input.index === 1)?.vector ?? new Map<string, number>();
          if (!sameVector(left, right)) {
            measurementError(context, `'${path}' requires compatible Measurement dimensions`,
              inputs.some(input => input.index === 0) ? 1 : 0);
          }
        }
      }
      if (operation.path === 'an.where' && inputs.some(input => input.index === 0)) {
        measurementError(context, 'where condition must not be a Measurement', 0);
      }
      return;
    case 'add-subtract':
      const leftInput = inputs.find(input => input.index === 0);
      if (!leftInput) {
        measurementError(context, `'${path}' requires a Measurement as its left operand`, 1);
      }
      const rightInput = inputs.find(input => input.index === 1);
      if (leftInput.vector.size && !rightInput) {
        measurementError(context, `'${path}' requires compatible Measurements`, 1);
      }
      if (rightInput && !sameVector(leftInput.vector, rightInput.vector)) {
        measurementError(context, `'${path}' requires compatible Measurements`, 1);
      }
      if (path === 'an.add' && affine) {
        measurementError(context, 'Direct addition of affine Measurements is not supported');
      }
      return;
    case 'multiply-divide':
    case 'integer-power':
    case 'sqrt':
    case 'cumulative-sum':
    case 'central-statistic':
    case 'standard-deviation':
    case 'variance':
    case 'linear-product':
    case 'linear-inverse':
    case 'linear-determinant':
    case 'difference':
      if (affine) measurementError(context, `Affine Measurements are not supported by '${path}'`);
      return;
    case 'sum':
    case 'mean':
    case 'linear-trace':
    case 'unit-preserving':
      if (operation.measurementRule === 'unit-preserving' && path === 'an.clip') {
        const data = inputs.find(input => input.index === 0);
        if (!data) measurementError(context, `'${path}' requires Measurement values`, 0);
        if (!vectorsMatch) measurementError(context, `'${path}' requires compatible Measurement bounds`);
        if (data.vector.size) {
          for (const index of [1, 2]) {
            if (args[index] !== undefined && !containsMeasurement(args[index])) {
              measurementError(context, `'${path}' requires compatible Measurement bounds`, index);
            }
          }
        }
      }
      return;
  }
}

function measurementMode(operation: NativeApiOperation): 'physical' | 'display' {
  return operation.measurementRule === 'unit-preserving' && operation.path !== 'an.clip'
    ? 'display'
    : 'physical';
}

function mapMeasurementLeaves(value: unknown, mode: 'physical' | 'display', context: NativeCallContext): unknown {
  if (isMeasurement(value)) {
    const number = mode === 'physical' ? measurementPhysicalValue(value) : value.value;
    if (!Number.isFinite(number)) throwMeasurementDomainError(`Measurement input for '${context.path}' must be finite`, context.source, context.file);
    return number;
  }
  if (Array.isArray(value)) return value.map(item => mapMeasurementLeaves(item, mode, context));
  return value;
}

function packageValue(value: unknown, context: NativeCallContext, argumentIndex: number): unknown {
  if (isComplex(value)) return new numpy.Complex(value.real, value.imaginary);
  if (Array.isArray(value)) return value.map(item => packageValue(item, context, argumentIndex));
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) argumentError(context, argumentIndex, `Non-finite Number input for '${context.path}'`);
    return value;
  }
  if (typeof value === 'boolean' || typeof value === 'string' || value === null) return value;
  if (isNativeGeneratorHandle(value)) {
    argumentError(context, argumentIndex, `NativeGenerator may only be used by its matching random operation`);
  }
  if (value && typeof value === 'object' && !isMeasurement(value)) {
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== Object.prototype && prototype !== null) {
      argumentError(context, argumentIndex, `Unsupported object input for '${context.path}'`);
    }
    const result: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) result[key] = packageValue(item, context, argumentIndex);
    return result;
  }
  argumentError(context, argumentIndex, `Unsupported input value for '${context.path}'`);
}

function arrayConstructorDtype(
  operation: NativeApiOperation,
  dtype: DType | undefined
): DType | undefined {
  return ['an.array', 'an.asarray', 'an.asanyarray', 'an.asarray_chkfinite',
    'an.ascontiguousarray', 'an.asfortranarray'].includes(operation.path) ? dtype : undefined;
}

function prepareArguments(
  operation: NativeApiOperation,
  signature: NativeApiSignature,
  args: readonly unknown[],
  inputs: readonly MeasurementInput[],
  dtype: DType | undefined,
  context: NativeCallContext
): unknown[] {
  const mode = measurementMode(operation);
  return args.map((value, index) => {
    if (operation.wrapper === 'generator' && index === 0) return value;
    const parameter = parameterAt(signature, index);
    if (!parameter) return packageValue(value, context, index);
    const withMeasurements = inputs.some(input => input.index === index)
      ? mapMeasurementLeaves(value, mode, context)
      : value;
    if (shouldCreatePackageArray(parameter, operation, index, value)) {
      const tree = inspectTree(value, context, index);
      if (tree.leafCount === 0 && !arrayConstructorDtype(operation, dtype)) {
        argumentError(context, index, `Empty array input to '${context.path}' requires an explicit dtype`);
      }
      validateIntegerDtypeValues(withMeasurements, dtype, context, index);
      const data = packageValue(withMeasurements, context, index);
      return numpy.asarray(data, arrayConstructorDtype(operation, dtype));
    }
    const converted = packageValue(withMeasurements, context, index);
    if (['axis', 'axes', 'index', 'indices', 'shape', 's', 'size'].includes(parameter.name)) {
      const validateIndex = (item: unknown): void => {
        if (Array.isArray(item)) item.forEach(validateIndex);
        else if (typeof item === 'number' && !Number.isSafeInteger(item)) {
          argumentError(context, index, `'${parameter.name}' for '${context.path}' must contain safe integers`);
        }
      };
      validateIndex(converted);
    }
    return converted;
  });
}

function packageArray(value: unknown, context: NativeCallContext): value is InstanceType<typeof numpy.NDArrayCore> {
  if (!isPackageArray(value)) return false;
  if (value.dtype === 'int64' || value.dtype === 'uint64') {
    throwMeasurementDomainError(`BigInt-backed result dtype '${value.dtype}' is not supported`, context.source, context.file);
  }
  return true;
}

function normalizeLeaf(value: unknown, dtype: string | undefined, context: NativeCallContext): unknown {
  if (value instanceof numpy.Complex) {
    return createComplex(value.re, value.im, context.source, context.file);
  }
  if (value && typeof value === 'object' && 're' in value && 'im' in value) {
    const complex = value as { re: unknown; im: unknown };
    if (typeof complex.re === 'number' && typeof complex.im === 'number') {
      return createComplex(complex.re, complex.im, context.source, context.file);
    }
  }
  if (dtype === 'bool') {
    if (typeof value === 'boolean') return value;
    if (value === 0) return false;
    if (value === 1) return true;
    throwMeasurementDomainError(`Invalid Boolean result from '${context.path}'`, context.source, context.file);
  }
  if (typeof value === 'bigint') {
    throwMeasurementDomainError(`BigInt result from '${context.path}' is not supported`, context.source, context.file);
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throwMeasurementDomainError(`Non-finite result from '${context.path}'`, context.source, context.file);
    return value === 0 ? 0 : value;
  }
  if (typeof value === 'boolean' || typeof value === 'string' || value === null) return value;
  throwMeasurementDomainError(`Unsupported result value from '${context.path}'`, context.source, context.file);
}

function normalizeArrayTree(value: unknown, dtype: string, context: NativeCallContext): unknown {
  if (Array.isArray(value)) return value.map(item => normalizeArrayTree(item, dtype, context));
  return normalizeLeaf(value, dtype, context);
}

function assertRepresentableShape(shape: readonly number[], context: NativeCallContext): void {
  if (shape.some((size, index) => size === 0 && index < shape.length - 1)) {
    throwMeasurementDomainError(`Result shape from '${context.path}' cannot be represented as AMX lists`, context.source, context.file);
  }
}

function isTupleResult(signature: NativeApiSignature): boolean {
  return /^\s*(?:readonly\s*)?\[/.test(signature.resultType);
}

function normalizePackageResult(
  value: unknown,
  signature: NativeApiSignature,
  context: NativeCallContext
): unknown {
  if (packageArray(value, context)) {
    const shape = [...value.shape];
    assertRepresentableShape(shape, context);
    if (value.ndim === 0) return normalizeLeaf(value.item(), value.dtype, context);
    const data = normalizeArrayTree(value.toArray(), value.dtype, context);
    const info = inspectTree(data, context, 0);
    if (info.shape.length !== shape.length || info.shape.some((size, axis) => size !== shape[axis])) {
      throwMeasurementDomainError(`Backend result shape from '${context.path}' changed during conversion`, context.source, context.file);
    }
    return data;
  }
  if (Array.isArray(value)) {
    if (isTupleResult(signature)) {
      return value.map(item => normalizePackageResult(item, signature, context));
    }
    return value.map(item => normalizePackageResult(item, signature, context));
  }
  return normalizeLeaf(value, undefined, context);
}

function cloneAmxTree(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(cloneAmxTree);
  return value;
}

function rotateAxis(value: unknown, axis: number, shift: number, context: NativeCallContext): unknown {
  if (!Array.isArray(value)) {
    measurementError(context, `FFT shift axis is outside the input rank`, 1);
  }
  if (axis === 0) {
    const length = value.length;
    if (!length) return [];
    const offset = shift % length;
    return value.slice(length - offset).concat(value.slice(0, length - offset));
  }
  return value.map(item => rotateAxis(item, axis - 1, shift, context));
}

function shiftMeasurements(
  operation: NativeApiOperation,
  args: readonly unknown[],
  context: NativeCallContext
): unknown {
  const input = args[0];
  const info = inspectTree(input, context, 0);
  const rank = info.shape.length;
  if (!rank) return cloneAmxTree(input);
  const axisValue = args[1];
  const axes = axisValue === undefined
    ? Array.from({ length: rank }, (_, index) => index)
    : typeof axisValue === 'number' ? [axisValue]
      : Array.isArray(axisValue) && axisValue.every(axis => typeof axis === 'number') ? axisValue as number[]
        : argumentError(context, 1, `Axes for '${operation.path}' must be integer indices`);
  const normalizedAxes = axes.map(axis => {
    if (!Number.isSafeInteger(axis)) argumentError(context, 1, `Axes for '${operation.path}' must be safe integers`);
    const normalized = axis < 0 ? axis + rank : axis;
    if (normalized < 0 || normalized >= rank) argumentError(context, 1, `Axis ${axis} is outside rank ${rank}`);
    return normalized;
  });
  if (new Set(normalizedAxes).size !== normalizedAxes.length) {
    argumentError(context, 1, `Axes for '${operation.path}' must not contain duplicates`);
  }
  let result = cloneAmxTree(input);
  for (const axis of normalizedAxes) {
    const size = info.shape[axis]!;
    const shift = operation.path === 'an.fft.fftshift'
      ? Math.floor(size / 2)
      : Math.ceil(size / 2);
    result = rotateAxis(result, axis, shift, context);
  }
  return result;
}

function firstMeasurementFromInputs(inputs: readonly MeasurementInput[], args: readonly unknown[]): MeasurementValue | undefined {
  for (const input of inputs) {
    const value = firstMeasurement(args[input.index]);
    if (value) return value;
  }
  return undefined;
}

function mapNumericTree(value: unknown, map: (number: number) => unknown, context: NativeCallContext): unknown {
  if (Array.isArray(value)) return value.map(item => mapNumericTree(item, map, context));
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throwMeasurementDomainError(`Expected a finite numeric result from '${context.path}'`, context.source, context.file);
  }
  return map(value);
}

function measurementFromPhysical(value: number, unit: MeasurementUnit, context: NativeCallContext): MeasurementValue {
  if (!Number.isFinite(value) || !Number.isFinite(unit.scale) || unit.scale <= 0) {
    throwMeasurementDomainError(`Measurement result from '${context.path}' must be finite`, context.source, context.file);
  }
  const display = measurementDisplayValue(value, unit);
  if (!Number.isFinite(display)) {
    throwMeasurementDomainError(`Measurement display result from '${context.path}' must be finite`, context.source, context.file);
  }
  return measurement(display, unit);
}

function byPhysicalValue(
  value: unknown,
  inputs: readonly MeasurementInput[],
  args: readonly unknown[],
  context: NativeCallContext
): unknown {
  const measurements = inputs.flatMap(input => collectMeasurements(args[input.index]));
  const queues = new Map<number, MeasurementValue[]>();
  for (const item of measurements) {
    const physical = measurementPhysicalValue(item);
    const entries = queues.get(physical) ?? [];
    entries.push(item);
    queues.set(physical, entries);
  }
  const fallback = measurements[0];
  return mapNumericTree(value, physical => {
    const candidates = queues.get(physical);
    const selected = candidates?.shift() ?? fallback;
    if (!selected) throwMeasurementDomainError(`No source Measurement matches a selected result from '${context.path}'`, context.source, context.file);
    return measurementFromPhysical(physical, selected.unit, context);
  }, context);
}

function withPhysicalUnit(value: unknown, unit: MeasurementUnit, context: NativeCallContext): unknown {
  return mapNumericTree(value, number => measurementFromPhysical(number, unit, context), context);
}

function withDifferenceUnit(value: unknown, unit: MeasurementUnit, context: NativeCallContext): unknown {
  return mapNumericTree(value, number => {
    if (!Number.isFinite(number) || !Number.isFinite(unit.scale) || unit.scale <= 0) {
      throwMeasurementDomainError(`Measurement result from '${context.path}' must be finite`, context.source, context.file);
    }
    const display = number / unit.scale;
    if (!Number.isFinite(display)) {
      throwMeasurementDomainError(`Measurement display result from '${context.path}' must be finite`, context.source, context.file);
    }
    return measurement(display, unit);
  }, context);
}

function withSourceUnits(value: unknown, source: unknown, fallbackUnit: MeasurementUnit, context: NativeCallContext): unknown {
  if (typeof value === 'number') {
    const sourceMeasurement = firstMeasurement(source);
    return measurement(value, sourceMeasurement?.unit ?? fallbackUnit);
  }
  if (!Array.isArray(value)) {
    throwMeasurementDomainError(`Unexpected unit-preserving result from '${context.path}'`, context.source, context.file);
  }
  if (!Array.isArray(source)) return value.map(item => withSourceUnits(item, source, fallbackUnit, context));
  return value.map((item, index) => withSourceUnits(item, source[index] ?? source[0], fallbackUnit, context));
}

function getResultUnit(
  operation: NativeApiOperation,
  inputs: readonly MeasurementInput[],
  args: readonly unknown[],
  context: NativeCallContext,
  env: Environment
): MeasurementUnit {
  const first = firstMeasurementFromInputs(inputs, args);
  if (!first) {
    const vector = inputs[0]?.vector;
    if (operation.measurementRule === 'sum' && vector && env.dimensionRegistry) {
      try {
        return canonicalUnit(new Map(vector), env.dimensionRegistry);
      } catch (error) {
        measurementError(context, error instanceof Error ? error.message : String(error), inputs[0]?.index);
      }
    }
    return measurementError(context, `No display unit is available for '${operation.path}'`);
  }

  const firstUnit = first.unit;
  switch (operation.measurementRule) {
    case 'multiply-divide': {
      const left = firstMeasurement(args[0])?.unit ?? dimensionlessUnit;
      const right = firstMeasurement(args[1])?.unit ?? dimensionlessUnit;
      return composeUnits(left, right, operation.path === 'an.divide' || operation.path === 'an.true_divide');
    }
    case 'integer-power': {
      const exponent = operation.path === 'an.square' ? 2
        : operation.path === 'an.reciprocal' ? -1
          : args[1];
      if (typeof exponent !== 'number' || !Number.isSafeInteger(exponent)) {
        measurementError(context, `A dimensioned '${operation.path}' exponent must be a safe integer`, 1);
      }
      return powerUnit(firstUnit, exponent);
    }
    case 'sqrt': {
      if (!env.dimensionRegistry) measurementError(context, 'Measurement registry is unavailable during native sqrt');
      try {
        return sqrtMeasurement(first, env.dimensionRegistry).unit;
      } catch (error) {
        measurementError(context, error instanceof Error ? error.message : String(error), 0);
      }
    }
    case 'variance':
      return powerUnit(firstUnit, 2);
    case 'linear-product': {
      let unit = dimensionlessUnit;
      for (const index of measurementArgumentIndices(operation)) {
        const input = firstMeasurement(args[index]);
        if (input) unit = composeUnits(unit, input.unit);
      }
      return unit;
    }
    case 'linear-inverse':
      return powerUnit(firstUnit, -1);
    case 'linear-determinant': {
      const shape = inspectTree(args[0], context, 0).shape;
      if (!shape.length || shape[0] !== shape[1]) {
        measurementError(context, 'Determinant requires a square Measurement matrix', 0);
      }
      return powerUnit(firstUnit, shape[0]!);
    }
    default:
      return firstUnit;
  }
}

function reconstructMeasurementResult(
  operation: NativeApiOperation,
  value: unknown,
  args: readonly unknown[],
  inputs: readonly MeasurementInput[],
  context: NativeCallContext,
  env: Environment
): unknown {
  if (operation.measurementRule === 'comparison' || operation.measurementRule === 'dimensionless') return value;
  if (operation.measurementRule === 'copy') return cloneAmxTree(args[0]);
  if (operation.measurementRule === 'selection' || operation.measurementRule === 'minmax'
    || operation.path === 'an.clip') {
    return byPhysicalValue(value, inputs, args, context);
  }
  if (operation.measurementRule === 'unit-preserving') {
    const unit = getResultUnit(operation, inputs, args, context, env);
    return withSourceUnits(value, args[0], unit, context);
  }
  if (operation.measurementRule === 'multiply-divide'
    || operation.measurementRule === 'integer-power'
    || operation.measurementRule === 'sqrt'
    || operation.measurementRule === 'linear-product'
    || operation.measurementRule === 'linear-inverse') {
    const unit = getResultUnit(operation, inputs, args, context, env);
    if (!Object.keys(unit.vector).length) return value;
    return withPhysicalUnit(value, unit, context);
  }
  const unit = getResultUnit(operation, inputs, args, context, env);
  if (operation.measurementRule === 'add-subtract' && operation.path === 'an.subtract') {
    return withDifferenceUnit(value, unit, context);
  }
  return withPhysicalUnit(value, unit, context);
}

    function validateDtypeValues(
      operation: NativeApiOperation,
      args: readonly unknown[],
      signature: NativeApiSignature,
      dtype: DType | undefined,
      context: NativeCallContext
    ): void {
      if (!dtype) return;
      for (let index = 0; index < args.length; index++) {
        const parameter = parameterAt(signature, index);
        if (!parameter || (operation.path === 'an.array' && index !== 0)
          || (operation.path !== 'an.array'
          && !/(?:NDArray|ArrayInput|ArrayLike|RngArray)/.test(parameter.sourceType))) continue;
        const tree = inspectTree(args[index], context, index);
        if (dtype === 'bool' && tree.category && tree.category !== 'boolean') {
          argumentError(context, index, `Explicit bool dtype for '${context.path}' requires Boolean inputs`);
        }
        if (dtype.startsWith('int') || dtype.startsWith('uint')) {
          if (tree.category && tree.category !== 'number') {
            argumentError(context, index, `Integer dtype for '${context.path}' requires Number inputs`);
          }
          validateIntegerDtypeValues(args[index], dtype, context, index);
        }
        if (dtype.startsWith('float') && tree.category === 'complex') {
          argumentError(context, index, `Real dtype for '${context.path}' cannot discard Complex components`);
        }
      }
    }

    function invokeGeneratorMethod(
      operation: NativeApiOperation,
      args: readonly unknown[],
      prepared: readonly unknown[],
      env: Environment,
      context: NativeCallContext
    ): unknown {
      const handle = args[0];
      const state = isNativeGeneratorHandle(handle) ? generatorStates.get(handle) : undefined;
      if (!state || !env.ownsNativeGenerator(handle) || state.evaluationIdentity !== env.getNativeEvaluationIdentity()) {
        measurementError(context, `Random operation '${operation.path}' requires a Generator from the current evaluation`, 0);
      }
      const methodName = operation.path.split('.').at(-1)!;
      const method = Reflect.get(state.generator as object, methodName);
      if (typeof method !== 'function') {
        fail('AMX3004', `No fixed Generator method is available for '${operation.path}'`, context.source, context.file);
      }
      return Reflect.apply(method, state.generator, prepared.slice(1));
    }

    function invokeNdarrayMethod(
      operation: NativeApiOperation,
      prepared: readonly unknown[],
      context: NativeCallContext
    ): unknown {
      const receiver = prepared[0];
      if (!isPackageArray(receiver)) {
        argumentError(context, 0, `Array method '${operation.path}' requires a rectangular array`);
      }
      const methodName = operation.path.split('.').at(-1)!;
      const method = Reflect.get(receiver, methodName);
      if (typeof method !== 'function') {
        fail('AMX3004', `No fixed ndarray method is available for '${operation.path}'`, context.source, context.file);
      }
      return Reflect.apply(method, receiver, prepared.slice(1));
    }

    function emptyMeasurementSum(
      operation: NativeApiOperation,
      args: readonly unknown[],
      inputs: readonly MeasurementInput[],
      env: Environment,
      context: NativeCallContext
    ): MeasurementValue | undefined {
      if (operation.measurementRule !== 'sum' || !inputs.length || inputs[0]!.values.length || !Array.isArray(args[0])) {
        return undefined;
      }
      if (!env.dimensionRegistry) measurementError(context, 'Measurement registry is unavailable for empty sum', 0);
      try {
        return measurement(0, canonicalUnit(new Map(inputs[0]!.vector), env.dimensionRegistry));
      } catch (error) {
        measurementError(context, error instanceof Error ? error.message : String(error), 0);
      }
    }

    function rejectEmptyMeasurementReduction(
      operation: NativeApiOperation,
      inputs: readonly MeasurementInput[],
      context: NativeCallContext
    ): void {
      if (!inputs.some(input => input.values.length === 0)) return;
      if (['mean', 'central-statistic', 'minmax', 'standard-deviation', 'variance'].includes(operation.measurementRule)) {
        throwMeasurementDomainError(`Empty Measurement input is not supported by '${operation.path}'`, context.source, context.file);
      }
    }

    export function evaluateNativeApiCall(
      node: QualifiedNativeCallNode,
      args: readonly unknown[],
      env: Environment,
      file?: string
    ): unknown {
      const path = node.path.join('.');
      const context: NativeCallContext = {
        path,
        source: node.pathSources.at(-1) ?? node.source,
        argumentSources: node.arguments.map(argument => argument.source),
        file
      };
      const operation = NATIVE_API_BY_PATH.get(path);
      if (!operation) {
        const exclusion = NATIVE_API_EXCLUSIONS_BY_PATH.get(path)?.[0];
        if (exclusion) fail('AMX3004', `Native API '${path}' is excluded: ${exclusion.rationale}`, context.source, file);
        fail('AMX3004', `Unknown native API '${path}'`, context.source, file);
      }
      if (node.path[0] !== 'an') fail('AMX3004', `Unknown native namespace '${node.path[0]}'`, context.source, file);
      const signature = findSignature(operation, args, env, context);
      const dtype = explicitDtype(signature, args, context);
      validateDtypeValues(operation, args, signature, dtype, context);
      const measurementInputs = getMeasurementInputs(operation, args, node, env, context);
      ensureMeasurementRuleInputs(operation, args, measurementInputs, context);
      rejectEmptyMeasurementReduction(operation, measurementInputs, context);
      if (path === 'an.random.default_rng') {
        const seed = args[0];
        if (typeof seed !== 'number' || !Number.isSafeInteger(seed)) {
          argumentError(context, 0, 'an.random.default_rng requires an explicit finite safe-integer seed');
        }
      }
      const emptySum = emptyMeasurementSum(operation, args, measurementInputs, env, context);
      if (emptySum) return emptySum;

      if (operation.measurementRule === 'fft-shift' && measurementInputs.length) {
        return shiftMeasurements(operation, args, context);
      }
      if (operation.measurementRule === 'copy' && measurementInputs.length) {
        return cloneAmxTree(args[0]);
      }
      if (operation.measurementRule === 'integer-power' && measurementInputs.length) {
        const exponent = path === 'an.square' ? 2 : path === 'an.reciprocal' ? -1 : args[1];
        if (typeof exponent !== 'number' || !Number.isSafeInteger(exponent)) {
          measurementError(context, `A dimensioned '${path}' exponent must be a safe integer`, 1);
        }
      }
      if (operation.measurementRule === 'sqrt' && measurementInputs.length) {
        for (const [dimension, exponent] of measurementInputs[0]!.vector) {
          if (exponent % 2 !== 0) measurementError(context, `sqrt requires even Measurement dimension exponents (${dimension})`, 0);
        }
      }

      const prepared = prepareArguments(operation, signature, args, measurementInputs, dtype, context);
      let rawResult: unknown;
      try {
        if (operation.wrapper === 'generator') {
          rawResult = invokeGeneratorMethod(operation, args, prepared, env, context);
        } else if (operation.wrapper === 'ndarray') {
          rawResult = invokeNdarrayMethod(operation, prepared, context);
        } else {
          const callable = resolvePackageCallable(operation, context);
          rawResult = Reflect.apply(callable, undefined, prepared);
        }
      } catch (error) {
        packageFailure(context, error);
      }

      if (path === 'an.random.default_rng') {
        const handle = createNativeGeneratorHandle(env.getNativeEvaluationIdentity());
        generatorStates.set(handle, { evaluationIdentity: env.getNativeEvaluationIdentity(), generator: rawResult });
        return handle;
      }

      const normalized = normalizePackageResult(rawResult, signature, context);
      if (!measurementInputs.length) return normalized;
      if (operation.measurementRule === 'minmax' || operation.measurementRule === 'selection'
        || path === 'an.clip') {
        return byPhysicalValue(normalized, measurementInputs, args, context);
      }
      return reconstructMeasurementResult(operation, normalized, args, measurementInputs, context, env);
    }
