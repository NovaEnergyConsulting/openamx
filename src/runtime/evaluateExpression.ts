import {
  ChartDeclarationNode,
  ChartFieldOptionNode,
  ChartSeriesOptionNode,
  BinaryExpressionNode,
  UnaryExpressionNode,
  ConditionalExpressionNode,
  BracedIfExpressionNode,
  BracedIfStatementNode,
  ListLiteralNode,
  FunctionCallNode,
  V02ExpressionNode,
  ForExpressionNode,
  ForStatementNode,
  RangeExpressionNode,
  MatchExpressionNode,
  RecordFieldNode,
  StatementNode,
  SourceLocation,
  TypeReferenceNode,
  ListAccessNode,
  AddStatementNode,
  RemoveStatementNode
} from '../ast/types';
import { inputError, staticError, throwInputErrors, throwInvalidLoopIterable, throwInvalidRangeBounds, throwInvalidReturnContext, throwFunctionFallthrough, throwListOperationError, throwMeasurementDomainError } from '../diagnostics/errors';
import { ChartViewEmission, Environment, isNativeGeneratorHandle, ViewDataValue, ViewEmission } from './environment';
import { evaluateStandardLibraryCall, isMathematicalFunction } from './standardLibrary';
import { isValidDateTime } from './dateTime';
import type { CheckedType } from '../typechecker/checkDocument';
import type { DimensionUnitRegistry } from '../typechecker/dimensionTypes';
import { fieldRegistry } from '../typechecker/declarationRegistry';
import { canonicalUnit, composeUnits, isAffineUnit, isMeasurement, measurement, measurementDisplayValue, measurementPhysicalValue, powerUnit, sqrtMeasurement, unitFromMetadata, type MeasurementUnit, type MeasurementValue } from './measurement';
import { complexBinary, complexUnary, createComplex, isComplex } from './complex';
import { createDiagramModel } from './diagramModel';

function isNormalizedNativeValue(value: unknown, active = new WeakSet<object>()): boolean {
  if (isNativeGeneratorHandle(value)) return false;
  if (isMeasurement(value)) {
    return Number.isFinite(value.value) && Number.isFinite(measurementPhysicalValue(value));
  }
  if (isComplex(value)) return true;
  if (typeof value === 'number') return Number.isFinite(value);
  if (typeof value === 'boolean' || typeof value === 'string' || value === null) return true;
  if (!Array.isArray(value)) return false;
  try {
    if (Object.getPrototypeOf(value) !== Array.prototype || active.has(value)) return false;
    active.add(value);
    for (let index = 0; index < value.length; index++) {
      const descriptor = Object.getOwnPropertyDescriptor(value, String(index));
      if (!descriptor || !('value' in descriptor) || descriptor.enumerable !== true
        || !isNormalizedNativeValue(descriptor.value, active)) return false;
    }
    return Reflect.ownKeys(value).every(key => key === 'length'
      || typeof key === 'string' && /^(0|[1-9]\d*)$/.test(key) && Number(key) < value.length);
  } catch {
    return false;
  } finally {
    active.delete(value);
  }
}

function nativeResultCategory(value: unknown): string {
  if (isMeasurement(value)) return 'number';
  if (isComplex(value)) return 'complex';
  if (Array.isArray(value)) return 'array';
  if (value === null) return 'null';
  if (typeof value === 'number') return 'number';
  if (typeof value === 'boolean') return 'boolean';
  if (typeof value === 'string') return 'string';
  return 'unknown';
}

export function validateRuntimeValue(
  value: unknown,
  expected: CheckedType,
  env: Environment,
  source: SourceLocation | undefined,
  file: string | undefined,
  valuePath: string
): void {
  const diagnostics: ReturnType<typeof inputError>[] = [];
  const activeValues = new WeakSet<object>();
  const report = (message: string, target: CheckedType, actual: unknown, dataPath: string, fieldSource?: SourceLocation): void => {
    const diagnostic = inputError('AMX4003', message, {
      file,
      line: source?.line,
      column: source?.column,
      dataPath,
      expected: formatCheckedType(target),
      actual: runtimeDescription(actual),
      fieldSource
    });
    diagnostics.push(diagnostic);
    if (env.validationMode === 'fail-fast') throwInputErrors([diagnostic]);
  };
  const visit = (actual: unknown, target: CheckedType, dataPath: string, fieldSource?: SourceLocation): void => {
    if (isNativeGeneratorHandle(actual)) {
      if (target.kind === 'named' && target.name === 'NativeGenerator' && env.ownsNativeGenerator(actual)) return;
      report('Evaluation-scoped NativeGenerator cannot be exposed as an AMX value', target, actual, dataPath, fieldSource);
      return;
    }
    if (target.kind === 'null') {
      if (actual !== null) report('Expected null', target, actual, dataPath, fieldSource);
      return;
    }
    if (target.kind === 'nullable') {
      if (actual !== null) visit(actual, target.element, dataPath, fieldSource);
      return;
    }
    if (target.kind === 'list') {
      let isArray: boolean;
      try {
        isArray = Array.isArray(actual);
      } catch {
        report('Expected a list value', target, actual, dataPath, fieldSource);
        return;
      }
      if (!isArray) {
        report('Expected a list value', target, actual, dataPath, fieldSource);
        return;
      }
      const array = actual as unknown[];
      let prototype: object | null;
      try {
        prototype = Object.getPrototypeOf(array);
      } catch {
        report('Expected a plain list value', target, actual, dataPath, fieldSource);
        return;
      }
      if (prototype !== Array.prototype) {
        report('Expected a plain list value', target, actual, dataPath, fieldSource);
        return;
      }
      if (activeValues.has(array)) {
        report('Cyclic values are not supported', target, actual, dataPath, fieldSource);
        return;
      }
      activeValues.add(array);
      try {
        for (let index = 0; index < array.length; index++) {
          let descriptor: PropertyDescriptor | undefined;
          try {
            descriptor = Object.getOwnPropertyDescriptor(array, String(index));
          } catch {
            report('Expected a plain list value', target, actual, `${dataPath}[${index}]`, fieldSource);
            continue;
          }
          if (!descriptor || !('value' in descriptor) || descriptor.enumerable !== true) {
            report('Expected a dense data list', target.element, descriptor ? 'accessor' : 'missing', `${dataPath}[${index}]`, fieldSource);
            continue;
          }
          visit(descriptor.value, target.element, `${dataPath}[${index}]`, fieldSource);
        }
        let keys: PropertyKey[];
        try {
          keys = Reflect.ownKeys(array);
        } catch {
          report('Expected a plain list value', target, actual, dataPath, fieldSource);
          return;
        }
        for (const key of keys) {
          if (key === 'length') continue;
          const index = typeof key === 'string' ? Number(key) : Number.NaN;
          if (!Number.isSafeInteger(index) || index < 0 || index >= array.length || String(index) !== key) {
            report('Unsupported list property', target, actual, `${dataPath}.${String(key)}`, fieldSource);
          }
        }
      } finally {
        activeValues.delete(array);
      }
      return;
    }
    if (target.kind === 'measurement') {
      if (!isMeasurement(actual)) {
        report('Expected a measurement value', target, actual, dataPath, fieldSource);
        return;
      }
      const vector = actual.unit.vector;
      if (Object.keys(vector).length !== target.vector.size
        || [...target.vector].some(([identity, exponent]) => vector[identity] !== exponent)) {
        report('Measurement dimension does not match the declared dimension', target, actual, dataPath, fieldSource);
      }
      if (!Number.isFinite(actual.value) || !Number.isFinite(measurementPhysicalValue(actual))) {
        report('Measurement value must be finite', target, actual, dataPath, fieldSource);
      }
      return;
    }
    if (target.kind !== 'named') return;
    if (target.name === 'Number') {
      if (typeof actual !== 'number' || !Number.isFinite(actual)) report('Expected a finite Number value', target, actual, dataPath, fieldSource);
      return;
    }
    if (target.name === 'Complex') {
      if (!isComplex(actual)) report('Expected a finite Complex value', target, actual, dataPath, fieldSource);
      return;
    }
    if (target.name === 'String' || target.name === 'DateTime') {
      if (typeof actual !== 'string') report(`Expected a ${target.name} value`, target, actual, dataPath, fieldSource);
      else if (target.name === 'DateTime' && !isValidDateTime(actual)) report('Invalid RFC 3339 DateTime value', target, actual, dataPath, fieldSource);
      return;
    }
    if (target.name === 'Boolean') {
      if (typeof actual !== 'boolean') report('Expected a Boolean value', target, actual, dataPath, fieldSource);
      return;
    }
    if (target.name === 'NativeGenerator') {
      report('Expected an evaluation-owned NativeGenerator', target, actual, dataPath, fieldSource);
      return;
    }
    const nativeAlternatives = target.name.match(/^NativeResult<(.+)>$/)?.[1].split('|');
    if (nativeAlternatives || target.name === 'NativeUnknown') {
      const category = nativeResultCategory(actual);
      const accepted = nativeAlternatives?.includes(category) ?? true;
      if (!accepted || !isNormalizedNativeValue(actual)) {
        report(`Expected a normalized native result${nativeAlternatives ? ` (${nativeAlternatives.join(' or ')})` : ''}`,
          target, actual, dataPath, fieldSource);
      }
      return;
    }
    const enumeration = env.enumDeclarations.get(target.name);
    if (enumeration) {
      const values = enumeration.resolvedValues ?? [];
      if ((typeof actual !== 'number' && typeof actual !== 'string') || !values.includes(actual)) {
        report(`Expected a member value of enum '${target.name}'`, target, actual, dataPath, fieldSource);
      }
      return;
    }
    const declaration = env.recordTypes.get(target.name);
    let isArray: boolean;
    try {
      isArray = Array.isArray(actual);
    } catch {
      report(`Expected a plain ${target.name} record`, target, actual, dataPath, fieldSource);
      return;
    }
    if (!declaration || typeof actual !== 'object' || actual === null || isArray) {
      report(`Expected a ${target.name} record`, target, actual, dataPath, fieldSource);
      return;
    }
    let prototype: object | null;
    try {
      prototype = Object.getPrototypeOf(actual);
    } catch {
      report(`Expected a plain ${target.name} record`, target, actual, dataPath, fieldSource);
      return;
    }
    if (prototype !== Object.prototype && prototype !== null) {
      report(`Expected a plain ${target.name} record`, target, actual, dataPath, fieldSource);
      return;
    }
    if (activeValues.has(actual)) {
      report('Cyclic values are not supported', target, actual, dataPath, fieldSource);
      return;
    }
    activeValues.add(actual);
    const record = actual as Record<string, unknown>;
    const fieldNames = new Set(declaration.fields.map(field => field.name));
    try {
      let keys: PropertyKey[];
      try {
        keys = Reflect.ownKeys(record);
      } catch {
        report(`Expected a plain ${target.name} record`, target, actual, dataPath, fieldSource);
        return;
      }
      for (const field of declaration.fields) {
        const fieldScope = fieldRegistry(field, env.dimensionRegistry);
        let descriptor: PropertyDescriptor | undefined;
        try {
          descriptor = Object.getOwnPropertyDescriptor(record, field.name);
        } catch {
          report(`Expected a plain data field '${field.name}'`, checkedType(field.annotation, fieldScope), 'accessor', `${dataPath}.${field.name}`, field.source);
          continue;
        }
        if (!descriptor) {
          report(`Missing computed field '${field.name}'`, checkedType(field.annotation, fieldScope), 'missing', `${dataPath}.${field.name}`, field.source);
        } else if (!('value' in descriptor) || descriptor.enumerable !== true) {
          report(`Expected a plain data field '${field.name}'`, checkedType(field.annotation, fieldScope), 'accessor', `${dataPath}.${field.name}`, field.source);
        } else {
          visit(descriptor.value, checkedType(field.annotation, fieldScope), `${dataPath}.${field.name}`, field.source);
        }
      }
      for (const key of keys) {
        if (typeof key !== 'string' || !fieldNames.has(key)) {
          let actualValue: unknown = 'unsupported property';
          try {
            const descriptor = Object.getOwnPropertyDescriptor(record, key);
            if (descriptor && 'value' in descriptor) actualValue = descriptor.value;
          } catch {
            actualValue = 'unavailable property';
          }
          report(`Unknown computed field '${String(key)}'`, target, actualValue, `${dataPath}.${String(key)}`, fieldSource);
        }
      }
    } finally {
      activeValues.delete(actual);
    }
  };
  visit(value, expected, valuePath);
  if (diagnostics.length) throwInputErrors(diagnostics);
}

function evaluateFieldDefault(field: RecordFieldNode, env: Environment, file?: string): unknown {
  if (!field.defaultExpression) return null;
  const currentRegistry = env.dimensionRegistry;
  env.dimensionRegistry = fieldRegistry(field, currentRegistry);
  try {
    return evaluateExpression(field.defaultExpression, env, file);
  } finally {
    env.dimensionRegistry = currentRegistry;
  }
}

function checkedType(reference: TypeReferenceNode, scope?: Environment | DimensionUnitRegistry): CheckedType {
  const registry = scope instanceof Environment ? scope.dimensionRegistry : scope;
  if (reference.type === 'namedType') {
    const dimension = registry?.dimensions.get(reference.name!);
    return dimension ? { kind: 'measurement', vector: dimension.vector } : { kind: 'named', name: reference.name! };
  }
  const element = checkedType(reference.element!, registry);
  return reference.type === 'listType' ? { kind: 'list', element } : { kind: 'nullable', element };
}

function formatCheckedType(type: CheckedType): string {
  if (type.kind === 'named') return type.name;
  if (type.kind === 'measurement') return 'measurement';
  if (type.kind === 'null') return 'null';
  return type.kind === 'list' ? `${formatCheckedType(type.element)}[]` : `${formatCheckedType(type.element)}?`;
}

function runtimeDescription(value: unknown): string {
  if (typeof value === 'number' && !Number.isFinite(value)) return String(value);
  let description: string;
  try { description = JSON.stringify(value) ?? String(value); } catch { description = String(value); }
  return description.replace(/[\x00-\x1f\x7f]/g, character => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`).slice(0, 160);
}

function sameMeasurementVector(value: MeasurementValue, vector: ReadonlyMap<string, number>): boolean {
  return Object.keys(value.unit.vector).length === vector.size
    && [...vector].every(([identity, exponent]) => value.unit.vector[identity] === exponent);
}

function matchesRuntimeType(
  value: unknown,
  target: TypeReferenceNode,
  env: Environment,
  file?: string,
  registry = env.dimensionRegistry
): boolean {
  if (target.type === 'nullableType') {
    return value === null || matchesRuntimeType(value, target.element!, env, file, registry);
  }
  if (target.type === 'listType') {
    return Array.isArray(value) && value.every(item => matchesRuntimeType(item, target.element!, env, file, registry));
  }

  const name = target.name!;
  const dimension = registry?.dimensions.get(name);
  if (dimension) return isMeasurement(value) && sameMeasurementVector(value, dimension.vector);
  if (name === 'Number') return typeof value === 'number';
  if (name === 'Complex') return isComplex(value);
  if (name === 'String') return typeof value === 'string';
  if (name === 'Boolean') return typeof value === 'boolean';
  if (name === 'DateTime') return isValidDateTime(value);

  const enumeration = env.enumDeclarations.get(name);
  if (enumeration) {
    if (typeof value !== 'number' && typeof value !== 'string') return false;
    if (!enumeration.resolvedValues) throw new Error(`Enum '${name}' has not been resolved`);
    return enumeration.resolvedValues.includes(value);
  }

  const declaration = env.recordTypes.get(name);
  if (declaration) {
    if (typeof value !== 'object' || value === null || Array.isArray(value) || isMeasurement(value)) return false;
    const record = value as Record<string, unknown>;
    return declaration.fields.every(field => {
      if (!Object.prototype.hasOwnProperty.call(record, field.name)) return field.optional;
      return matchesRuntimeType(record[field.name], field.annotation, env, file, fieldRegistry(field, registry));
    });
  }

  return staticError('AMX3001', `Unknown type '${name}'`, target.source, file);
}

/** Evaluate V0.2 expressions, including ranges and expression-form loops. */
export function evaluateExpression(
  node: V02ExpressionNode,
  env: Environment,
  file?: string
): unknown {
  switch (node.type) {
    case 'nullLiteral':
      return null;

    case 'recordConstructor': {
      const declaration = env.recordTypes.get(node.name);
      if (!declaration) throw new Error(`Unknown record type '${node.name}'`);
      const supplied = new Map(node.fields.map(field => [field.name, evaluateExpression(field.expression, env, file)]));
      const record: Record<string, unknown> = {};
      for (const field of declaration.fields) {
        record[field.name] = supplied.has(field.name) ? supplied.get(field.name)
          : field.defaultExpression ? evaluateFieldDefault(field, env, file) : null;
      }
      validateRuntimeValue(record, { kind: 'named', name: node.name }, env, node.source, file, `record ${node.name}`);
      return record;
    }

    case 'fieldAccess': {
      if (node.receiver.type === 'identifier') {
        const enumeration = env.enumValues.get(node.receiver.name);
        if (enumeration) return enumeration[node.field];
      }
      return (evaluateExpression(node.receiver, env, file) as Record<string, unknown>)[node.field];
    }

    case 'listAccess':
      return evalListAccess(node, env, file);

    case 'numberLiteral':
      return node.value;

    case 'imaginaryLiteral':
      return createComplex(0, node.coefficient, node.source, file);

    case 'stringLiteral':
      return node.value;

    case 'stringInterpolation':
      return node.parts.map(part => {
        if (typeof part === 'string') return part;
        const value = evaluateExpression(part, env, file);
        if (value === null) return 'null';
        if (typeof value === 'string' || typeof value === 'number') return String(value);
        if (typeof value === 'boolean') return value ? 'true' : 'false';
        if (isMeasurement(value)) return `${String(value.value)} ${value.unit.text}`;
        return staticError('AMX3007', 'Only String, Number, Boolean, measurement, and null values can be interpolated', part.source, file);
      }).join('');

    case 'booleanLiteral':
      return node.value;

    case 'identifier':
      if (node.name === 'PI') return Math.PI;
      if (node.name === 'E') return Math.E;
      // Pass source location for better diagnostics
      return env.get(node.name, node.source, file);

    case 'measurementAttachment': {
      const value = evaluateExpression(node.value, env, file);
      const unit = env.dimensionRegistry?.units.get(node.unit);
      if (!unit) return staticError('AMX3008', `Unknown or invisible unit '${node.unit}'`, node.unitSource ?? node.source, file);
      if (typeof value !== 'number') return staticError('AMX3007', 'Unit attachment requires a Number expression', node.source, file);
      const result = measurement(value, unitFromMetadata(unit));
      if (!Number.isFinite(measurementPhysicalValue(result))) {
        throwMeasurementDomainError('Measurement physical value must be finite', node.source, file);
      }
      return result;
    }

    case 'measurementConversion': {
      const value = evaluateExpression(node.value, env, file);
      const unit = env.dimensionRegistry?.units.get(node.unit);
      if (!unit) return staticError('AMX3008', `Unknown or invisible unit '${node.unit}'`, node.unitSource ?? node.source, file);
      if (!isMeasurement(value) || !sameMeasurementVector(value, unit.vector)) {
        return staticError('AMX3007', `Cannot convert value to unit '${node.unit}'`, node.source, file);
      }
      const target = unitFromMetadata(unit);
      const converted = measurementDisplayValue(measurementPhysicalValue(value), target);
      if (!Number.isFinite(converted)) throwMeasurementDomainError('Converted measurement value must be finite', node.source, file);
      return measurement(converted, target);
    }

    case 'binaryExpression':
      return evalBinary(node as BinaryExpressionNode, env, file);

    case 'typeTestExpression':
      return matchesRuntimeType(evaluateExpression(node.value, env, file), node.target, env, file);

    case 'unaryExpression':
      return evalUnary(node as UnaryExpressionNode, env, file);

    case 'conditionalExpression':
      return evalConditional(node as ConditionalExpressionNode, env, file);

    case 'bracedIfExpression':
      return evalBracedIfExpression(node as BracedIfExpressionNode, env, file);

    case 'listLiteral':
      return evalListLiteral(node as ListLiteralNode, env, file);

    case 'functionCall':
      return evalFunctionCall(node as FunctionCallNode, env, file);

    case 'qualifiedNativeCall': {
      const executor = env.getNativeCallExecutor();
      if (!executor) {
        return staticError(
          'AMX3004',
          `Qualified native call '${node.path.join('.')}' is unavailable in this evaluation context`,
          node.source,
          file
        );
      }
      const args = node.arguments.map(argument => evaluateExpression(argument, env, file));
      return executor(node, args, env, file);
    }

    case 'rangeExpression':
      return evalRange(node as RangeExpressionNode, env, file);

    case 'forExpression':
      return evalForExpression(node as ForExpressionNode, env, file);

    case 'matchExpression':
      return evalMatch(node, env, file);

    default: {
      // Exhaustiveness check: if a new node type is added without a case, this will fail to compile.
      const _exhaustive: never = node;
      throw new Error(`Unsupported expression node type: ${_exhaustive}`);
    }
  }
}

function evalMatch(node: MatchExpressionNode, env: Environment, file?: string): unknown {
  const value = evaluateExpression(node.expression, env, file);
  for (const arm of node.cases) {
    if (value === arm.value.value) return evaluateExpression(arm.expression, env, file);
  }
  return evaluateExpression(node.defaultExpression, env, file);
}

function evalBinary(
  node: BinaryExpressionNode,
  env: Environment,
  file?: string
): unknown {
  const left = evaluateExpression(node.left, env, file);
  const right = evaluateExpression(node.right, env, file);
  const operatorSource = node.operatorSource ?? node.source;

  switch (node.operator) {
    // Arithmetic (numeric)
    case '+':
    case '-': {
      if (isMeasurement(left) || isMeasurement(right)) {
        if (!isMeasurement(left) || !isMeasurement(right) || !sameMeasurementVector(left, new Map(Object.entries(right.unit.vector)))) {
          return staticError('AMX3007', 'Addition and subtraction require compatible measurements', operatorSource, file);
        }
        if (node.operator === '+' && (isAffineUnit(left.unit) || isAffineUnit(right.unit))) {
          return staticError('AMX3007', 'Direct addition of affine measurements is not supported', operatorSource, file);
        }
        const physicalLeft = measurementPhysicalValue(left);
        const physicalRight = measurementPhysicalValue(right);
        const physical = node.operator === '+' ? physicalLeft + physicalRight : physicalLeft - physicalRight;
        const value = node.operator === '+'
          ? measurementDisplayValue(physical, left.unit)
          : physical / left.unit.scale;
        if (!Number.isFinite(value) || !Number.isFinite(physical)) {
          throwMeasurementDomainError('Measurement arithmetic result must be finite', operatorSource, file);
        }
        return measurement(value, left.unit);
      }
      if (isComplex(left) || isComplex(right)) {
        return complexBinary(node.operator, left, right, operatorSource, file);
      }
      const lNum = toNumber(left, node.left);
      const rNum = toNumber(right, node.right);
      return node.operator === '+' ? lNum + rNum : lNum - rNum;
    }
    case '*':
    case '/': {
      if (isMeasurement(left) || isMeasurement(right)) {
        const numberUnit: MeasurementUnit = { scale: 1, offset: 0, vector: {}, factors: [], text: '1' };
        const leftMeasurement = isMeasurement(left) ? left : undefined;
        const rightMeasurement = isMeasurement(right) ? right : undefined;
        if (leftMeasurement && isAffineUnit(leftMeasurement.unit) || rightMeasurement && isAffineUnit(rightMeasurement.unit)) {
          return staticError(
            'AMX3007',
            node.operator === '*' ? 'Affine measurement multiplication is not supported' : 'Affine measurement division is not supported',
            operatorSource,
            file
          );
        }
        const leftValue = leftMeasurement ? leftMeasurement.value : toNumber(left, node.left);
        const rightValue = rightMeasurement ? rightMeasurement.value : toNumber(right, node.right);
        const leftUnit = leftMeasurement?.unit ?? numberUnit;
        const rightUnit = rightMeasurement?.unit ?? numberUnit;
        const leftPhysical = leftMeasurement ? measurementPhysicalValue(leftMeasurement) : leftValue;
        const rightPhysical = rightMeasurement ? measurementPhysicalValue(rightMeasurement) : rightValue;
        if (node.operator === '/' && rightPhysical === 0) {
          throwMeasurementDomainError('Measurement division by zero', operatorSource, file);
        }
        const unit = composeUnits(leftUnit, rightUnit, node.operator === '/');
        const physical = node.operator === '/'
          ? leftPhysical / rightPhysical
          : leftPhysical * rightPhysical;
        if (unit.vector && Object.keys(unit.vector).length === 0) {
          if (!Number.isFinite(physical)) throwMeasurementDomainError('Measurement arithmetic result must be finite', operatorSource, file);
          return physical;
        }
        const value = node.operator === '/' ? leftValue / rightValue : leftValue * rightValue;
        if (!Number.isFinite(unit.scale) || unit.scale <= 0 || !Number.isFinite(value) || !Number.isFinite(physical)) {
          throwMeasurementDomainError('Measurement arithmetic result must be finite', operatorSource, file);
        }
        return measurement(value, unit);
      }
      if (isComplex(left) || isComplex(right)) {
        return complexBinary(node.operator, left, right, operatorSource, file);
      }
      const lNum = toNumber(left, node.left);
      const rNum = toNumber(right, node.right);
      return node.operator === '*' ? lNum * rNum : lNum / rNum;
    }
    case '%': {
      const lNum = toNumber(left, node.left);
      const rNum = toNumber(right, node.right);
      return lNum % rNum;
    }
    case '^': {
      if (isMeasurement(left)) {
        if (isAffineUnit(left.unit)) {
          return staticError('AMX3007', 'Affine measurement powers are not supported', operatorSource, file);
        }
        const exponent = toNumber(right, node.right);
        if (!Number.isSafeInteger(exponent)) {
          return staticError('AMX3007', 'A dimensional power exponent must be an integer literal', node.right.source, file);
        }
        if (left.value === 0 && exponent < 0) {
          throwMeasurementDomainError('Zero measurement cannot be raised to a negative power', operatorSource, file);
        }
        const unit = powerUnit(left.unit, exponent);
        const value = Math.pow(left.value, exponent);
        if (!Number.isFinite(value) || !Number.isFinite(unit.scale)) {
          throwMeasurementDomainError('Measurement power result must be finite', operatorSource, file);
        }
        const result = measurement(value, unit);
        if (Object.keys(unit.vector).length === 0) return measurementPhysicalValue(result);
        return result;
      }
      if (isComplex(left)) return complexBinary('^', left, right, operatorSource, file);
      const lNum = toNumber(left, node.left);
      const rNum = toNumber(right, node.right);
      return Math.pow(lNum, rNum);
    }

    // Comparisons (produce boolean)
    case '==':
      if (isComplex(left) || isComplex(right)) return complexBinary('==', left, right, operatorSource, file);
      if (isMeasurement(left) && isMeasurement(right)) {
        return sameMeasurementVector(left, new Map(Object.entries(right.unit.vector)))
          && measurementPhysicalValue(left) === measurementPhysicalValue(right);
      }
      return left === right;
    case '!=':
      if (isComplex(left) || isComplex(right)) return complexBinary('!=', left, right, operatorSource, file);
      if (isMeasurement(left) && isMeasurement(right)) {
        return !sameMeasurementVector(left, new Map(Object.entries(right.unit.vector)))
          || measurementPhysicalValue(left) !== measurementPhysicalValue(right);
      }
      return left !== right;
    case '>':
      if (isMeasurement(left) && isMeasurement(right)) return measurementPhysicalValue(left) > measurementPhysicalValue(right);
      return toNumber(left, node.left) > toNumber(right, node.right);
    case '>=':
      if (isMeasurement(left) && isMeasurement(right)) return measurementPhysicalValue(left) >= measurementPhysicalValue(right);
      return toNumber(left, node.left) >= toNumber(right, node.right);
    case '<':
      if (isMeasurement(left) && isMeasurement(right)) return measurementPhysicalValue(left) < measurementPhysicalValue(right);
      return toNumber(left, node.left) < toNumber(right, node.right);
    case '<=':
      if (isMeasurement(left) && isMeasurement(right)) return measurementPhysicalValue(left) <= measurementPhysicalValue(right);
      return toNumber(left, node.left) <= toNumber(right, node.right);

    // Logical (short-circuit not required for simple impl; evaluate both then apply)
    case 'and':
      return toBoolean(left) && toBoolean(right);
    case 'or':
      return toBoolean(left) || toBoolean(right);

    default:
      throw new Error(`Unsupported binary operator: ${node.operator}`);
  }
}

function evalUnary(
  node: UnaryExpressionNode,
  env: Environment,
  file?: string
): unknown {
  const arg = evaluateExpression(node.argument, env, file);

  if (node.operator === '+' && isComplex(arg)) return complexUnary('+', arg, node.source, file);
  if (node.operator === '-') {
    if (isComplex(arg)) return complexUnary('-', arg, node.source, file);
    if (isMeasurement(arg)) return measurement(-arg.value, arg.unit);
    return -toNumber(arg, node.argument);
  }
  if (node.operator === 'not') {
    return !toBoolean(arg);
  }

  throw new Error(`Unsupported unary operator: ${node.operator}`);
}

export function evaluateBinaryValues(
  operator: BinaryExpressionNode['operator'],
  leftValue: unknown,
  rightValue: unknown,
  source?: SourceLocation,
  file?: string
): unknown {
  const environment = new Environment();
  const leftName = '__amxRuntimeLeftValue';
  const rightName = '__amxRuntimeRightValue';
  environment.set(leftName, leftValue);
  environment.set(rightName, rightValue);
  return evalBinary({
    type: 'binaryExpression',
    operator,
    left: { type: 'identifier', name: leftName, source },
    right: { type: 'identifier', name: rightName, source },
    operatorSource: source,
    source
  }, environment, file);
}

export function evaluateUnaryValue(
  operator: UnaryExpressionNode['operator'],
  value: unknown,
  source?: SourceLocation,
  file?: string
): unknown {
  const environment = new Environment();
  const name = '__amxRuntimeUnaryValue';
  environment.set(name, value);
  return evalUnary({
    type: 'unaryExpression',
    operator,
    argument: { type: 'identifier', name, source },
    source
  }, environment, file);
}

export function evaluateBuiltinValues(
  callee: string,
  values: readonly unknown[],
  source?: SourceLocation,
  file?: string,
  dimensionRegistry?: DimensionUnitRegistry,
  argumentSources: readonly (SourceLocation | undefined)[] = []
): unknown {
  const environment = new Environment();
  environment.dimensionRegistry = dimensionRegistry;
  const argumentsList = values.map((value, index) => {
    const name = `__amxRuntimeArgument${index}`;
    environment.set(name, value);
    return { type: 'identifier' as const, name, source: argumentSources[index] ?? source };
  });
  return evalFunctionCall({
    type: 'functionCall',
    callee,
    arguments: argumentsList,
    source
  }, environment, file);
}

export function evaluateListItem(
  listValue: unknown,
  indexValue: unknown,
  source?: SourceLocation,
  file?: string
): unknown {
  const environment = new Environment();
  const listName = '__amxRuntimeListValue';
  const indexName = '__amxRuntimeIndexValue';
  environment.set(listName, listValue);
  environment.set(indexName, indexValue);
  return evalListAccess({
    type: 'listAccess',
    receiver: { type: 'identifier', name: listName, source },
    index: { type: 'identifier', name: indexName, source },
    source
  }, environment, file);
}

export function evaluateRangeValues(
  startValue: unknown,
  endValue: unknown,
  source?: SourceLocation,
  file?: string
): number[] {
  const environment = new Environment();
  const startName = '__amxRuntimeRangeStart';
  const endName = '__amxRuntimeRangeEnd';
  environment.set(startName, startValue);
  environment.set(endName, endValue);
  return evalRange({
    type: 'rangeExpression',
    start: { type: 'identifier', name: startName, source },
    end: { type: 'identifier', name: endName, source },
    source
  }, environment, file);
}

export function evaluateListAddition(
  list: unknown,
  value: unknown,
  position: unknown,
  mutable: boolean,
  targetName: string,
  source?: SourceLocation,
  file?: string
): void {
  const environment = new Environment();
  environment.set(targetName, list);
  if (!mutable) environment.markImmutable(list);
  const valueName = '__amxRuntimeListAddValue';
  const positionName = '__amxRuntimeListAddPosition';
  environment.set(valueName, value);
  environment.set(positionName, position);
  evaluateAddStatement({
    type: 'addStatement', name: targetName,
    value: { type: 'identifier', name: valueName, source },
    ...(position === undefined ? {} : { index: { type: 'identifier' as const, name: positionName, source } }),
    source
  }, environment, file);
}

export function evaluateListRemoval(
  list: unknown,
  count: unknown,
  position: unknown,
  mutable: boolean,
  targetName: string,
  source?: SourceLocation,
  file?: string
): void {
  const environment = new Environment();
  environment.set(targetName, list);
  if (!mutable) environment.markImmutable(list);
  const countName = '__amxRuntimeListRemoveCount';
  const positionName = '__amxRuntimeListRemovePosition';
  environment.set(countName, count);
  environment.set(positionName, position);
  evaluateRemoveStatement({
    type: 'removeStatement', name: targetName,
    count: { type: 'identifier', name: countName, source },
    ...(position === undefined ? {} : { index: { type: 'identifier' as const, name: positionName, source } }),
    source
  }, environment, file);
}

export function evaluateIterableValue(
  value: unknown,
  source?: SourceLocation,
  file?: string
): unknown[] {
  const environment = new Environment();
  const name = '__amxRuntimeIterableValue';
  environment.set(name, value);
  return evaluateLoopIterable({ type: 'identifier', name, source }, environment, file);
}

function evalConditional(
  node: ConditionalExpressionNode,
  env: Environment,
  file?: string
): unknown {
  const testVal = evaluateExpression(node.test, env, file);
  return toBoolean(testVal)
    ? evaluateExpression(node.consequent, env, file)
    : evaluateExpression(node.alternate, env, file);
}

class ConditionalValueReturn {
  constructor(readonly value: unknown) {}
}

class ForExpressionReturn {
  constructor(readonly value: unknown) {}
}

class FunctionBodyReturn {
  constructor(readonly value: unknown) {}
}

const conditionalReturnDepth = new WeakMap<Environment, number>();
const forExpressionDepth = new WeakMap<Environment, number>();
const functionReturnDepth = new WeakMap<Environment, number>();
const scopedBindings = new WeakMap<Environment, Array<Map<string, { existed: boolean; value: unknown }>>>();

function withDepth<T>(depths: WeakMap<Environment, number>, env: Environment, run: () => T): T {
  depths.set(env, (depths.get(env) ?? 0) + 1);
  try {
    return run();
  } finally {
    const depth = depths.get(env)! - 1;
    if (depth) depths.set(env, depth);
    else depths.delete(env);
  }
}

function rememberScopedBinding(name: string, env: Environment): void {
  const scopes = scopedBindings.get(env);
  const currentScope = scopes?.[scopes.length - 1];
  if (!currentScope || currentScope.has(name)) return;
  const existed = env.has(name);
  currentScope.set(name, { existed, value: existed ? env.get(name) : undefined });
}

function evaluateScopedStatements(statements: StatementNode[], env: Environment, file?: string): void {
  const scopes = scopedBindings.get(env) ?? [];
  const bindings = new Map<string, { existed: boolean; value: unknown }>();
  scopes.push(bindings);
  scopedBindings.set(env, scopes);
  try {
    evaluateStatements(statements, env, file);
  } finally {
    scopes.pop();
    for (const [name, previous] of bindings) {
      if (previous.existed) env.set(name, previous.value);
      else env.delete(name);
    }
    if (!scopes.length) scopedBindings.delete(env);
  }
}

function evalBracedIfExpression(node: BracedIfExpressionNode, env: Environment, file?: string): unknown {
  const branch = toBoolean(evaluateExpression(node.test, env, file)) ? node.consequent : node.alternate;
  const closingSource = branch === node.consequent ? node.consequentSource : node.alternateSource;
  try {
    withDepth(conditionalReturnDepth, env, () => evaluateScopedStatements(branch, env, file));
  } catch (error) {
    if (error instanceof ConditionalValueReturn) return error.value;
    throw error;
  }
  return staticError('AMX3021', 'Every possible path in an if expression must return a value', closingSource ?? node.source, file);
}

function evalListLiteral(
  node: ListLiteralNode,
  env: Environment,
  file?: string
): unknown[] {
  return node.elements.map(el => evaluateExpression(el, env, file));
}

function evalListAccess(node: ListAccessNode, env: Environment, file?: string): unknown {
  const receiver = evaluateExpression(node.receiver, env, file);
  const index = evaluateExpression(node.index, env, file);
  if (!Array.isArray(receiver)) {
    throwListOperationError('List access requires a list value', node.source, file);
  }
  if (typeof index !== 'number' || !Number.isFinite(index) || !Number.isInteger(index) || index < 1) {
    throwListOperationError(`List index must be a positive integer; got ${runtimeDescription(index)}`, node.index.source ?? node.source, file);
  }
  if (index > receiver.length) {
    throwListOperationError(`List index ${index} is out of bounds for length ${receiver.length}; expected 1..${receiver.length}`, node.index.source ?? node.source, file);
  }
  return receiver[index - 1];
}

function functionArgumentSource(expression: V02ExpressionNode, fallback?: SourceLocation): SourceLocation | undefined {
  if (expression.type === 'binaryExpression') {
    return functionArgumentSource(expression.left, fallback) ?? expression.operatorSource ?? expression.source ?? fallback;
  }
  if (expression.type === 'unaryExpression') {
    const operandSource = functionArgumentSource(expression.argument, fallback);
    if (operandSource) {
      return {
        line: operandSource.line,
        column: Math.max(1, operandSource.column - (expression.operator === 'not' ? 3 : 1))
      };
    }
  }
  if (expression.type === 'measurementAttachment' || expression.type === 'measurementConversion') {
    return functionArgumentSource(expression.value, fallback) ?? expression.source ?? fallback;
  }
  return expression.source ?? fallback;
}

function copyArrayTree(value: unknown): unknown {
  return Array.isArray(value) ? value.map(copyArrayTree) : value;
}

function isListParameter(type: CheckedType): boolean {
  return type.kind === 'list' || (type.kind === 'nullable' && type.element.kind === 'list');
}

function evalFunctionCall(
  node: FunctionCallNode,
  env: Environment,
  file?: string
): unknown {
  const args = node.arguments.map(a => evaluateExpression(a, env, file));
  const userFunction = env.functions.get(node.callee);
  if (userFunction) {
    const functionRegistry = fieldRegistry(userFunction, env.dimensionRegistry);
    const parameters: Record<string, unknown> = {};
    userFunction.parameters.forEach((parameter, index) => {
      const parameterType = checkedType(parameter.annotation, functionRegistry);
      validateRuntimeValue(args[index], parameterType, env, node.arguments[index]?.source ?? node.source, file, `function ${node.callee}.${parameter.name}`);
      const value = args[index];
      parameters[parameter.name] = isListParameter(parameterType) && value !== null
        ? copyArrayTree(value)
        : value;
    });
    const frame = env.createCallFrame(parameters);
    frame.dimensionRegistry = functionRegistry;
    userFunction.parameters.forEach(parameter => {
      frame.bindingTypes.set(parameter.name, checkedType(parameter.annotation, functionRegistry));
    });
    let result: unknown;
    const body = userFunction.body;
    if (body.kind === 'expression') {
      result = evaluateExpression(body.expression, frame, file);
    } else {
      let returned = false;
      try {
        withDepth(functionReturnDepth, frame, () => evaluateStatements(body.statements, frame, file));
      } catch (error) {
        if (!(error instanceof FunctionBodyReturn)) throw error;
        returned = true;
        result = error.value;
      }
      if (!returned) throwFunctionFallthrough(body.closingSource, file);
    }
    validateRuntimeValue(result, checkedType(userFunction.returnType, functionRegistry), env, node.source, file, `function ${node.callee} return`);
    return result;
  }
  const values = args[0];
  if (['sum', 'mean', 'min', 'max'].includes(node.callee) && Array.isArray(values)
    && (values.length > 0 && isMeasurement(values[0]))) {
    const measurements = values as MeasurementValue[];
    const first = measurements[0];
    for (const current of measurements) {
      if (!sameMeasurementVector(first, new Map(Object.entries(current.unit.vector)))) {
        return staticError('AMX3007', `${node.callee} requires compatible measurement dimensions`, node.source, file);
      }
      if (Array.isArray(values) && values.length > 0 && typeof values[0] === 'number'
        && ['sum', 'mean', 'min', 'max'].includes(node.callee)) {
        return evaluateStandardLibraryCall(node.callee, args, node.source, file);
      }
    }
    if (node.callee === 'min' || node.callee === 'max') {
      if (!measurements.length) return evaluateStandardLibraryCall(node.callee, args, node.source, file);
      return measurements.reduce((best, current) => {
        const better = node.callee === 'min'
          ? measurementPhysicalValue(current) < measurementPhysicalValue(best)
          : measurementPhysicalValue(current) > measurementPhysicalValue(best);
        return better ? current : best;
      });
    }
    const physicalSum = measurements.reduce((sum, current) => sum + measurementPhysicalValue(current), 0);
    const physicalResult = node.callee === 'mean' ? physicalSum / measurements.length : physicalSum;
    const value = measurementDisplayValue(physicalResult, first.unit);
    if (!Number.isFinite(physicalSum) || !Number.isFinite(physicalResult) || !Number.isFinite(value)) {
      throwMeasurementDomainError(`${node.callee} result must be finite`, node.source, file);
    }
    return measurement(value, first.unit);
  }
  if (node.callee === 'sum' && Array.isArray(values) && values.length === 0
    && node.arguments[0]?.type === 'identifier') {
    const type = env.bindingTypes.get(node.arguments[0].name);
    if (type?.kind === 'list' && type.element.kind === 'measurement' && env.dimensionRegistry) {
      return measurement(0, canonicalUnit(type.element.vector, env.dimensionRegistry));
    }
  }
  if (isMeasurement(args[0])) {
    const value = args[0];
    if (isMathematicalFunction(node.callee)) {
      if (Object.keys(value.unit.vector).length !== 0) {
        return staticError(
          'AMX3007',
          `'${node.callee}' requires a Number or dimensionless Measurement`,
          node.arguments[0]?.source ?? node.source,
          file
        );
      }
      return evaluateStandardLibraryCall(
        node.callee,
        [measurementPhysicalValue(value)],
        node.source,
        file
      );
    }
    switch (node.callee) {
      case 'abs':
        return measurement(Math.abs(value.value), value.unit);
      case 'round': {
        const digits = args.length > 1 ? toNumber(args[1], node.arguments[1]) : 0;
        const factor = Math.pow(10, Math.trunc(digits));
        const rounded = Math.round(value.value * factor) / factor;
        if (!Number.isFinite(rounded)) throwMeasurementDomainError('round result must be finite', node.source, file);
        return measurement(rounded, value.unit);
      }
      case 'sqrt': {
        if (isAffineUnit(value.unit)) {
          return staticError('AMX3007', 'Affine measurement sqrt is not supported', node.source, file);
        }
        const physical = measurementPhysicalValue(value);
        if (physical < 0) throwMeasurementDomainError('sqrt of a negative measurement value', node.source, file);
        if (!env.dimensionRegistry) throw new Error('Measurement registry is unavailable during sqrt evaluation');
        try {
          const result = sqrtMeasurement(value, env.dimensionRegistry);
          if (!Number.isFinite(result.value) || !Number.isFinite(result.unit.scale)) {
            throwMeasurementDomainError('sqrt result must be finite', node.source, file);
          }
          if (Object.keys(result.unit.vector).length === 0) return measurementPhysicalValue(result);
          return result;
        } catch (error) {
          if (error instanceof Error && error.message.startsWith('sqrt requires')) {
            return staticError('AMX3007', error.message, node.source, file);
          }
          throw error;
        }
      }
      case 'pow': {
        if (isAffineUnit(value.unit)) {
          return staticError('AMX3007', 'Affine measurement powers are not supported', node.source, file);
        }
        const exponent = toNumber(args[1], node.arguments[1]);
        if (!Number.isSafeInteger(exponent)) return staticError('AMX3007', 'A dimensional pow exponent must be an integer literal', node.arguments[1]?.source, file);
        if (value.value === 0 && exponent < 0) throwMeasurementDomainError('Zero measurement cannot be raised to a negative power', node.source, file);
        const unit = powerUnit(value.unit, exponent);
        const result = Math.pow(value.value, exponent);
        if (!Number.isFinite(result) || !Number.isFinite(unit.scale)) throwMeasurementDomainError('pow result must be finite', node.source, file);
        const powered = measurement(result, unit);
        if (!Object.keys(unit.vector).length) return measurementPhysicalValue(powered);
        return powered;
      }
    }
  }
  return evaluateStandardLibraryCall(
    node.callee,
    args,
    node.source,
    file,
    node.arguments.map(argument => functionArgumentSource(argument, node.source))
  );
}

function toNumber(v: unknown, nodeForError?: V02ExpressionNode): number {
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return v ? 1 : 0;
  if (typeof v === 'string') {
    const n = Number(v);
    if (!Number.isNaN(n)) return n;
  }
  const loc = nodeForError?.source;
  const locInfo = loc ? ` at line ${loc.line}` : '';
  throw new Error(`Cannot convert value to number${locInfo}`);
}

export function toBoolean(v: unknown): boolean {
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return v !== 0;
  if (typeof v === 'string') return v.length > 0;
  // Treat non-empty arrays/objects as truthy for list/aggregate contexts
  if (Array.isArray(v)) return v.length > 0;
  if (v && typeof v === 'object') return true;
  return false;
}

export function evaluateStatements(statements: StatementNode[], env: Environment, file?: string): void {
  const priorStatementIndex = env.currentStatementIndex;
  try {
    for (let statementIndex = 0; statementIndex < statements.length; statementIndex++) {
      env.currentStatementIndex = statementIndex;
      evaluateStatement(statements[statementIndex], env, file);
    }
  } finally {
    env.currentStatementIndex = priorStatementIndex;
  }
}

function snapshotValue(value: unknown): ViewDataValue {
  if (isComplex(value)) return value;
  if (isMeasurement(value)) return `${value.value} ${value.unit.text}`;
  if (Array.isArray(value)) return Object.freeze(value.map(snapshotValue));
  if (value && typeof value === 'object') {
    const copy: Record<string, ViewDataValue> = {};
    for (const [key, item] of Object.entries(value)) copy[key] = snapshotValue(item);
    return Object.freeze(copy);
  }
  return value as string | number | boolean | null;
}

function snapshotView(name: string, env: Environment, file?: string, source?: SourceLocation): ViewEmission {
  const declaration = env.viewDefinitions.get(name);
  if (!declaration) return staticError('AMX3001', `Unknown visualization '${name}'`, source, file);
  const value = env.get(declaration.binding, declaration.bindingSource, file);
  if (!Array.isArray(value)) {
    const diagnostic = inputError('AMX4003', `Visualization '${name}' requires a list value`, {
      file, line: declaration.bindingSource?.line, column: declaration.bindingSource?.column,
      dataPath: `visualization ${name}`, expected: 'list', actual: Array.isArray(value) ? 'list' : typeof value
    });
    throwInputErrors([diagnostic]);
  }

  let labels: readonly string[] | undefined;
  let headings: readonly string[] | undefined;
  let measurementDescriptors: ChartViewEmission['measurementDescriptors'];
  let showTable = false;
  let viewData: readonly ViewDataValue[];
  if (declaration.type === 'chartDeclaration') {
    const showTableOption = declaration.options.find(option => option.type === 'chartShowTableOption');
    if (showTableOption?.type === 'chartShowTableOption') {
      const resolved = evaluateExpression(showTableOption.expression, env, file);
      if (typeof resolved !== 'boolean') {
        staticError('AMX3002', `Expected Boolean, got ${typeof resolved}`, showTableOption.expression.source, file);
      }
      showTable = resolved;
    }
    const labelsOption = declaration.options.find(option => option.type === 'chartFieldOption' && option.role === 'labels');
    if (labelsOption?.type === 'chartFieldOption') {
      const labelValues = env.get(labelsOption.field, labelsOption.fieldSource, file);
      if (!Array.isArray(labelValues) || !labelValues.every(label => typeof label === 'string')) {
        const diagnostic = inputError('AMX4003', `Chart '${name}' labels must be a String[] value`, {
          file, line: labelsOption.source?.line, column: labelsOption.source?.column,
          dataPath: `visualization ${name}.labels`, expected: 'String[]', actual: Array.isArray(labelValues) ? 'invalid list value' : typeof labelValues
        });
        throwInputErrors([diagnostic]);
      }
      if (labelValues.length !== value.length) {
        const diagnostic = inputError('AMX4003', `Chart '${name}' has ${value.length} values but ${labelValues.length} labels`, {
          file, line: labelsOption.source?.line, column: labelsOption.source?.column,
          dataPath: `visualization ${name}.labels`, expected: `${value.length} labels`, actual: `${labelValues.length} labels`
        });
        throwInputErrors([diagnostic]);
      }
      labels = snapshotValue(labelValues) as readonly string[];
    }
    const normalized = normalizeChartMeasurements(value, declaration, name, file);
    viewData = normalized.data;
    headings = normalized.headings;
    measurementDescriptors = normalized.measurementDescriptors;
  } else {
    viewData = snapshotValue(value) as readonly ViewDataValue[];
  }

  const emission = {
    name, data: viewData,
    documentNodeIndex: env.currentDocumentNodeIndex, statementIndex: env.currentStatementIndex, source
  };
  return declaration.type === 'tableDeclaration'
    ? Object.freeze({ kind: 'table', ...emission, declaration })
    : Object.freeze({
      kind: 'chart', ...emission, declaration, showTable,
      ...(labels ? { labels } : {}), ...(headings ? { headings } : {}),
      ...(measurementDescriptors?.length ? { measurementDescriptors } : {})
    });
}

function normalizeChartMeasurements(
  data: unknown[],
  declaration: ChartDeclarationNode,
  name: string,
  file?: string
): {
  data: readonly ViewDataValue[];
  headings: readonly string[];
  measurementDescriptors: ChartViewEmission['measurementDescriptors'];
} {
  const scatter = declaration.kind === 'scatter';
  const selectedColumns: Array<{
    role: 'series' | 'x' | 'y';
    field?: string;
    label: string;
    source?: SourceLocation;
  }> = scatter
    ? declaration.options
      .filter((option): option is ChartFieldOptionNode => option.type === 'chartFieldOption' && (option.role === 'x' || option.role === 'y'))
      .map(option => ({ role: option.role as 'x' | 'y', field: option.field, label: option.role, source: option.source }))
    : declaration.options
      .filter((option): option is ChartSeriesOptionNode => option.type === 'chartSeriesOption')
      .map(option => ({ role: 'series' as const, field: option.field, label: option.label, source: option.source }));
  const chosenUnits = selectedColumns.map(column => {
    const field = column.field;
    const values = data.map(item => item !== null && typeof item === 'object' && !Array.isArray(item) && !isMeasurement(item)
      ? (item as Record<string, unknown>)[field ?? '']
      : field === undefined ? item : undefined);
    const first = values.find(value => value !== null && value !== undefined);
    const measurementFirst = isMeasurement(first) ? first : undefined;
    for (const value of values) {
      if (value === null || value === undefined) continue;
      if (measurementFirst) {
        if (!isMeasurement(value) || !sameMeasurementUnits(value, measurementFirst)) {
          staticError('AMX3007', `Chart '${name}' contains incompatible measurement dimensions`, column.source, file, declaration.source);
        }
      } else if (isMeasurement(value)) {
        staticError('AMX3007', `Chart '${name}' mixes measurements with non-measurement values`, column.source, file, declaration.source);
      }
    }
    return measurementFirst;
  });

  const headings = scatter
    ? (['x', 'y'] as const).map((axis, index) => chosenUnits[index] ? `${axis} (${chosenUnits[index]!.unit.text})` : axis).concat('group')
    : ['label', ...selectedColumns.flatMap((column, index) => column.role === 'series'
      ? [chosenUnits[index] ? `${column.label} (${chosenUnits[index]!.unit.text})` : column.label]
      : [])];
  const measurementDescriptors = selectedColumns.flatMap((column, index) => {
    const unit = chosenUnits[index]?.unit;
    if (!unit) return [];
    return [Object.freeze({
      role: column.role,
      ...(column.field === undefined ? {} : { field: column.field }),
      label: column.label,
      unit: Object.freeze({
        text: unit.text,
        scale: unit.scale,
        vector: Object.freeze({ ...unit.vector }),
        factors: Object.freeze(unit.factors.map(factor => Object.freeze({ ...factor })))
      })
    })];
  });
  const normalizedData = data.map((item): ViewDataValue => {
    if (item !== null && typeof item === 'object' && !Array.isArray(item) && !isMeasurement(item)) {
      const values: Record<string, ViewDataValue> = {};
      for (const [field, value] of Object.entries(item)) {
        const columnIndex = selectedColumns.findIndex(column => column.field === field);
        values[field] = columnIndex < 0
          ? snapshotValue(value)
          : normalizeChartValue(value, chosenUnits[columnIndex], name, selectedColumns[columnIndex]?.source, declaration, file);
      }
      return Object.freeze(values);
    }
    return normalizeChartValue(item, chosenUnits[0], name, selectedColumns[0]?.source, declaration, file);
  });
  return {
    data: Object.freeze(normalizedData),
    headings: Object.freeze(headings),
    measurementDescriptors: Object.freeze(measurementDescriptors)
  };
}

function normalizeChartValue(
  value: unknown,
  target: MeasurementValue | undefined,
  name: string,
  source: SourceLocation | undefined,
  declaration: ChartDeclarationNode,
  file?: string
): ViewDataValue {
  if (value === null || value === undefined) return null;
  if (!target) return snapshotValue(value);
  if (!isMeasurement(value) || !sameMeasurementUnits(value, target)) {
    staticError('AMX3007', `Chart '${name}' contains an incompatible measurement value`, source, file, declaration.source);
  }
  const converted = measurementDisplayValue(measurementPhysicalValue(value), target.unit);
  if (!Number.isFinite(converted)) {
    staticError('AMX3007', `Chart '${name}' measurement cannot be normalized to its first display unit`, source, file, declaration.source);
  }
  return converted;
}

function sameMeasurementUnits(left: MeasurementValue, right: MeasurementValue): boolean {
  const leftEntries = Object.entries(left.unit.vector);
  return leftEntries.length === Object.keys(right.unit.vector).length
    && leftEntries.every(([identity, exponent]) => right.unit.vector[identity] === exponent);
}

function evaluateStatement(statement: StatementNode, env: Environment, file?: string): void {
  switch (statement.type) {
    case 'importDeclaration': case 'exportNamesDeclaration':
      // Import materialization is the module loader's responsibility; imported
      // names are already present in the environment before statements run.
      return;
    case 'dimensionDeclaration': case 'unitDeclaration':
      return;
    case 'inputDeclaration':
      // Input values are validated and seeded by the module loader before evaluation.
      return;
    case 'tableDeclaration': case 'chartDeclaration':
      env.viewDefinitions.set(statement.name, statement);
      return;
    case 'diagramDeclaration':
      env.diagramEmissions.push({
        model: createDiagramModel(
          statement,
          env,
          file,
          env.currentDocumentNodeIndex,
          env.currentStatementIndex
        )
      });
      return;
    case 'showStatement':
      env.viewEmissions.push(snapshotView(statement.name, env, file, statement.source));
      return;
    case 'typeDeclaration':
      env.recordTypes.set(statement.name, statement);
      return;
    case 'enumDeclaration': {
      const values = statement.resolvedValues ?? statement.members.map((member, index) => {
        if (!member.value) return index + 1;
        if (member.value.type === 'numberLiteral' || member.value.type === 'stringLiteral') return member.value.value;
        return staticError('AMX3020', 'Only constant values can be assigned to enum members', member.valueSource ?? member.value.source, file);
      });
      const enumeration: Record<string, string | number> = {};
      statement.members.forEach((member, index) => { enumeration[member.name] = values[index]; });
      env.enumDeclarations.set(statement.name, statement);
      env.enumValues.set(statement.name, enumeration);
      return;
    }
    case 'functionDeclaration':
      env.functions.set(statement.name, statement);
      return;
    case 'variableDeclaration':
      {
        rememberScopedBinding(statement.name, env);
        const value = evaluateExpression(statement.expression, env, file);
        const type = env.bindingTypes.get(statement.name);
        if (type) validateRuntimeValue(value, type, env, statement.source, file, statement.name);
        env.set(statement.name, value);
      }
      return;
    case 'assignmentStatement': {
      const value = evaluateExpression(statement.expression, env, file);
      const type = env.bindingTypes.get(statement.name);
      if (type) validateRuntimeValue(value, type, env, statement.source, file, statement.name);
      env.update(statement.name, value, statement.source, file);
      return;
    }
    case 'compoundAssignmentStatement': {
      const value = evaluateExpression({
        type: 'binaryExpression',
        operator: '+',
        left: { type: 'identifier', name: statement.name, source: statement.source },
        right: statement.expression,
        source: statement.source
      }, env, file);
      const type = env.bindingTypes.get(statement.name);
      if (type) validateRuntimeValue(value, type, env, statement.source, file, statement.name);
      env.update(statement.name, value, statement.source, file);
      return;
    }
    case 'addStatement':
      evaluateAddStatement(statement, env, file);
      return;
    case 'removeStatement':
      evaluateRemoveStatement(statement, env, file);
      return;
    case 'forStatement':
      evalForStatement(statement, env, file);
      return;
    case 'bracedIfStatement':
      evalBracedIfStatement(statement, env, file);
      return;
    case 'returnStatement':
      if (conditionalReturnDepth.has(env)) {
        throw new ConditionalValueReturn(evaluateExpression(statement.expression, env, file));
      }
      if (forExpressionDepth.has(env)) {
        throw new ForExpressionReturn(evaluateExpression(statement.expression, env, file));
      }
      if (functionReturnDepth.has(env)) {
        throw new FunctionBodyReturn(evaluateExpression(statement.expression, env, file));
      }
      throwInvalidReturnContext(statement.source, file);
  }
}

function evalBracedIfStatement(node: BracedIfStatementNode, env: Environment, file?: string): void {
  const branch = toBoolean(evaluateExpression(node.test, env, file)) ? node.consequent : node.alternate;
  if (branch) evaluateScopedStatements(branch, env, file);
}

function mutationTarget(name: string, env: Environment, source?: SourceLocation, file?: string): unknown[] {
  const target = env.get(name, source, file);
  if (!Array.isArray(target)) throwListOperationError(`Mutation target '${name}' is not a list`, source, file);
  if (env.isImmutable(target)) throwListOperationError(`Cannot mutate immutable imported list '${name}'`, source, file);
  return target;
}

function mutationElementType(name: string, env: Environment): CheckedType | undefined {
  const type = env.bindingTypes.get(name);
  return type?.kind === 'list' ? type.element : undefined;
}

function checkedPositiveInteger(value: unknown, description: string, source: SourceLocation | undefined, file?: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || !Number.isInteger(value) || value < 1) {
    throwListOperationError(`${description} must be a positive integer; got ${runtimeDescription(value)}`, source, file);
  }
  return value;
}

function evaluateAddStatement(node: AddStatementNode, env: Environment, file?: string): void {
  const target = mutationTarget(node.name, env, node.source, file);
  const value = evaluateExpression(node.value, env, file);
  const elementType = mutationElementType(node.name, env);
  if (elementType) validateRuntimeValue(value, elementType, env, node.value.source ?? node.source, file, `${node.name} element`);
  const position = node.index
    ? checkedPositiveInteger(evaluateExpression(node.index, env, file), 'Insertion position', node.index.source ?? node.source, file)
    : target.length + 1;
  if (position > target.length + 1) {
    throwListOperationError(`Insertion position ${position} is out of bounds for length ${target.length}; expected 1..${target.length + 1}`, node.index?.source ?? node.source, file);
  }
  target.splice(position - 1, 0, value);
}

function evaluateRemoveStatement(node: RemoveStatementNode, env: Environment, file?: string): void {
  const target = mutationTarget(node.name, env, node.source, file);
  const count = checkedPositiveInteger(evaluateExpression(node.count, env, file), 'Removal count', node.count.source ?? node.source, file);
  if (target.length === 0) throwListOperationError('Cannot remove from an empty list', node.source, file);
  if (!node.index) {
    target.pop();
    return;
  }
  const position = checkedPositiveInteger(evaluateExpression(node.index, env, file), 'Removal position', node.index.source ?? node.source, file);
  if (position > target.length) {
    throwListOperationError(`Removal position ${position} is out of bounds for length ${target.length}; expected 1..${target.length}`, node.index.source ?? node.source, file);
  }
  if (count > target.length - position + 1) {
    throwListOperationError(`Removal interval ${position}..${position + count - 1} exceeds list length ${target.length}`, node.count.source ?? node.source, file);
  }
  target.splice(position - 1, count);
}

function evalRange(node: RangeExpressionNode, env: Environment, file?: string): number[] {
  const start = evaluateExpression(node.start, env, file);
  const end = evaluateExpression(node.end, env, file);
  if (typeof start !== 'number' || !Number.isFinite(start) || !Number.isInteger(start)
      || typeof end !== 'number' || !Number.isFinite(end) || !Number.isInteger(end)) {
    throwInvalidRangeBounds(node.source, file);
  }
  const values: number[] = [];
  const step = start <= end ? 1 : -1;
  for (let value = start; step > 0 ? value <= end : value >= end; value += step) {
    values.push(value);
    if (value + step === value && value !== end) throwInvalidRangeBounds(node.source, file);
  }
  return values;
}

function evalForStatement(node: ForStatementNode, env: Environment, file?: string): void {
  const values = evaluateLoopIterable(node.iterable, env, file);
  withLoopBinding(node.variable, values, env, () => {
    if (functionReturnDepth.has(env)) evaluateScopedStatements(node.body, env, file);
    else evaluateStatements(node.body, env, file);
  });
}

function evalForExpression(node: ForExpressionNode, env: Environment, file?: string): unknown[] {
  const values = evaluateLoopIterable(node.iterable, env, file);
  const results: unknown[] = [];
  withDepth(forExpressionDepth, env, () => withLoopBinding(node.variable, values, env, () => {
    for (const statement of node.body) {
      if (statement.type === 'returnStatement') {
        results.push(evaluateExpression(statement.expression, env, file));
      } else {
        try {
          evaluateStatement(statement, env, file);
        } catch (error) {
          if (error instanceof ForExpressionReturn) results.push(error.value);
          else throw error;
        }
      }
    }
  }));
  return results;
}

export function evaluateLoopIterable(node: V02ExpressionNode, env: Environment, file?: string): unknown[] {
  const value = evaluateExpression(node, env, file);
  if (!Array.isArray(value)) throwInvalidLoopIterable(node.source, file);
  return value.slice();
}

export function withLoopBinding(
  name: string,
  values: unknown[],
  env: Environment,
  runIteration: () => void
): void {
  const existed = env.has(name);
  const previous = existed ? env.get(name) : undefined;
  try {
    for (const value of values) {
      env.set(name, value);
      runIteration();
    }
  } finally {
    if (existed) env.set(name, previous);
    else env.delete(name);
  }
}
