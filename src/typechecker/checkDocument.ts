import type { AstNode } from 'langium';
import { ChartDeclarationNode, ChartFieldOptionNode, ChartSeriesOptionNode, DiagramContentNode, DiagramDeclarationNode, DiagramElementNode, DiagramPropertyNode, DimensionDeclarationNode, EnumDeclarationNode, ExportNamesDeclarationNode, FunctionDeclarationNode, InputDeclarationNode, OpenAmxDocument, RecordFieldNode, SourceLocation, StatementNode, TableDeclarationNode, TypeDeclarationNode, TypeReferenceNode, TypeScriptCodeBlockNode, UnitDeclarationNode, V02ExpressionNode, VisualizationOptionNode } from '../ast/types';
import { moduleError, staticError } from '../diagnostics/errors';
import { physicalValue } from '../runtime/measurement';
import { isValidDateTime } from '../runtime/dateTime';
import type { DimensionMetadata, DimensionUnitRegistry, UnitMetadata } from './dimensionTypes';
import { fieldRegistry, setDeclaringRegistry } from './declarationRegistry';
import { checkTypeScriptBlock } from './typescriptAnalysis';
import type { TypeScriptOutputBinding } from './typescriptAnalysis';
import { amxTypir, createAmxLangiumDocument, getAmxLangiumDocumentMetadata } from '../language/amx-module';
import { linkAmxDocuments } from '../language/amx-linking';
import { registerAmxRuntimeModels } from '../language/amx-runtime';
import type { AmxVisibleSymbol } from '../language/amx-linking';
import type { AmxInferenceContext } from '../language/amx-typir';
import type { Expression as LangiumExpression } from '../language/generated/ast';
import {
  NATIVE_API_BY_PATH,
  NATIVE_API_EXCLUSIONS_BY_PATH,
  type NativeMeasurementRuleId,
  type NativeApiSignature,
  type NativeApiValueCategory,
  type NativeApiResultShapeRule
} from '../numeric/nativeApi';

function visitLangiumNodes(node: AstNode, visit: (node: AstNode) => void): void {
  visit(node);
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item && typeof item === 'object' && '$type' in item) {
          visitLangiumNodes(item as AstNode, visit);
        }
      }
    } else if (value && typeof value === 'object' && '$type' in value) {
      visitLangiumNodes(value as AstNode, visit);
    }
  }
}

function langiumExpressionType(expression: V02ExpressionNode): string | undefined {
  switch (expression.type) {
    case 'numberLiteral': return 'NumberLiteral';
    case 'imaginaryLiteral': return 'ImaginaryLiteral';
    case 'booleanLiteral': return 'BooleanLiteral';
    case 'stringLiteral': return 'StringLiteral';
    case 'nullLiteral': return 'NullLiteral';
    case 'identifier': return 'Identifier';
    case 'unaryExpression': return 'UnaryExpression';
    case 'binaryExpression': return `BinaryExpression:${expression.operator}`;
    case 'conditionalExpression': return 'ConditionalExpression';
    case 'typeTestExpression': return 'TypeTestExpression';
    case 'rangeExpression': return 'RangeExpression';
    case 'measurementAttachment': return 'MeasurementAttachment';
    case 'measurementConversion': return 'MeasurementConversion';
    case 'functionCall': return 'FunctionCall';
    case 'qualifiedNativeCall': return 'QualifiedNativeCall';
    case 'listLiteral': return 'ListLiteral';
    case 'fieldAccess': return 'FieldAccess';
    case 'listAccess': return 'ListAccess';
    case 'recordConstructor': return 'RecordConstructor';
    case 'bracedIfExpression': return 'BracedIfExpression';
    case 'forExpression': return 'ForExpression';
    case 'matchExpression': return 'MatchExpression';
    default: return undefined;
  }
}

export type CheckedType =
  | { kind: 'named'; name: string }
  | { kind: 'measurement'; vector: ReadonlyMap<string, number> }
  | { kind: 'list' | 'nullable'; element: CheckedType }
  | { kind: 'null' };

/** Symbols made visible to a module because they were explicitly imported (immutable). */
export interface ModuleCheckContext {
  types?: Map<string, TypeDeclarationNode>;
  enums?: Map<string, EnumDeclarationNode>;
  functions?: Map<string, FunctionDeclarationNode>;
  bindings?: Map<string, CheckedType>;
  dimensions?: Map<string, DimensionMetadata>;
  units?: Map<string, UnitMetadata>;
  baseUnits?: Map<string, UnitMetadata>;
  moduleIdentity?: string;
  isEntryModule?: boolean;
}

/** Symbols this module makes available to importers because they were declared with `export`. */
export interface ModuleCheckResult {
  exportedTypes: Map<string, TypeDeclarationNode>;
  exportedEnums: Map<string, EnumDeclarationNode>;
  exportedFunctions: Map<string, FunctionDeclarationNode>;
  exportedBindings: Map<string, CheckedType>;
  bindingTypes: Map<string, CheckedType>;
  exportedDimensions: Map<string, DimensionMetadata>;
  exportedUnits: Map<string, UnitMetadata>;
  dimensions: Map<string, DimensionMetadata>;
  units: Map<string, UnitMetadata>;
  baseUnits: Map<string, UnitMetadata>;
}

export interface TypeScriptRuntimeBindingPlan {
  name: string;
  type: CheckedType;
  mutable: boolean;
  origin: 'amx' | 'input' | 'import' | 'typescript-const' | 'typescript-let';
  source?: SourceLocation;
}

export interface TypeScriptBlockRuntimePlan {
  nodeIndex: number;
  node: TypeScriptCodeBlockNode;
  visibleBindings: TypeScriptRuntimeBindingPlan[];
  visibleTypes: ReadonlyMap<string, TypeDeclarationNode>;
  visibleEnums: ReadonlyMap<string, EnumDeclarationNode>;
  outputs: TypeScriptOutputBinding[];
}

export interface CheckedDocumentWithRuntimePlan {
  result: ModuleCheckResult;
  typescriptBlocks: ReadonlyMap<number, TypeScriptBlockRuntimePlan>;
}

const named = (name: string): CheckedType => ({ kind: 'named', name });
const list = (element: CheckedType): CheckedType => ({ kind: 'list', element });
const nullable = (element: CheckedType): CheckedType => ({ kind: 'nullable', element });
const primitives = new Set(['Number', 'String', 'Boolean', 'DateTime']);
const builtInTypes = new Set([...primitives, 'Complex']);
const mathematicalFunctions = new Set([
  'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh',
  'asinh', 'acosh', 'atanh', 'ln', 'log', 'exp'
]);
const complexMathematicalFunctions = new Set(['sin', 'cos', 'exp', 'log']);
const signatures: Record<string, { args: string[]; min: number }> = {
  now: { args: [], min: 0 },
  createDateTime: { args: ['Number', 'Number', 'Number', 'Number', 'Number', 'Number'], min: 3 },
  dateDiff: { args: ['DateTime', 'DateTime', 'DateTimeUnit'], min: 3 },
  addToDateTime: { args: ['DateTime', 'Number', 'DateTimeUnit'], min: 3 },
  subtractFromDateTime: { args: ['DateTime', 'Number', 'DateTimeUnit'], min: 3 },
  sum: { args: ['list'], min: 1 }, min: { args: ['list'], min: 1 },
  max: { args: ['list'], min: 1 }, mean: { args: ['list'], min: 1 },
  round: { args: ['numeric', 'Number'], min: 1 }, abs: { args: ['numeric'], min: 1 },
  conjugate: { args: ['Complex'], min: 1 }, arg: { args: ['Complex'], min: 1 },
  sqrt: { args: ['numeric'], min: 1 }, pow: { args: ['numeric', 'Number'], min: 2 },
  len: { args: ['value'], min: 1 }, trim: { args: ['String'], min: 1 },
  left: { args: ['String', 'count'], min: 1 }, right: { args: ['String', 'count'], min: 1 },
  format: { args: ['value', 'pattern', 'locale'], min: 2 },
  ...Object.fromEntries([...mathematicalFunctions].map(name => [name, { args: ['math'], min: 1 }]))
};
const dateTimeUnitValues = ['years', 'months', 'days', 'hours', 'minutes', 'seconds'] as const;
const dateTimeUnitDeclaration: EnumDeclarationNode = {
  type: 'enumDeclaration',
  name: 'DateTimeUnit',
  members: dateTimeUnitValues.map(name => ({ name })),
  resolvedValues: [...dateTimeUnitValues]
};

function equal(left: CheckedType, right: CheckedType): boolean {
  if (left.kind !== right.kind) return false;
  if (left.kind === 'named') return right.kind === 'named' && left.name === right.name;
  if (left.kind === 'measurement') return right.kind === 'measurement' && sameVector(left.vector, right.vector);
  if (left.kind === 'null') return true;
  return (left.kind === 'list' || left.kind === 'nullable')
    && (right.kind === 'list' || right.kind === 'nullable')
    && equal(left.element, right.element);
}

function assignable(actual: CheckedType, expected: CheckedType): boolean {
  return amxTypir.isAssignable(actual, expected);
}

function common(left: CheckedType, right: CheckedType): CheckedType | undefined {
  if (assignable(left, right)) return right;
  if (assignable(right, left)) return left;
  return undefined;
}

function format(type: CheckedType): string {
  if (type.kind === 'named') return type.name;
  if (type.kind === 'measurement') return `Measurement<${[...type.vector].map(([key, value]) => `${key}^${value}`).join(',') || '1'}>`;
  if (type.kind === 'null') return 'null';
  return type.kind === 'list' ? `${format(type.element)}[]` : `${format(type.element)}?`;
}

function sameVector(left: ReadonlyMap<string, number>, right: ReadonlyMap<string, number>): boolean {
  return left.size === right.size && [...left].every(([identity, exponent]) => right.get(identity) === exponent);
}

function containsMeasurement(type: CheckedType): boolean {
  return type.kind === 'measurement'
    || (type.kind === 'list' || type.kind === 'nullable') && containsMeasurement(type.element);
}

function isRealOrComplex(type: CheckedType): boolean {
  return type.kind === 'named' && (type.name === 'Number' || type.name === 'Complex');
}

function containsInternalNativeValue(type: CheckedType): boolean {
  return type.kind === 'named' && (
    type.name === 'NativeGenerator' || type.name.startsWith('NativeResult<')
      || type.name === 'NativeUnknown' || type.name === 'NativeObject'
  )
    || (type.kind === 'list' || type.kind === 'nullable') && containsInternalNativeValue(type.element);
}

function containsUnstorableNativeValue(type: CheckedType): boolean {
  return type.kind === 'named' && ['NativeGenerator', 'NativeUnknown', 'NativeObject'].includes(type.name)
    || (type.kind === 'list' || type.kind === 'nullable') && containsUnstorableNativeValue(type.element);
}

function measurementRuleAcceptsValues(rule: NativeMeasurementRuleId): boolean {
  return rule !== 'reject' && rule !== 'seeded-random' && rule !== 'fft-reject';
}

function nativeArgumentMatches(
  actual: CheckedType,
  accepted: readonly NativeApiValueCategory[],
  measurementRule: NativeMeasurementRuleId
): boolean {
  if (actual.kind === 'nullable') return accepted.includes('null') && nativeArgumentMatches(actual.element, accepted, measurementRule);
  if (actual.kind === 'null') return accepted.includes('null');
  if (actual.kind === 'measurement') {
    return measurementRuleAcceptsValues(measurementRule)
      && (accepted.includes('number') || accepted.includes('array') || accepted.includes('unknown'));
  }
  if (actual.kind === 'list') return accepted.includes('array') || accepted.includes('unknown');
  if (actual.kind !== 'named') return false;
  if (actual.name === 'NativeGenerator') return accepted.includes('generator');
  const resultCategories = actual.name.match(/^NativeResult<(.+)>$/)?.[1]?.split('|') as NativeApiValueCategory[] | undefined;
  if (resultCategories) return resultCategories.every(category => nativeCategoryMatches(category, accepted));
  if (['NativeResult', 'NativeUnknown', 'NativeObject'].includes(actual.name)) return false;
  if (actual.name === 'Number') return accepted.includes('number') || accepted.includes('array') || accepted.includes('unknown');
  if (actual.name === 'Boolean') return accepted.includes('boolean') || accepted.includes('array') || accepted.includes('unknown');
  if (actual.name === 'String') return accepted.includes('string') || accepted.includes('dtype') || accepted.includes('unknown');
  if (actual.name === 'Complex') return accepted.includes('complex') || accepted.includes('array') || accepted.includes('unknown');
  if (['DateTime', 'DateTimeUnit', 'NativeUnknown', 'NativeObject'].includes(actual.name)) return accepted.includes('unknown');
  return accepted.includes('object') || accepted.includes('unknown');
}

function nativeCategoryMatches(category: NativeApiValueCategory, accepted: readonly NativeApiValueCategory[]): boolean {
  if (category === 'number' || category === 'boolean' || category === 'complex') {
    return accepted.includes(category) || accepted.includes('array') || accepted.includes('unknown');
  }
  if (category === 'string') return accepted.includes('string') || accepted.includes('dtype') || accepted.includes('unknown');
  if (category === 'dtype') return accepted.includes('dtype') || accepted.includes('string') || accepted.includes('unknown');
  if (category === 'array') return accepted.includes('array') || accepted.includes('unknown');
  if (category === 'generator') return accepted.includes('generator');
  if (category === 'object') return accepted.includes('object') || accepted.includes('unknown');
  if (category === 'null') return accepted.includes('null');
  return accepted.includes('unknown');
}

function nativeTypeForCategory(category: NativeApiValueCategory, arrayElement: CheckedType): CheckedType {
  switch (category) {
    case 'number': return named('Number');
    case 'boolean': return named('Boolean');
    case 'string':
    case 'dtype': return named('String');
    case 'complex': return named('Complex');
    case 'array': return { kind: 'list', element: arrayElement };
    case 'generator': return named('NativeGenerator');
    case 'object': return named('NativeObject');
    case 'null': return { kind: 'null' };
    case 'unknown': return named('NativeUnknown');
  }
}

function nativeResultUnion(categories: readonly NativeApiValueCategory[]): CheckedType {
  const unique = [...new Set(categories)].sort();
  return unique.length === 1
    ? nativeTypeForCategory(unique[0]!, named('Number'))
    : named(`NativeResult<${unique.join('|')}>`);
}

function nativeResultType(signature: NativeApiSignature, arguments_: readonly CheckedType[]): CheckedType {
  if (signature.resultCategories.length !== 1) return nativeResultUnion(signature.resultCategories);
  const input = arguments_[0];
  const inferredArrayElement = input?.kind === 'list'
    ? input.element
    : input ?? named('Number');
  const arrayElement = signature.resultElementCategories.length === 1
    ? nativeTypeForCategory(signature.resultElementCategories[0]!, named('Number'))
    : signature.resultElementCategories.length > 1 ? nativeResultUnion(signature.resultElementCategories) : inferredArrayElement;
  return nativeTypeForCategory(signature.resultCategories[0]!, arrayElement);
}

function nativeResultsType(signatures: readonly NativeApiSignature[], arguments_: readonly CheckedType[]): CheckedType {
  const results = signatures.map(signature => nativeResultType(signature, arguments_));
  if (results.every(result => equal(result, results[0]!))) return results[0]!;
  const categories: NativeApiValueCategory[] = [];
  const allowedCategories: readonly NativeApiValueCategory[] = [
    'number', 'boolean', 'string', 'complex', 'array', 'generator', 'object', 'null', 'dtype', 'unknown'
  ];
  const addCategory = (category: NativeApiValueCategory): void => { categories.push(category); };
  for (const result of results) {
    if (result.kind === 'list') { addCategory('array'); continue; }
    if (result.kind === 'measurement') { addCategory('number'); continue; }
    if (result.kind === 'null') { addCategory('null'); continue; }
    if (result.kind !== 'named') { addCategory('unknown'); continue; }
    if (result.name === 'NativeGenerator') { addCategory('generator'); continue; }
    if (result.name.startsWith('NativeResult<')) {
      const encoded = result.name.slice('NativeResult<'.length, -1).split('|');
      for (const value of encoded) {
        const category = allowedCategories.find(candidate => candidate === value);
        if (category) addCategory(category);
      }
      continue;
    }
    if (result.name === 'NativeObject') { addCategory('object'); continue; }
    if (result.name === 'NativeUnknown') { addCategory('unknown'); continue; }
    if (result.name === 'Number') { addCategory('number'); continue; }
    if (result.name === 'Boolean') { addCategory('boolean'); continue; }
    if (result.name === 'String') { addCategory('string'); continue; }
    if (result.name === 'Complex') { addCategory('complex'); continue; }
    addCategory('unknown');
  }
  const uniqueCategories = [...new Set(categories)];
  if (uniqueCategories.length === 1 && uniqueCategories[0] === 'array') {
    return named('NativeResult<array>');
  }
  return nativeResultUnion(categories);
}

function nativeDtypeResultType(
  expression: Extract<V02ExpressionNode, { type: 'qualifiedNativeCall' }>,
  signatures: readonly NativeApiSignature[]
): CheckedType | undefined {
  const resultCategories = new Set(signatures.flatMap(signature => signature.resultCategories));
  if (resultCategories.size !== 1 || !resultCategories.has('array')) return undefined;
  const dtypeIndices = signatures.map(signature => signature.parameters.findIndex(parameter => parameter.name === 'dtype'))
    .filter(index => index >= 0);
  const dtypeIndex = dtypeIndices[0];
  const dtypeArgument = dtypeIndex === undefined ? undefined : expression.arguments[dtypeIndex];
  if (!dtypeArgument || dtypeArgument.type !== 'stringLiteral') return undefined;
  const dtype = dtypeArgument.value;
  const resultCategory = dtype === 'bool' ? 'boolean'
    : dtype.startsWith('complex') ? 'complex'
      : /^(?:float|u?int)\d+$/.test(dtype) ? 'number' : undefined;
  if (!resultCategory) return undefined;
  return named(`NativeResult<${['array', resultCategory].sort().join('|')}>`);
}

function listDepth(type: CheckedType): number {
  if (type.kind === 'list') return 1 + listDepth(type.element);
  if (type.kind === 'nullable') return listDepth(type.element);
  return 0;
}

function replaceListShape(type: CheckedType, element: CheckedType): CheckedType {
  if (type.kind === 'list') return { kind: 'list', element: replaceListShape(type.element, element) };
  if (type.kind === 'nullable') return { kind: 'nullable', element: replaceListShape(type.element, element) };
  return element;
}

function isNumberShape(type: CheckedType): boolean {
  if (type.kind === 'named') return type.name === 'Number';
  return type.kind === 'list' && isNumberShape(type.element);
}

function nativeResultShapeType(
  rule: NativeApiResultShapeRule | undefined,
  expression: Extract<V02ExpressionNode, { type: 'qualifiedNativeCall' }>,
  signatures: readonly NativeApiSignature[],
  arguments_: readonly CheckedType[]
): CheckedType | undefined {
  if (!rule) return undefined;

  if (rule === 'scalar-preserving') {
    const inferred = nativeResultsType(signatures, arguments_);
    const listInput = arguments_.filter(type => listDepth(type) > 0)
      .sort((left, right) => listDepth(right) - listDepth(left))[0];
    const elementCategories = [...new Set(signatures.flatMap(signature => signature.resultElementCategories))];
    const scalarCategories = [...new Set(signatures.flatMap(signature =>
      signature.resultCategories.filter(category => category !== 'array')
    ))];
    if (listInput) {
      if (inferred.kind === 'list') return inferred;
      const supportedElementCategories = elementCategories.length > 0
        && elementCategories.every(category => category === 'number' || category === 'boolean' || category === 'complex');
      if (arguments_.length && arguments_.every(isNumberShape) && supportedElementCategories) {
        return replaceListShape(listInput, nativeResultUnion(elementCategories));
      }
      return inferred;
    }
    if (inferred.kind === 'list') return inferred.element;
    if (scalarCategories.length && scalarCategories.every(category =>
      category !== 'unknown' && category !== 'object' && category !== 'generator' && category !== 'null'
    )) return nativeResultUnion(scalarCategories);
    const supportedElementCategories = elementCategories.length > 0
      && elementCategories.every(category => category === 'number' || category === 'boolean' || category === 'complex');
    if (arguments_.length && arguments_.every(isNumberShape) && supportedElementCategories) {
      return nativeResultUnion(elementCategories);
    }
    return inferred;
  }

  const sizeIndices = [...new Set(signatures.flatMap(signature => {
    const index = signature.parameters.findIndex(parameter => parameter.name === 'size');
    return index < 0 ? [] : [index];
  }))];
  if (sizeIndices.length !== 1) return undefined;
  const sizeIndex = sizeIndices[0]!;
  const sizeArgument = expression.arguments[sizeIndex];

  if (!sizeArgument) {
    const scalarCategories = [...new Set(signatures.flatMap(signature =>
      signature.resultCategories.filter(category => category !== 'array')
    ))];
    if (!scalarCategories.length || scalarCategories.some(category =>
      category === 'unknown' || category === 'object' || category === 'generator' || category === 'null'
    )) return undefined;
    return nativeResultUnion(scalarCategories);
  }

  if (arguments_[sizeIndex]?.kind !== 'named' || arguments_[sizeIndex]?.name !== 'Number') return undefined;
  const elementCategories = [...new Set(signatures.flatMap(signature => signature.resultElementCategories))];
  if (!elementCategories.length || elementCategories.some(category =>
    category === 'unknown' || category === 'object' || category === 'generator' || category === 'null'
  )) return undefined;
  return { kind: 'list', element: nativeResultUnion(elementCategories) };
}

export function checkingActivated(_doc: OpenAmxDocument): boolean {
  return true;
}

const stdlibNames = new Set([
  'sum', 'min', 'max', 'mean', 'round', 'abs', 'sqrt', 'pow', 'conjugate', 'arg',
  ...mathematicalFunctions, 'PI', 'E', 'len', 'trim', 'left', 'right', 'format'
]);

function bodyContainsForExpression(expression: V02ExpressionNode): boolean {
  switch (expression.type) {
    case 'forExpression': return true;
    case 'binaryExpression': return bodyContainsForExpression(expression.left) || bodyContainsForExpression(expression.right);
    case 'typeTestExpression': return bodyContainsForExpression(expression.value);
    case 'stringInterpolation': return expression.parts.some(part => typeof part !== 'string' && bodyContainsForExpression(part));
    case 'unaryExpression': return bodyContainsForExpression(expression.argument);
    case 'conditionalExpression': return [expression.test, expression.consequent, expression.alternate].some(bodyContainsForExpression);
    case 'bracedIfExpression': return bodyContainsForExpression(expression.test)
      || bodyContainsForStatements(expression.consequent) || bodyContainsForStatements(expression.alternate);
    case 'listLiteral': return expression.elements.some(bodyContainsForExpression);
    case 'functionCall': return expression.arguments.some(bodyContainsForExpression);
    case 'qualifiedNativeCall': return expression.arguments.some(bodyContainsForExpression);
    case 'rangeExpression': return bodyContainsForExpression(expression.start) || bodyContainsForExpression(expression.end);
    case 'matchExpression': return bodyContainsForExpression(expression.expression) || expression.cases.some(arm => bodyContainsForExpression(arm.expression)) || bodyContainsForExpression(expression.defaultExpression);
    case 'recordConstructor': return expression.fields.some(field => bodyContainsForExpression(field.expression));
    case 'fieldAccess': return bodyContainsForExpression(expression.receiver);
    case 'listAccess': return bodyContainsForExpression(expression.receiver) || bodyContainsForExpression(expression.index);
    default: return false;
  }
}

function bodyContainsForStatements(statements: StatementNode[]): boolean {
  return statements.some(statement => {
    switch (statement.type) {
      case 'variableDeclaration': return bodyContainsForExpression(statement.expression);
      case 'assignmentStatement': case 'compoundAssignmentStatement': return bodyContainsForExpression(statement.expression);
      case 'returnStatement': return bodyContainsForExpression(statement.expression);
      case 'bracedIfStatement': return bodyContainsForExpression(statement.test)
        || bodyContainsForStatements(statement.consequent)
        || !!statement.alternate && bodyContainsForStatements(statement.alternate);
      case 'forStatement': return bodyContainsForExpression(statement.iterable) || bodyContainsForStatements(statement.body);
      case 'addStatement': return bodyContainsForExpression(statement.value)
        || !!statement.index && bodyContainsForExpression(statement.index);
      case 'removeStatement': return bodyContainsForExpression(statement.count)
        || !!statement.index && bodyContainsForExpression(statement.index);
      default: return false;
    }
  });
}

function expressionReferencesIdentifier(expression: V02ExpressionNode, name: string): boolean {
  switch (expression.type) {
    case 'identifier': return expression.name === name;
    case 'binaryExpression': return expressionReferencesIdentifier(expression.left, name) || expressionReferencesIdentifier(expression.right, name);
    case 'typeTestExpression': return expressionReferencesIdentifier(expression.value, name);
    case 'measurementAttachment': case 'measurementConversion': return expressionReferencesIdentifier(expression.value, name);
    case 'unaryExpression': return expressionReferencesIdentifier(expression.argument, name);
    case 'conditionalExpression': return expressionReferencesIdentifier(expression.test, name)
      || expressionReferencesIdentifier(expression.consequent, name)
      || expressionReferencesIdentifier(expression.alternate, name);
    case 'bracedIfExpression': return expressionReferencesIdentifier(expression.test, name)
      || bodyReferencesIdentifier(expression.consequent, name)
      || bodyReferencesIdentifier(expression.alternate, name);
    case 'stringInterpolation': return expression.parts.some(part => typeof part !== 'string' && expressionReferencesIdentifier(part, name));
    case 'matchExpression': return expressionReferencesIdentifier(expression.expression, name)
      || expression.cases.some(item => expressionReferencesIdentifier(item.expression, name))
      || expressionReferencesIdentifier(expression.defaultExpression, name);
    case 'rangeExpression': return expressionReferencesIdentifier(expression.start, name) || expressionReferencesIdentifier(expression.end, name);
    case 'functionCall': return expression.arguments.some(argument => expressionReferencesIdentifier(argument, name));
    case 'qualifiedNativeCall': return expression.arguments.some(argument => expressionReferencesIdentifier(argument, name));
    case 'listLiteral': return expression.elements.some(element => expressionReferencesIdentifier(element, name));
    case 'forExpression': return expressionReferencesIdentifier(expression.iterable, name)
      || bodyReferencesIdentifier(expression.body, name);
    case 'recordConstructor': return expression.fields.some(field => expressionReferencesIdentifier(field.expression, name));
    case 'fieldAccess': return expressionReferencesIdentifier(expression.receiver, name);
    case 'listAccess': return expressionReferencesIdentifier(expression.receiver, name)
      || expressionReferencesIdentifier(expression.index, name);
    default: return false;
  }
}

function identifierSource(expression: V02ExpressionNode, name: string): SourceLocation | undefined {
  if (expression.type === 'identifier') return expression.name === name ? expression.source : undefined;
  switch (expression.type) {
    case 'binaryExpression': return identifierSource(expression.left, name) ?? identifierSource(expression.right, name);
    case 'typeTestExpression': case 'measurementAttachment': case 'measurementConversion':
      return identifierSource(expression.value, name);
    case 'unaryExpression': return identifierSource(expression.argument, name);
    case 'conditionalExpression': return identifierSource(expression.test, name)
      ?? identifierSource(expression.consequent, name) ?? identifierSource(expression.alternate, name);
    case 'bracedIfExpression': return identifierSource(expression.test, name)
      ?? bodyIdentifierSource(expression.consequent, name) ?? bodyIdentifierSource(expression.alternate, name);
    case 'stringInterpolation':
      return expression.parts.find((part): part is V02ExpressionNode => typeof part !== 'string')
        ? expression.parts.reduce<SourceLocation | undefined>((source, part) => source ?? (typeof part === 'string' ? undefined : identifierSource(part, name)), undefined)
        : undefined;
    case 'matchExpression': return identifierSource(expression.expression, name)
      ?? expression.cases.reduce<SourceLocation | undefined>((source, item) => source ?? identifierSource(item.expression, name), undefined)
      ?? identifierSource(expression.defaultExpression, name);
    case 'rangeExpression': return identifierSource(expression.start, name) ?? identifierSource(expression.end, name);
    case 'functionCall': return expression.arguments.reduce<SourceLocation | undefined>((source, argument) => source ?? identifierSource(argument, name), undefined);
    case 'qualifiedNativeCall': return expression.arguments.reduce<SourceLocation | undefined>((source, argument) => source ?? identifierSource(argument, name), undefined);
    case 'listLiteral': return expression.elements.reduce<SourceLocation | undefined>((source, item) => source ?? identifierSource(item, name), undefined);
    case 'forExpression': return identifierSource(expression.iterable, name) ?? bodyIdentifierSource(expression.body, name);
    case 'recordConstructor': return expression.fields.reduce<SourceLocation | undefined>((source, field) => source ?? identifierSource(field.expression, name), undefined);
    case 'fieldAccess': return identifierSource(expression.receiver, name);
    case 'listAccess': return identifierSource(expression.receiver, name) ?? identifierSource(expression.index, name);
    default: return undefined;
  }
}

function bodyIdentifierSource(statements: StatementNode[], name: string): SourceLocation | undefined {
  for (const statement of statements) {
    let source: SourceLocation | undefined;
    switch (statement.type) {
      case 'variableDeclaration': source = identifierSource(statement.expression, name); break;
      case 'assignmentStatement': case 'compoundAssignmentStatement': source = identifierSource(statement.expression, name); break;
      case 'returnStatement': source = identifierSource(statement.expression, name); break;
      case 'forStatement': source = identifierSource(statement.iterable, name) ?? bodyIdentifierSource(statement.body, name); break;
      case 'bracedIfStatement': source = identifierSource(statement.test, name)
        ?? bodyIdentifierSource(statement.consequent, name)
        ?? (statement.alternate ? bodyIdentifierSource(statement.alternate, name) : undefined); break;
      case 'addStatement': source = identifierSource(statement.value, name)
        ?? (statement.index ? identifierSource(statement.index, name) : undefined); break;
      case 'removeStatement': source = identifierSource(statement.count, name)
        ?? (statement.index ? identifierSource(statement.index, name) : undefined); break;
      default: source = undefined;
    }
    if (source) return source;
  }
  return undefined;
}

function bodyReferencesIdentifier(statements: StatementNode[], name: string): boolean {
  return statements.some(statement => {
    switch (statement.type) {
      case 'variableDeclaration': return expressionReferencesIdentifier(statement.expression, name);
      case 'assignmentStatement': case 'compoundAssignmentStatement': return expressionReferencesIdentifier(statement.expression, name);
      case 'returnStatement': return expressionReferencesIdentifier(statement.expression, name);
      case 'addStatement': return expressionReferencesIdentifier(statement.value, name)
        || !!statement.index && expressionReferencesIdentifier(statement.index, name);
      case 'removeStatement': return expressionReferencesIdentifier(statement.count, name)
        || !!statement.index && expressionReferencesIdentifier(statement.index, name);
      case 'forStatement': return expressionReferencesIdentifier(statement.iterable, name)
        || bodyReferencesIdentifier(statement.body, name);
      case 'bracedIfStatement': return expressionReferencesIdentifier(statement.test, name)
        || bodyReferencesIdentifier(statement.consequent, name)
        || !!statement.alternate && bodyReferencesIdentifier(statement.alternate, name);
      default: return false;
    }
  });
}

function constantValue(expression: V02ExpressionNode): unknown | undefined {
  switch (expression.type) {
    case 'numberLiteral': return Number.isFinite(expression.value) ? expression.value : undefined;
    case 'stringLiteral': case 'booleanLiteral': return expression.value;
    case 'nullLiteral': return null;
    case 'unaryExpression': {
      const value = constantValue(expression.argument);
      if (expression.operator === '-' && typeof value === 'number' && Number.isFinite(-value)) return -value;
      if (expression.operator === 'not' && typeof value === 'boolean') return !value;
      return undefined;
    }
    case 'binaryExpression': {
      const left = constantValue(expression.left);
      const right = constantValue(expression.right);
      if (left === undefined || right === undefined) return undefined;
      let result: unknown;
      switch (expression.operator) {
        case '+': case '-': case '*': case '/': case '%': case '^':
          if (typeof left !== 'number' || typeof right !== 'number' || ((expression.operator === '/' || expression.operator === '%') && right === 0)) return undefined;
          if (expression.operator === '+') result = left + right;
          else if (expression.operator === '-') result = left - right;
          else if (expression.operator === '*') result = left * right;
          else if (expression.operator === '/') result = left / right;
          else if (expression.operator === '%') result = left % right;
          else result = Math.pow(left, right);
          return typeof result === 'number' && Number.isFinite(result) ? result : undefined;
        case '==': return left === right;
        case '!=': return left !== right;
        case '>': case '>=': case '<': case '<=':
          if (typeof left !== 'number' || typeof right !== 'number') return undefined;
          if (expression.operator === '>') return left > right;
          if (expression.operator === '>=') return left >= right;
          if (expression.operator === '<') return left < right;
          return left <= right;
        case 'and': case 'or':
          if (typeof left !== 'boolean' || typeof right !== 'boolean') return undefined;
          return expression.operator === 'and' ? left && right : left || right;
      }
    }
    default: return undefined;
  }
}

function literalListLength(expression: V02ExpressionNode): number | undefined {
  if (expression.type === 'listLiteral') return expression.elements.length;
  if (expression.type !== 'rangeExpression') return undefined;
  const start = constantValue(expression.start);
  const end = constantValue(expression.end);
  if (typeof start !== 'number' || typeof end !== 'number'
    || !Number.isSafeInteger(start) || !Number.isSafeInteger(end)) return undefined;
  const length = Math.abs(end - start) + 1;
  return Number.isSafeInteger(length) ? length : undefined;
}

export function checkDocument(doc: OpenAmxDocument, file?: string, context?: ModuleCheckContext): ModuleCheckResult {
  return checkDocumentInternal(doc, file, context).result;
}

export function checkDocumentWithRuntimePlan(
  doc: OpenAmxDocument,
  file?: string,
  context?: ModuleCheckContext
): CheckedDocumentWithRuntimePlan {
  return checkDocumentInternal(doc, file, context);
}

function checkDocumentInternal(
  doc: OpenAmxDocument,
  file?: string,
  context?: ModuleCheckContext
): CheckedDocumentWithRuntimePlan {
  const types = new Map<string, TypeDeclarationNode>(context?.types ?? []);
  const enums = new Map<string, EnumDeclarationNode>(context?.enums ?? []);
  enums.set('DateTimeUnit', dateTimeUnitDeclaration);
  let bindings = new Map<string, CheckedType>(context?.bindings ?? []);
  const bindingSources = new Map<string, SourceLocation>();
  const functions = new Map<string, FunctionDeclarationNode>(context?.functions ?? []);
  const dimensions = new Map<string, DimensionMetadata>(context?.dimensions ?? []);
  const units = new Map<string, UnitMetadata>(context?.units ?? []);
  const baseUnits = context?.baseUnits ?? new Map<string, UnitMetadata>();
  const moduleRegistry: DimensionUnitRegistry = { dimensions, units, baseUnits };
  const moduleIdentity = context?.moduleIdentity ?? file ?? '<memory>';
  const langiumExpressions = new Map<string, LangiumExpression>();
  const langiumDeclarations = new Map<string, AstNode>();
  const langiumDocuments: ReturnType<typeof createAmxLangiumDocument>[] = [];
  const expressionTypes = new Set([
    'NumberLiteral', 'ImaginaryLiteral', 'BooleanLiteral', 'StringLiteral', 'NullLiteral',
    'Identifier', 'UnaryExpression', 'BinaryExpression', 'ConditionalExpression',
    'TypeTestExpression', 'RangeExpression', 'MeasurementConversion', 'MeasurementAttachment',
    'FunctionCall', 'QualifiedNativeCall', 'ListLiteral', 'FieldAccess', 'ListAccess', 'RecordConstructor',
    'BracedIfExpression', 'ForExpression', 'MatchExpression'
  ]);
  for (const node of doc.nodes) {
    if (node.type !== 'executableCodeBlock') continue;
    const blockStartLine = node.source?.line ?? 1;
    const langiumDocument = createAmxLangiumDocument(node.content, {
      moduleIdentity,
      blockIndex: langiumDocuments.length,
      sourceStart: { line: blockStartLine + 1, column: 1 }
    });
    langiumDocuments.push(langiumDocument);
    const parseResult = langiumDocument.parseResult;
    if (parseResult.lexerErrors.length || parseResult.parserErrors.length) continue;
    const documentMetadata = getAmxLangiumDocumentMetadata(langiumDocument)!;
    visitLangiumNodes(parseResult.value, astNode => {
      const cst = astNode.$cstNode;
      if (!expressionTypes.has(astNode.$type) || !cst) return;
      const astType = astNode.$type === 'BinaryExpression' && 'operator' in astNode
        ? `${astNode.$type}:${String(astNode.operator)}`
        : astNode.$type;
      const sourceLine = documentMetadata.sourceStart.line + cst.range.start.line;
      const sourceColumn = documentMetadata.sourceStart.column + cst.range.start.character;
      const key = `${sourceLine}:${sourceColumn}:${astType}`;
      if (!langiumExpressions.has(key)) langiumExpressions.set(key, astNode as LangiumExpression);
      if (astNode.$type === 'VariableDeclaration' && 'name' in astNode && typeof astNode.name === 'string') {
        langiumDeclarations.set(`${sourceLine}:${astNode.name}`, astNode);
      }
    });
  }
  const importedSymbols: AmxVisibleSymbol[] = [
    ...[...(context?.types?.keys() ?? [])].map(name => ({ name, type: 'TypeDeclaration' })),
    ...[...(context?.enums?.keys() ?? [])].map(name => ({ name, type: 'EnumDeclaration' })),
    ...[...(context?.functions?.keys() ?? [])].map(name => ({ name, type: 'FunctionDeclaration' })),
    ...[...(context?.bindings?.keys() ?? [])].map(name => ({ name, type: 'VariableDeclaration' })),
    ...[...(context?.dimensions?.keys() ?? [])].map(name => ({ name, type: 'DimensionDeclaration' })),
    ...[...(context?.units?.keys() ?? [])].map(name => ({ name, type: 'UnitDeclaration' }))
  ];
  const builtinSymbols: AmxVisibleSymbol[] = [
    { name: 'PI', type: 'VariableDeclaration' },
    { name: 'E', type: 'VariableDeclaration' },
    ...[...builtInTypes].map(name => ({ name, type: 'TypeDeclaration' })),
    { name: 'DateTimeUnit', type: 'EnumDeclaration' },
    ...[...new Set([...stdlibNames, ...Object.keys(signatures)])]
      .filter(name => name !== 'PI' && name !== 'E')
      .map(name => ({ name, type: 'FunctionDeclaration' }))
  ];
  linkAmxDocuments(langiumDocuments, importedSymbols, builtinSymbols);
  const immutableNames = new Set<string>([...(context?.bindings?.keys() ?? []), ...(context?.functions?.keys() ?? []), ...(context?.types?.keys() ?? []), ...(context?.enums?.keys() ?? []), ...(context?.dimensions?.keys() ?? []), ...(context?.units?.keys() ?? [])]);
  const inputNames = new Set<string>();
  const typescriptOutputNames = new Set<string>();
  const typescriptConstNames = new Set<string>();
  const typescriptRuntimePlans = new Map<number, TypeScriptBlockRuntimePlan>();
  const exportedTypes = new Map<string, TypeDeclarationNode>();
  const exportedEnums = new Map<string, EnumDeclarationNode>();
  const exportedFunctions = new Map<string, FunctionDeclarationNode>();
  const exportedBindings = new Map<string, CheckedType>();
  const exportedDimensions = new Map<string, DimensionMetadata>();
  const exportedUnits = new Map<string, UnitMetadata>();
  const exportedNames = new Set<string>();
  const views = new Map<string, TableDeclarationNode | ChartDeclarationNode>();
  const diagramNames = new Set<string>();
  const diagramElementNames = new Set<string>();
  let diagramCount = 0;
  let diagramElementCount = 0;
  let loopDepth = 0;
  let allowListMutation = true;
  const fail = (code: 'AMX3001' | 'AMX3002' | 'AMX3003' | 'AMX3004' | 'AMX3005' | 'AMX3007' | 'AMX3008' | 'AMX3009' | 'AMX3010' | 'AMX3011' | 'AMX3012' | 'AMX3013' | 'AMX3014' | 'AMX3015' | 'AMX3016' | 'AMX3017' | 'AMX3018' | 'AMX3019' | 'AMX3020' | 'AMX3021' | 'AMXF4001' | 'AMXD001' | 'AMXD002' | 'AMXD003' | 'AMXD004' | 'AMXD005' | 'AMXD006' | 'AMXD007' | 'AMXD008' | 'AMXD009' | 'AMXD010' | 'AMXD011' | 'AMXD012' | 'AMXD013' | 'AMXD014' | 'AMXD015' | 'AMXD6001', message: string, source?: SourceLocation, declarationSource?: SourceLocation): never => staticError(code, message, source, file, declarationSource);
  const failDeclaration = (message: string, source?: SourceLocation, declarationSource?: SourceLocation): never =>
    staticError('AMX3008', message, source, file, declarationSource);

  function hasName(name: string): boolean {
    return builtInTypes.has(name) || stdlibNames.has(name) || types.has(name) || enums.has(name) || functions.has(name)
      || bindings.has(name) || views.has(name) || diagramNames.has(name) || diagramElementNames.has(name)
      || dimensions.has(name) || units.has(name);
  }

  function normalizedVector(vector: Map<string, number>): ReadonlyMap<string, number> {
    return new Map([...vector.entries()].filter(([, exponent]) => exponent !== 0).sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0));
  }

  function combineVectors(left: ReadonlyMap<string, number>, right: ReadonlyMap<string, number>, multiplier: number, source?: SourceLocation): ReadonlyMap<string, number> {
    const result = new Map(left);
    for (const [identity, exponent] of right) {
      const combined = (result.get(identity) ?? 0) + exponent * multiplier;
      if (!Number.isSafeInteger(combined)) failDeclaration('Dimension exponent is outside the supported integer range', source);
      if (combined === 0) result.delete(identity);
      else result.set(identity, combined);
    }
    return normalizedVector(result);
  }

  function combineMeasurementVectors(left: ReadonlyMap<string, number>, right: ReadonlyMap<string, number>, multiplier: number, source?: SourceLocation): ReadonlyMap<string, number> {
    const result = new Map(left);
    for (const [identity, exponent] of right) {
      const combined = (result.get(identity) ?? 0) + exponent * multiplier;
      if (!Number.isSafeInteger(combined)) fail('AMX3007', 'Measurement dimension exponent is outside the supported integer range', source);
      if (combined === 0) result.delete(identity);
      else result.set(identity, combined);
    }
    return normalizedVector(result);
  }

  function integerExponent(expression: V02ExpressionNode): number | undefined {
    if (expression.type === 'numberLiteral' && Number.isSafeInteger(expression.value)) return expression.value;
    if (expression.type === 'unaryExpression' && expression.operator === '-' && expression.argument.type === 'numberLiteral'
      && Number.isSafeInteger(-expression.argument.value)) return -expression.argument.value;
    return undefined;
  }

  function resolveDimensionExpression(expression: V02ExpressionNode): ReadonlyMap<string, number> {
    if (expression.type === 'identifier') {
      const dimension = dimensions.get(expression.name);
      if (!dimension) return failDeclaration(`Unknown or not-yet-declared dimension '${expression.name}'`, expression.source);
      return dimension.vector;
    }
    if (expression.type === 'binaryExpression' && (expression.operator === '*' || expression.operator === '/')) {
      return combineVectors(
        resolveDimensionExpression(expression.left),
        resolveDimensionExpression(expression.right),
        expression.operator === '*' ? 1 : -1,
        expression.source
      );
    }
    if (expression.type === 'binaryExpression' && expression.operator === '^') {
      const exponent = integerExponent(expression.right);
      if (exponent === undefined) return failDeclaration('Dimension powers must be signed integer literals', expression.right.source ?? expression.source);
      const base = resolveDimensionExpression(expression.left);
      const result = new Map<string, number>();
      for (const [identity, value] of base) {
        const powered = value * exponent;
        if (!Number.isSafeInteger(powered)) failDeclaration('Dimension exponent is outside the supported integer range', expression.source);
        if (powered !== 0) result.set(identity, powered);
      }
      return normalizedVector(result);
    }
    return failDeclaration('Dimension expressions may use only visible dimensions, *, /, and integer powers', expression.source);
  }

  type UnitExpressionValue =
    | { kind: 'scalar'; value: number }
    | { kind: 'unit'; vector: ReadonlyMap<string, number>; scale: number; offset: number };

  function validateUnitExpressionScalar(value: number, source?: SourceLocation): number {
    if (!Number.isFinite(value)) failDeclaration('Unit expression scalar must be finite', source);
    return value;
  }

  function validateUnitScale(scale: number, source?: SourceLocation): number {
    if (!Number.isFinite(scale) || scale <= 0) failDeclaration('Unit scale must be finite and greater than zero', source);
    return scale;
  }

  function validateUnitOffset(offset: number, source?: SourceLocation): number {
    if (!Number.isFinite(offset)) failDeclaration('Unit offset must be finite', source);
    return offset;
  }

  function scaledUnit(unit: Extract<UnitExpressionValue, { kind: 'unit' }>, factor: number, source?: SourceLocation): UnitExpressionValue {
    const scale = validateUnitScale(unit.scale * factor, source);
    const offset = validateUnitOffset(unit.offset * factor, source);
    return { kind: 'unit', vector: unit.vector, scale, offset };
  }

  function resolveUnitExpression(expression: V02ExpressionNode): UnitExpressionValue {
    const operatorSource = expression.type === 'binaryExpression' ? expression.operatorSource ?? expression.source : expression.source;
    if (expression.type === 'numberLiteral') {
      return { kind: 'scalar', value: validateUnitExpressionScalar(expression.value, expression.source) };
    }
    if (expression.type === 'identifier') {
      if (expression.name === 'PI') return { kind: 'scalar', value: Math.PI };
      if (expression.name === 'E') return { kind: 'scalar', value: Math.E };
      const unit = units.get(expression.name);
      if (!unit) return failDeclaration(`Unknown or not-yet-declared unit '${expression.name}'`, expression.source);
      return {
        kind: 'unit',
        vector: unit.vector,
        scale: validateUnitScale(unit.scale, expression.source),
        offset: validateUnitOffset(unit.offset, expression.source)
      };
    }
    if (expression.type === 'unaryExpression') {
      if (expression.operator !== '-') return failDeclaration('Unit expressions may use only finite scalars, visible units, PI, E, +, -, *, /, and signed integer powers', expression.source);
      const argument = resolveUnitExpression(expression.argument);
      if (argument.kind !== 'scalar') return failDeclaration('Unit declaration unary minus requires a dimensionless scalar', expression.source);
      return { kind: 'scalar', value: validateUnitExpressionScalar(-argument.value, expression.source) };
    }
    if (expression.type === 'binaryExpression') {
      const left = resolveUnitExpression(expression.left);
      const right = resolveUnitExpression(expression.right);

      if (expression.operator === '+' || expression.operator === '-') {
        if (left.kind === 'scalar' && right.kind === 'scalar') {
          return {
            kind: 'scalar',
            value: validateUnitExpressionScalar(expression.operator === '+' ? left.value + right.value : left.value - right.value, operatorSource)
          };
        }
        if (left.kind === 'unit' && right.kind === 'unit') {
          return failDeclaration('Unit declaration addition and subtraction require one affine unit term and one dimensionless scalar', operatorSource);
        }
        if (left.kind === 'scalar' && right.kind === 'unit') {
          if (expression.operator === '-') {
            return failDeclaration('Unit declaration subtraction requires the unit term on the left', operatorSource);
          }
          return {
            kind: 'unit',
            vector: right.vector,
            scale: right.scale,
            offset: validateUnitOffset(right.offset + left.value, operatorSource)
          };
        }
        if (left.kind === 'unit' && right.kind === 'scalar') {
          return {
            kind: 'unit',
            vector: left.vector,
            scale: left.scale,
            offset: validateUnitOffset(expression.operator === '+' ? left.offset + right.value : left.offset - right.value, operatorSource)
          };
        }
        return failDeclaration('Unit declaration addition and subtraction require one affine unit term and one dimensionless scalar', operatorSource);
      }

      if (expression.operator === '*' || expression.operator === '/') {
        const divide = expression.operator === '/';
        if (left.kind === 'scalar' && right.kind === 'scalar') {
          if (divide && right.value === 0) {
            return failDeclaration('Unit expression scalar division requires a non-zero denominator', operatorSource);
          }
          return {
            kind: 'scalar',
            value: validateUnitExpressionScalar(divide ? left.value / right.value : left.value * right.value, operatorSource)
          };
        }
        if (left.kind === 'unit' && right.kind === 'scalar') {
          if (right.value <= 0) return failDeclaration('Unit scale must be finite and greater than zero', operatorSource);
          return scaledUnit(left, divide ? 1 / right.value : right.value, operatorSource);
        }
        if (left.kind === 'scalar' && right.kind === 'unit') {
          if (!divide) return scaledUnit(right, left.value, operatorSource);
          if (right.offset !== 0) {
            return failDeclaration('Affine units may not be multiplied, divided, or raised to non-identity powers in declarations', operatorSource);
          }
          return {
            kind: 'unit',
            vector: combineVectors(new Map(), right.vector, -1, operatorSource),
            scale: validateUnitScale(left.value / right.scale, operatorSource),
            offset: 0
          };
        }
        if (left.kind === 'unit' && right.kind === 'unit') {
          if (left.offset !== 0 || right.offset !== 0) {
            return failDeclaration('Affine units may not be multiplied, divided, or raised to non-identity powers in declarations', operatorSource);
          }
          return {
            kind: 'unit',
            vector: combineVectors(left.vector, right.vector, divide ? -1 : 1, operatorSource),
            scale: validateUnitScale(divide ? left.scale / right.scale : left.scale * right.scale, operatorSource),
            offset: 0
          };
        }
        return failDeclaration('Unit declaration multiplication and division require a supported scalar or affine unit combination', operatorSource);
      }

      if (expression.operator === '^') {
        const exponent = integerExponent(expression.right);
        if (exponent === undefined) return failDeclaration('Unit powers must be signed integer literals', expression.right.source ?? operatorSource);
        if (left.kind === 'scalar') {
          return { kind: 'scalar', value: validateUnitExpressionScalar(Math.pow(left.value, exponent), operatorSource) };
        }
        if (exponent === 1) return left;
        if (left.offset !== 0) {
          return failDeclaration('Affine units may not be multiplied, divided, or raised to non-identity powers in declarations', operatorSource);
        }
        const vector = new Map<string, number>();
        for (const [identity, value] of left.vector) {
          const powered = value * exponent;
          if (!Number.isSafeInteger(powered)) failDeclaration('Dimension exponent is outside the supported integer range', operatorSource);
          if (powered !== 0) vector.set(identity, powered);
        }
        return {
          kind: 'unit',
          vector: normalizedVector(vector),
          scale: validateUnitScale(Math.pow(left.scale, exponent), operatorSource),
          offset: 0
        };
      }
    }
    return failDeclaration('Unit expressions may use only finite scalars, visible units, PI, E, +, -, *, /, and signed integer powers', expression.source);
  }

  type AffineFormulaValue =
    | { kind: 'scalar'; value: number }
    | { kind: 'formula'; source: UnitMetadata; scale: number; offset: number; scaleSource?: SourceLocation; offsetSource?: SourceLocation };

  function containsUnitReference(expression: V02ExpressionNode): boolean {
    if (expression.type === 'identifier') return units.has(expression.name);
    if (expression.type === 'unaryExpression') return containsUnitReference(expression.argument);
    if (expression.type === 'binaryExpression') {
      return containsUnitReference(expression.left) || containsUnitReference(expression.right);
    }
    return false;
  }

  function containsAffineUnitReference(expression: V02ExpressionNode): boolean {
    if (expression.type === 'identifier') return (units.get(expression.name)?.offset ?? 0) !== 0;
    if (expression.type === 'unaryExpression') return containsAffineUnitReference(expression.argument);
    if (expression.type === 'binaryExpression') {
      return containsAffineUnitReference(expression.left) || containsAffineUnitReference(expression.right);
    }
    return false;
  }

  function isScalarUnitExpression(expression: V02ExpressionNode): boolean {
    if (expression.type === 'numberLiteral') return true;
    if (expression.type === 'identifier') return expression.name === 'PI' || expression.name === 'E';
    if (expression.type === 'unaryExpression') return isScalarUnitExpression(expression.argument);
    if (expression.type === 'binaryExpression') {
      return isScalarUnitExpression(expression.left) && isScalarUnitExpression(expression.right);
    }
    return false;
  }

  function hasAffineOffsetSyntax(expression: V02ExpressionNode): boolean {
    if (expression.type === 'unaryExpression') return hasAffineOffsetSyntax(expression.argument);
    if (expression.type !== 'binaryExpression') return false;
    const addsScalarOffset = (expression.operator === '+' || expression.operator === '-')
      && ((containsUnitReference(expression.left) && isScalarUnitExpression(expression.right))
        || (isScalarUnitExpression(expression.left) && containsUnitReference(expression.right)));
    return addsScalarOffset || hasAffineOffsetSyntax(expression.left) || hasAffineOffsetSyntax(expression.right);
  }

  function usesForwardAffineFormula(expression: V02ExpressionNode): boolean {
    return containsAffineUnitReference(expression) || hasAffineOffsetSyntax(expression);
  }

  function resolveAffineFormula(expression: V02ExpressionNode): AffineFormulaValue {
    const operatorSource = expression.type === 'binaryExpression' ? expression.operatorSource ?? expression.source : expression.source;
    if (expression.type === 'numberLiteral') {
      return { kind: 'scalar', value: validateUnitExpressionScalar(expression.value, expression.source) };
    }
    if (expression.type === 'identifier') {
      if (expression.name === 'PI') return { kind: 'scalar', value: Math.PI };
      if (expression.name === 'E') return { kind: 'scalar', value: Math.E };
      const source = units.get(expression.name);
      if (!source) return failDeclaration(`Unknown or not-yet-declared unit '${expression.name}'`, expression.source);
      return { kind: 'formula', source, scale: 1, offset: 0 };
    }
    if (expression.type === 'unaryExpression') {
      if (expression.operator !== '-') return failDeclaration('Unit expressions may use only finite scalars, visible units, PI, E, +, -, *, /, and signed integer powers', expression.source);
      const argument = resolveAffineFormula(expression.argument);
      if (argument.kind !== 'scalar') return failDeclaration('Unit declaration unary minus requires a dimensionless scalar', expression.source);
      return { kind: 'scalar', value: validateUnitExpressionScalar(-argument.value, expression.source) };
    }
    if (expression.type === 'binaryExpression') {
      const left = resolveAffineFormula(expression.left);
      const right = resolveAffineFormula(expression.right);
      if (expression.operator === '+' || expression.operator === '-') {
        if (left.kind === 'scalar' && right.kind === 'scalar') {
          return {
            kind: 'scalar',
            value: validateUnitExpressionScalar(expression.operator === '+' ? left.value + right.value : left.value - right.value, operatorSource)
          };
        }
        if (left.kind === 'formula' && right.kind === 'formula') {
          return failDeclaration('Unit declaration addition and subtraction require one affine unit term and one dimensionless scalar', operatorSource);
        }
        if (left.kind === 'scalar' && right.kind === 'formula') {
          if (expression.operator === '-') {
            return failDeclaration('Unit declaration subtraction requires the unit term on the left', operatorSource);
          }
          return {
            kind: 'formula',
            source: right.source,
            scale: right.scale,
            offset: validateUnitExpressionScalar(right.offset + left.value, operatorSource),
            scaleSource: right.scaleSource,
            offsetSource: operatorSource
          };
        }
        if (left.kind === 'formula' && right.kind === 'scalar') {
          return {
            kind: 'formula',
            source: left.source,
            scale: left.scale,
            offset: validateUnitExpressionScalar(expression.operator === '+' ? left.offset + right.value : left.offset - right.value, operatorSource),
            scaleSource: left.scaleSource,
            offsetSource: operatorSource
          };
        }
        return failDeclaration('Unit declaration addition and subtraction require one affine unit term and one dimensionless scalar', operatorSource);
      }
      if (expression.operator === '*' || expression.operator === '/') {
        const divide = expression.operator === '/';
        if (left.kind === 'scalar' && right.kind === 'scalar') {
          if (divide && right.value === 0) {
            return failDeclaration('Unit expression scalar division requires a non-zero denominator', operatorSource);
          }
          return {
            kind: 'scalar',
            value: validateUnitExpressionScalar(divide ? left.value / right.value : left.value * right.value, operatorSource)
          };
        }
        if (left.kind === 'formula' && right.kind === 'scalar') {
          if (divide && right.value === 0) {
            return failDeclaration('Unit expression scalar division requires a non-zero denominator', operatorSource);
          }
          const factor = divide ? 1 / right.value : right.value;
          return {
            kind: 'formula',
            source: left.source,
            scale: validateUnitExpressionScalar(left.scale * factor, operatorSource),
            offset: validateUnitExpressionScalar(left.offset * factor, operatorSource),
            scaleSource: operatorSource,
            offsetSource: operatorSource
          };
        }
        if (left.kind === 'scalar' && right.kind === 'formula' && !divide) {
          return {
            kind: 'formula',
            source: right.source,
            scale: validateUnitExpressionScalar(left.value * right.scale, operatorSource),
            offset: validateUnitExpressionScalar(left.value * right.offset, operatorSource),
            scaleSource: operatorSource,
            offsetSource: operatorSource
          };
        }
        return failDeclaration('Affine units may not be multiplied, divided, or raised to non-identity powers in declarations', operatorSource);
      }
      if (expression.operator === '^') {
        const exponent = integerExponent(expression.right);
        if (exponent === undefined) return failDeclaration('Unit powers must be signed integer literals', expression.right.source ?? operatorSource);
        if (left.kind === 'scalar') {
          return { kind: 'scalar', value: validateUnitExpressionScalar(Math.pow(left.value, exponent), operatorSource) };
        }
        if (exponent === 1) return left;
        return failDeclaration('Affine units may not be multiplied, divided, or raised to non-identity powers in declarations', operatorSource);
      }
    }
    return failDeclaration('Unit expressions may use only finite scalars, visible units, PI, E, +, -, *, /, and signed integer powers', expression.source);
  }

  function checkDimension(statement: DimensionDeclarationNode): void {
    if (loopDepth > 0) failDeclaration('Dimension declarations may only occur at module scope', statement.source);
    if (hasName(statement.name)) failDeclaration(`Dimension '${statement.name}' conflicts with another declaration`, statement.nameSource ?? statement.source);
    const baseIdentity = statement.expression ? undefined : JSON.stringify([moduleIdentity, statement.name]);
    const vector = statement.expression
      ? resolveDimensionExpression(statement.expression)
      : new Map([[baseIdentity!, 1]]);
    const metadata: DimensionMetadata = {
      name: statement.name,
      moduleIdentity,
      declarationName: statement.name,
      ...(baseIdentity ? { baseIdentity } : {}),
      vector: normalizedVector(new Map(vector)),
      source: statement.nameSource ?? statement.source
    };
    dimensions.set(statement.name, metadata);
    if (statement.exported) {
      if (exportedNames.has(statement.name)) failDeclaration(`Duplicate export '${statement.name}'`, statement.nameSource ?? statement.source);
      exportedNames.add(statement.name);
      exportedDimensions.set(statement.name, metadata);
    }
  }

  function checkUnit(statement: UnitDeclarationNode): void {
    if (loopDepth > 0) failDeclaration('Unit declarations may only occur at module scope', statement.source);
    if (primitives.has(statement.name) || types.has(statement.name) || functions.has(statement.name)
      || bindings.has(statement.name) || views.has(statement.name) || dimensions.has(statement.name) || units.has(statement.name)) {
      failDeclaration(`Unit '${statement.name}' conflicts with another declaration`, statement.nameSource ?? statement.source);
    }
    let vector: ReadonlyMap<string, number>;
    let scale: number;
    let offset: number;
    if (statement.dimension) {
      const dimension = dimensions.get(statement.dimension);
      if (!dimension) failDeclaration(`Unknown or not-yet-declared dimension '${statement.dimension}'`, statement.dimensionSource ?? statement.source);
      if (!dimension!.baseIdentity || dimension!.vector.size !== 1 || dimension!.vector.get(dimension!.baseIdentity) !== 1) {
        failDeclaration(`Independent unit '${statement.name}' must refer to a base dimension`, statement.dimensionSource ?? statement.source, dimension!.source);
      }
      const existing = baseUnits.get(dimension!.baseIdentity!);
      if (existing) failDeclaration(`Base dimension '${statement.dimension}' already has independent unit '${existing.name}'`, statement.dimensionSource ?? statement.source, existing.source);
      vector = dimension!.vector;
      scale = 1;
      offset = 0;
    } else if (statement.expression) {
      if (usesForwardAffineFormula(statement.expression)) {
        const formula = resolveAffineFormula(statement.expression);
        if (formula.kind === 'scalar') return failDeclaration('A derived unit must reference at least one visible unit', statement.expression.source);
        const formulaScale = validateUnitScale(formula.scale, formula.scaleSource ?? statement.expression.source);
        vector = formula.source.vector;
        scale = validateUnitScale(formula.source.scale / formulaScale, formula.scaleSource ?? statement.expression.source);
        offset = validateUnitOffset(formula.source.offset - formula.source.scale * formula.offset / formulaScale, formula.offsetSource ?? statement.expression.source);
      } else {
        const resolved = resolveUnitExpression(statement.expression);
        if (resolved.kind === 'scalar') return failDeclaration('A derived unit must reference at least one visible unit', statement.expression.source);
        vector = resolved.vector;
        scale = validateUnitScale(resolved.scale, statement.expression.source);
        offset = validateUnitOffset(resolved.offset, statement.expression.source);
      }
    } else {
      return failDeclaration('Unit declaration requires a base dimension or a unit expression', statement.source);
    }
    const metadata: UnitMetadata = {
      name: statement.name,
      moduleIdentity,
      declarationName: statement.name,
      identity: JSON.stringify([moduleIdentity, statement.name]),
      vector: normalizedVector(new Map(vector)),
      scale,
      offset,
      source: statement.nameSource ?? statement.source
    };
    units.set(statement.name, metadata);
    if (statement.dimension) baseUnits.set([...vector.keys()][0], metadata);
    if (statement.exported) {
      if (exportedNames.has(statement.name)) failDeclaration(`Duplicate export '${statement.name}'`, statement.nameSource ?? statement.source);
      exportedNames.add(statement.name);
      exportedUnits.set(statement.name, metadata);
    }
  }

  function reExport(statement: ExportNamesDeclarationNode): void {
    if (loopDepth > 0) failDeclaration('Re-export declarations may only occur at module scope', statement.source);
    for (const item of statement.names) {
      if (exportedNames.has(item.name)) failDeclaration(`Duplicate export '${item.name}'`, item.source);
      const dimension = context?.dimensions?.get(item.name);
      const unit = context?.units?.get(item.name);
      if (dimension) exportedDimensions.set(item.name, dimension);
      else if (unit) exportedUnits.set(item.name, unit);
      else failDeclaration(`'${item.name}' is not an explicitly imported dimension or unit`, item.source);
      exportedNames.add(item.name);
    }
  }

  function resolve(ref: TypeReferenceNode, owner?: TypeDeclarationNode | FunctionDeclarationNode | RecordFieldNode): CheckedType {
    if (ref.type === 'namedType') {
      if (['NativeGenerator', 'NativeUnknown', 'NativeObject'].includes(ref.name ?? '')
        || ref.name?.startsWith('NativeResult')) {
        fail('AMX3001', 'An internal native API type cannot be used in an AMX annotation', ref.source);
      }
      const scope = owner ? fieldRegistry(owner) : undefined;
      const dimension = ref.name ? (scope?.dimensions ?? dimensions).get(ref.name) : undefined;
      if (dimension) return { kind: 'measurement', vector: dimension.vector };
      if (!ref.name || (!builtInTypes.has(ref.name) && !types.has(ref.name) && !enums.has(ref.name))) fail('AMX3001', `Unknown type '${ref.name}'`, ref.source);
      return named(ref.name!);
    }
    return ref.type === 'listType' ? list(resolve(ref.element!, owner)) : nullable(resolve(ref.element!, owner));
  }

  function resolveIsTarget(ref: TypeReferenceNode): CheckedType {
    if (ref.type === 'namedType' && ref.name && enums.has(ref.name)) return named(ref.name);
    if (ref.type === 'listType') return list(resolveIsTarget(ref.element!));
    if (ref.type === 'nullableType') return nullable(resolveIsTarget(ref.element!));
    return resolve(ref);
  }

  function requireType(actual: CheckedType, expected: CheckedType, source?: SourceLocation): void {
    if (!assignable(actual, expected)) {
      const measurementMismatch = containsMeasurement(actual) || containsMeasurement(expected);
      fail(measurementMismatch ? 'AMX3007' : 'AMX3002', `Expected ${format(expected)}, got ${format(actual)}`, source);
    }
  }

  function requireOperatorType(actual: CheckedType, expected: CheckedType, source?: SourceLocation): void {
    if (!assignable(actual, expected)) fail('AMX3007', `Expected ${format(expected)}, got ${format(actual)}`, source);
  }

  function literalMeasurementValue(expression: V02ExpressionNode): number | undefined {
    if (expression.type === 'measurementAttachment') {
      const value = constantValue(expression.value);
      const unit = units.get(expression.unit);
      return typeof value === 'number' && unit ? physicalValue(value, unit) : undefined;
    }
    if (expression.type === 'measurementConversion') return literalMeasurementValue(expression.value);
    if (expression.type === 'unaryExpression' && expression.operator === '-') {
      const value = literalMeasurementValue(expression.argument) ?? constantValue(expression.argument);
      return typeof value === 'number' ? -value : undefined;
    }
    if (expression.type === 'binaryExpression') {
      const left = literalMeasurementValue(expression.left) ?? constantValue(expression.left);
      const right = literalMeasurementValue(expression.right) ?? constantValue(expression.right);
      if (typeof left !== 'number' || typeof right !== 'number') return undefined;
      let result: number;
      switch (expression.operator) {
        case '+': result = left + right; break;
        case '-': result = left - right; break;
        case '*': result = left * right; break;
        case '/': if (right === 0) return undefined; result = left / right; break;
        case '^': result = Math.pow(left, right); break;
        default: return undefined;
      }
      return Number.isFinite(result) ? result : undefined;
    }
    if (expression.type === 'functionCall' && expression.callee === 'pow'
      && expression.arguments.length === 2) {
      const left = literalMeasurementValue(expression.arguments[0]) ?? constantValue(expression.arguments[0]);
      const right = constantValue(expression.arguments[1]);
      if (typeof left === 'number' && typeof right === 'number') {
        const result = Math.pow(left, right);
        return Number.isFinite(result) ? result : undefined;
      }
    }
    return undefined;
  }

  function infer(expression: V02ExpressionNode, expected?: CheckedType): CheckedType {
    const source = expression.source;
    const astType = langiumExpressionType(expression);
    const langiumNode = !expected && source && astType
      ? langiumExpressions.get(`${source.line}:${source.column}:${astType}`)
      : undefined;
    const inferred = langiumNode
      ? amxTypir.inferExpression(langiumNode, amxInferenceContext())
      : undefined;
    const checked = inferWithAmxRules(expression, expected);
    return inferred ?? checked;
  }

  function enumMemberPrimitiveType(enumeration: NonNullable<ReturnType<typeof enums.get>>): 'Number' | 'String' {
    const firstValue = enumeration.resolvedValues?.[0];
    const firstMember = enumeration.members[0];
    const isString = typeof firstValue === 'string'
      || (firstValue === undefined && firstMember?.value?.type === 'stringLiteral');
    return isString ? 'String' : 'Number';
  }

  function amxInferenceContext(): AmxInferenceContext {
    return {
        resolveIdentifier: name => bindings.get(name)
          ?? (enums.has(name) ? named(name) : dimensions.has(name) ? { kind: 'measurement', vector: dimensions.get(name)!.vector } : undefined),
        resolveUnit: name => units.get(name)?.vector,
        resolveFunction: name => {
          const declaration = functions.get(name);
          if (!declaration) return undefined;
          try {
            return resolve(declaration.returnType);
          } catch {
            return undefined;
          }
        },
        resolveNamedType: name => dimensions.has(name)
          ? { kind: 'measurement', vector: dimensions.get(name)!.vector }
          : builtInTypes.has(name) || types.has(name) || enums.has(name) ? named(name) : undefined,
        resolveField: (receiver, fieldName) => {
          if (receiver.kind !== 'named') return undefined;
          const enumeration = enums.get(receiver.name);
          if (enumeration?.members.some(member => member.name === fieldName)) return named(receiver.name);
          const record = types.get(receiver.name);
          const field = record?.fields.find(item => item.name === fieldName);
          return field ? resolve(field.annotation, field) : undefined;
        }
    };
  }

  function checkNativeCall(expression: Extract<V02ExpressionNode, { type: 'qualifiedNativeCall' }>): CheckedType {
    const path = expression.path.join('.');
    const location = expression.pathSources.at(-1) ?? expression.source;
    if (expression.path[0] !== 'an') {
      return fail('AMX3004', `Unknown native namespace '${expression.path[0]}'; only 'an' is supported`, expression.pathSources[0] ?? expression.source);
    }
    const operation = NATIVE_API_BY_PATH.get(path);
    if (!operation) {
      const exclusions = NATIVE_API_EXCLUSIONS_BY_PATH.get(path);
      if (exclusions?.length) {
        return fail('AMX3004', `Native API '${path}' is excluded: ${exclusions[0]!.rationale}`, location);
      }
      return fail('AMX3004', `Unknown native API '${path}'`, location);
    }

    const actualTypes = expression.arguments.map(argument => infer(argument));
    const hasMeasurement = actualTypes.some(containsMeasurement);
    const rule = operation.measurementRule;
    const firstMeasurementArgument = actualTypes.findIndex(containsMeasurement);
    if (hasMeasurement && !measurementRuleAcceptsValues(rule)) {
      const message = rule === 'fft-reject'
        ? `FFT operation '${path}' does not accept Measurement values`
        : `No accepted Measurement rule is catalogued for '${path}'`;
      fail('AMX3007', message, expression.arguments[firstMeasurementArgument]?.source ?? location);
    }
    const arityMatches = operation.signatures.filter(signature =>
      expression.arguments.length >= signature.minimumArity
      && (signature.maximumArity === null || expression.arguments.length <= signature.maximumArity));
    if (!arityMatches.length) {
      fail('AMX3004', `Invalid arity for '${path}'`, location);
    }

    const compatible = arityMatches.filter(signature => expression.arguments.every((_, index) => {
      const parameter = signature.parameters[index] ?? signature.parameters.at(-1);
      return !!parameter && (parameter.rest || index < signature.parameters.length)
        && nativeArgumentMatches(actualTypes[index]!, parameter.categories, rule);
    }));
    if (!compatible.length) {
      const signature = arityMatches[0]!;
      const mismatch = expression.arguments.findIndex((_, index) => {
        const parameter = signature.parameters[index] ?? signature.parameters.at(-1);
        return !parameter || !nativeArgumentMatches(actualTypes[index]!, parameter.categories, rule);
      });
      const expected = signature.parameters[mismatch]?.categories.join(' or ') ?? 'a catalogued argument';
      const actual = mismatch >= 0 ? format(actualTypes[mismatch]!) : 'unknown';
      fail('AMX3002', `Argument ${mismatch + 1} for '${path}' must be ${expected}; got ${actual}`,
        expression.arguments[mismatch]?.source ?? location);
    }

    if (!hasMeasurement) {
      return nativeDtypeResultType(expression, compatible)
        ?? nativeResultShapeType(operation.resultShapeRule, expression, compatible, actualTypes)
        ?? nativeResultsType(compatible, actualTypes);
    }

    const firstVector = (type: CheckedType): ReadonlyMap<string, number> | undefined => {
      if (type.kind === 'measurement') return type.vector;
      if (type.kind === 'list' || type.kind === 'nullable') return firstVector(type.element);
      return undefined;
    };
    const measurementIndices = actualTypes.flatMap((type, index) => containsMeasurement(type) ? [index] : []);
    const firstMeasurementType = actualTypes[firstMeasurementArgument]!;
    const firstVectorValue = firstVector(firstMeasurementType)!;
    const emptyVector = new Map<string, number>();
    const vectorAt = (index: number): ReadonlyMap<string, number> => firstVector(actualTypes[index]!) ?? emptyVector;
    const argumentHasAffineUnit = (node: V02ExpressionNode): boolean => {
      switch (node.type) {
        case 'measurementAttachment': return units.get(node.unit)?.offset !== 0;
        case 'measurementConversion': return argumentHasAffineUnit(node.value);
        case 'listLiteral': return node.elements.some(argumentHasAffineUnit);
        case 'unaryExpression': return argumentHasAffineUnit(node.argument);
        default: return false;
      }
    };
    const measurementError = (message: string, index = firstMeasurementArgument): never =>
      fail('AMX3007', message, expression.arguments[index]?.source ?? expression.source ?? location);
    const resultWithLeaf = (type: CheckedType, leaf: CheckedType): CheckedType => {
      if (type.kind === 'list') return { kind: 'list', element: resultWithLeaf(type.element, leaf) };
      if (type.kind === 'nullable') return { kind: 'nullable', element: resultWithLeaf(type.element, leaf) };
      return leaf;
    };
    const asMeasurement = (type: CheckedType, vector: ReadonlyMap<string, number>): CheckedType =>
      resultWithLeaf(type, { kind: 'measurement', vector });
    const asNumber = (type: CheckedType): CheckedType => resultWithLeaf(type, named('Number'));
    const measurementVectorsMatch = (): boolean => measurementIndices.every(index =>
      sameVector(vectorAt(firstMeasurementArgument), vectorAt(index)));
    const resultByCategories = (type: CheckedType, vector: ReadonlyMap<string, number>): CheckedType => {
      const categories = [...new Set(compatible.flatMap(signature => signature.resultCategories))];
      if (categories.length !== 1) return nativeResultUnion(categories);
      if (categories[0] === 'number') return { kind: 'measurement', vector };
      if (categories[0] === 'array') return asMeasurement(type, vector);
      return nativeResultsType(compatible, actualTypes);
    };
    const hasAxisArgument = operation.signatures.some(signature => {
      const axisIndex = signature.parameters.findIndex(parameter => parameter.name === 'axis');
      return axisIndex >= 0 && axisIndex < expression.arguments.length;
    });
    const reducedResult = (vector: ReadonlyMap<string, number>): CheckedType => {
      const quantileList = ['an.quantile', 'an.nanquantile', 'an.percentile', 'an.nanpercentile'].includes(path)
        && actualTypes[1]?.kind === 'list';
      const leaf: CheckedType = { kind: 'measurement', vector };
      return hasAxisArgument || quantileList ? { kind: 'list', element: leaf } : leaf;
    };

    switch (rule) {
      case 'dimensionless':
        for (const index of measurementIndices) {
          if (vectorAt(index).size || argumentHasAffineUnit(expression.arguments[index]!)) {
            measurementError(`'${path}' requires a dimensionless, non-affine Measurement`, index);
          }
        }
        return nativeResultsType(compatible, actualTypes);

      case 'comparison': {
        if (!measurementVectorsMatch()) measurementError(`'${path}' requires compatible Measurements`);
        const binaryComparison = compatible.some(signature => {
          const second = signature.parameters[1];
          return !!second && second.name !== 'axis' && !second.optional;
        });
        if (binaryComparison) {
          const leftVector = vectorAt(0);
          const rightVector = vectorAt(1);
          if (!sameVector(leftVector, rightVector)) {
            measurementError(`'${path}' requires compatible Measurements`, containsMeasurement(actualTypes[0]!) ? 0 : 1);
          }
        }
        if (measurementIndices.some(index => index > 1
          && (vectorAt(index).size || argumentHasAffineUnit(expression.arguments[index]!)))) {
          measurementError(`Comparison tolerances for '${path}' must be dimensionless`, measurementIndices.find(index => index > 1)!);
        }
        const resultCategories = new Set(compatible.flatMap(signature => signature.resultCategories));
        if (resultCategories.size === 1 && resultCategories.has('boolean')
          || (path === 'an.all' || path === 'an.any') && !hasAxisArgument) {
          return named('Boolean');
        }
        if (hasAxisArgument) return { kind: 'list', element: named('Boolean') };
        const arrayInput = actualTypes.find(type => type.kind === 'list');
        return arrayInput ? resultWithLeaf(arrayInput, named('Boolean')) : named('Boolean');
      }

      case 'add-subtract': {
        if (!containsMeasurement(actualTypes[0]!)) {
          measurementError(`'${path}' requires the left operand to be a Measurement`, 1);
        }
        if (measurementIndices.some(index => index > 1)) {
          measurementError(`'${path}' accepts Measurements only as its two value operands`, measurementIndices.find(index => index > 1)!);
        }
        const leftVector = vectorAt(0);
        const rightVector = vectorAt(1);
        if (!sameVector(leftVector, rightVector)) {
          measurementError(`'${path}' requires compatible Measurements`, 1);
        }
        if (path === 'an.add' && expression.arguments.some(argumentHasAffineUnit)) {
          measurementError('Direct addition of affine Measurements is not supported');
        }
        return asMeasurement(actualTypes[0]!, leftVector);
      }

      case 'multiply-divide': {
        if (measurementIndices.some(index => index > 1)) {
          measurementError(`'${path}' accepts Measurements only as its two value operands`, measurementIndices.find(index => index > 1)!);
        }
        if (measurementIndices.some(index => argumentHasAffineUnit(expression.arguments[index]!))) {
          measurementError(`Affine Measurements cannot be used with '${path}'`);
        }
        const vector = combineMeasurementVectors(
          vectorAt(0),
          vectorAt(1),
          path === 'an.divide' || path === 'an.true_divide' ? -1 : 1,
          expression.source
        );
        return vector.size ? asMeasurement(firstMeasurementType, vector) : asNumber(firstMeasurementType);
      }

      case 'integer-power': {
        if (firstMeasurementArgument !== 0) {
          measurementError(`'${path}' requires its Measurement as the base`);
        }
        if (measurementIndices.some(index => index > 0)) {
          measurementError(`The exponent for '${path}' must be a Number`, measurementIndices.find(index => index > 0)!);
        }
        if (argumentHasAffineUnit(expression.arguments[0]!)) {
          measurementError(`Affine Measurements cannot be powered by '${path}'`);
        }
        const exponentValue = path === 'an.square' ? 2
          : path === 'an.reciprocal' ? -1
            : constantValue(expression.arguments[1]!);
        if (typeof exponentValue !== 'number') {
          return measurementError(`A dimensioned '${path}' exponent must be a known safe integer`, 1);
        }
        if (!Number.isSafeInteger(exponentValue)) {
          return measurementError(`A dimensioned '${path}' exponent must be a known safe integer`, 1);
        }
        const exponent = exponentValue;
        const vector = new Map<string, number>();
        for (const [dimension, power] of firstVectorValue) {
          const scaled = power * exponent;
          if (!Number.isSafeInteger(scaled)) measurementError(`'${path}' exceeds the supported dimension exponent range`);
          if (scaled) vector.set(dimension, scaled);
        }
        return vector.size ? asMeasurement(firstMeasurementType, vector) : asNumber(firstMeasurementType);
      }

      case 'sqrt': {
        if (firstMeasurementArgument !== 0 || measurementIndices.some(index => index > 0)) {
          measurementError(`'${path}' accepts a Measurement only as its value argument`);
        }
        if (argumentHasAffineUnit(expression.arguments[0]!)) {
          measurementError('Affine Measurement sqrt is not supported');
        }
        const vector = new Map<string, number>();
        for (const [dimension, exponent] of firstVectorValue) {
          if (exponent % 2) measurementError('sqrt requires even Measurement dimension exponents');
          vector.set(dimension, exponent / 2);
        }
        return vector.size ? asMeasurement(firstMeasurementType, vector) : asNumber(firstMeasurementType);
      }

      case 'unit-preserving': {
        if (!measurementVectorsMatch()) measurementError(`'${path}' requires compatible Measurement units`);
        if (path === 'an.clip' && firstVectorValue.size
          && [1, 2].some(index => actualTypes[index] && !containsMeasurement(actualTypes[index]!))) {
          measurementError('Measurement clip bounds must use compatible Measurements');
        }
        return asMeasurement(firstMeasurementType, firstVectorValue);
      }

      case 'selection': {
        if (!measurementVectorsMatch()) measurementError(`'${path}' requires compatible Measurement dimensions`);
        if (path === 'an.where' && measurementIndices.includes(0)) {
          measurementError('where condition must not be a Measurement', 0);
        }
        return resultByCategories(firstMeasurementType, firstVectorValue);
      }

      case 'sum':
      case 'mean':
      case 'central-statistic':
      case 'minmax':
      case 'standard-deviation':
      case 'variance': {
        if (!measurementVectorsMatch()) measurementError(`'${path}' requires compatible Measurements`);
        if (rule !== 'sum' && rule !== 'mean' && measurementIndices.some(index => argumentHasAffineUnit(expression.arguments[index]!))) {
          measurementError(`Affine Measurements are not supported by '${path}'`);
        }
        if (rule === 'mean' && path !== 'an.mean' && path !== 'an.nanmean'
          && measurementIndices.some(index => argumentHasAffineUnit(expression.arguments[index]!))) {
          measurementError(`Affine Measurements are not supported by '${path}'`);
        }
        if (rule === 'central-statistic' && measurementIndices.some(index => index > 0)) {
          measurementError(`Measurement weights or quantiles for '${path}' are not supported`, measurementIndices.find(index => index > 0)!);
        }
        const outputVector = rule === 'variance'
          ? combineMeasurementVectors(firstVectorValue, firstVectorValue, 1, expression.source)
          : firstVectorValue;
        const isReduction = operation.signatures.some(signature =>
          signature.parameters.some(parameter => parameter.name === 'axis'));
        if (rule === 'minmax' && !isReduction) {
          return resultByCategories(firstMeasurementType, outputVector);
        }
        return reducedResult(outputVector);
      }

      case 'cumulative-sum':
        if (measurementIndices.some(index => index > 0)) {
          measurementError(`'${path}' accepts a Measurement only as its values argument`, measurementIndices.find(index => index > 0)!);
        }
        if (measurementIndices.some(index => argumentHasAffineUnit(expression.arguments[index]!))) {
          measurementError(`Affine Measurements are not supported by '${path}'`);
        }
        return asMeasurement(firstMeasurementType, firstVectorValue);

      case 'linear-product': {
        if (measurementIndices.some(index => argumentHasAffineUnit(expression.arguments[index]!))) {
          measurementError(`Affine Measurements are not supported by '${path}'`);
        }
        let vector: ReadonlyMap<string, number> = emptyVector;
        for (const index of measurementIndices) {
          vector = combineMeasurementVectors(vector, vectorAt(index), 1, expression.arguments[index]?.source);
        }
        return resultByCategories(firstMeasurementType, vector);
      }

      case 'linear-inverse': {
        if (argumentHasAffineUnit(expression.arguments[firstMeasurementArgument]!)) {
          measurementError('Affine Measurement matrices cannot be inverted');
        }
        const inverse = new Map([...firstVectorValue].map(([dimension, exponent]) => [dimension, -exponent]));
        return asMeasurement(firstMeasurementType, inverse);
      }

      case 'linear-determinant': {
        if (argumentHasAffineUnit(expression.arguments[firstMeasurementArgument]!)) {
          measurementError('Affine Measurement matrices cannot be used for determinants');
        }
        const matrix = expression.arguments[firstMeasurementArgument]!;
        const order = matrix.type === 'listLiteral' && matrix.elements.length > 0
          && matrix.elements.every(row => row.type === 'listLiteral' && row.elements.length === matrix.elements.length)
          ? matrix.elements.length
          : undefined;
        if (!order && firstVectorValue.size) return named('NativeUnknown');
        const determinant = new Map<string, number>();
        for (const [dimension, exponent] of firstVectorValue) {
          const scaled = exponent * (order ?? 1);
          if (!Number.isSafeInteger(scaled)) measurementError('Determinant dimension exponent is outside the supported range');
          if (scaled) determinant.set(dimension, scaled);
        }
        return { kind: 'measurement', vector: determinant };
      }

      case 'linear-trace':
        return { kind: 'measurement', vector: firstVectorValue };

      case 'difference':
        if (measurementIndices.some(index => index > 0)) {
          measurementError(`'${path}' spacing and optional parameters must be Numbers`, measurementIndices.find(index => index > 0)!);
        }
        if (argumentHasAffineUnit(expression.arguments[firstMeasurementArgument]!)) {
          measurementError(`Affine Measurements are not supported by '${path}'`);
        }
        return asMeasurement(firstMeasurementType, firstVectorValue);

      case 'copy':
        if (measurementIndices.some(index => index > 0)) {
          measurementError(`'${path}' accepts a Measurement only as its value argument`, measurementIndices.find(index => index > 0)!);
        }
        return asMeasurement(firstMeasurementType, firstVectorValue);

      case 'fft-shift':
        if (measurementIndices.some(index => index > 0)) {
          measurementError(`'${path}' accepts a Measurement only as its values argument`, measurementIndices.find(index => index > 0)!);
        }
        if (!measurementVectorsMatch()) measurementError(`'${path}' requires homogeneous Measurement dimensions`);
        return asMeasurement(firstMeasurementType, firstVectorValue);

      case 'reject':
      case 'seeded-random':
      case 'fft-reject':
        return measurementError(`No accepted Measurement rule is catalogued for '${path}'`);
    }
  }

  function inferWithAmxRules(expression: V02ExpressionNode, expected?: CheckedType): CheckedType {
    switch (expression.type) {
      case 'numberLiteral': return named('Number');
      case 'imaginaryLiteral': return named('Complex');
      case 'booleanLiteral': return named('Boolean');
      case 'stringLiteral':
        if (expected?.kind === 'named' && expected.name === 'DateTime') {
          if (!isValidDateTime(expression.value)) fail('AMX3002', 'Invalid DateTime literal', expression.source);
          return expected;
        }
        if (expected?.kind === 'nullable' && expected.element.kind === 'named' && expected.element.name === 'DateTime') {
          if (!isValidDateTime(expression.value)) fail('AMX3002', 'Invalid DateTime literal', expression.source);
          return expected.element;
        }
        return named('String');
      case 'stringInterpolation':
        for (const part of expression.parts) {
          if (typeof part === 'string') continue;
          const type = infer(part);
          const stringifiable = (value: CheckedType): boolean => value.kind === 'null'
            || value.kind === 'measurement'
            || (value.kind === 'named' && ['String', 'Number', 'Boolean'].includes(value.name))
            || (value.kind === 'nullable' && stringifiable(value.element));
          if (!stringifiable(type)) {
            fail('AMX3007', `Cannot interpolate a ${format(type)} value into a string`, part.source ?? expression.source);
          }
        }
        return named('String');
      case 'nullLiteral': return { kind: 'null' };
      case 'identifier': {
        if (expression.name === 'PI' || expression.name === 'E') return named('Number');
        const value = bindings.get(expression.name);
        if (!value) fail('AMX3001', `Unknown identifier '${expression.name}'`, expression.source);
        return value!;
      }
      case 'measurementAttachment': {
        const actual = infer(expression.value);
        if (actual.kind !== 'named' || actual.name !== 'Number') {
          fail('AMX3007', 'Unit attachment requires a Number expression', expression.value.source ?? expression.source);
        }
        const unit = units.get(expression.unit);
        if (!unit) failDeclaration(`Unknown or invisible unit '${expression.unit}'`, expression.unitSource ?? expression.source);
        if (expression.value.type === 'numberLiteral' && !Number.isFinite(expression.value.value)) {
          fail('AMX3010', 'Measurement value must be finite', expression.source);
        }
        const value = constantValue(expression.value);
        if (typeof value === 'number' && !Number.isFinite(physicalValue(value, unit!))) {
          fail('AMX3010', 'Measurement physical value must be finite', expression.source);
        }
        return { kind: 'measurement', vector: unit!.vector };
      }
      case 'measurementConversion': {
        const actual = infer(expression.value);
        const unit = units.get(expression.unit);
        if (!unit) failDeclaration(`Unknown or invisible unit '${expression.unit}'`, expression.unitSource ?? expression.source);
        if (actual.kind !== 'measurement' || !sameVector(actual.vector, unit!.vector)) {
          fail('AMX3007', `Cannot convert ${format(actual)} to unit '${expression.unit}'`, expression.source);
        }
        return actual;
      }
      case 'listLiteral': {
        const context = expected?.kind === 'nullable' ? expected.element : expected;
        const elementType = context?.kind === 'list' ? context.element : undefined;
        if (!expression.elements.length) {
          if (!elementType) fail('AMX3003', 'Empty list needs a list type', expression.source);
          return list(elementType!);
        }
        if (elementType) {
          for (const item of expression.elements) requireType(infer(item, elementType), elementType, item.source);
          return list(elementType);
        }
        let element = infer(expression.elements[0], elementType);
        if (element.kind === 'null') fail('AMX3003', 'Null list elements need a contextual element type', expression.elements[0].source);
        for (const item of expression.elements.slice(1)) {
          const next = infer(item, elementType);
          const merged = common(element, next);
          if (!merged) fail(element.kind === 'measurement' || next.kind === 'measurement'
            ? 'AMX3007' : 'AMX3002', 'List elements have incompatible types', item.source);
          element = merged!;
        }
        if (elementType) requireType(element, elementType, expression.source);
        return list(elementType ?? element);
      }
      case 'recordConstructor': {
        const declaration = types.get(expression.name);
        if (!declaration) fail('AMX3001', `Unknown record type '${expression.name}'`, expression.source);
        const seen = new Set<string>();
        for (const field of expression.fields) {
          if (seen.has(field.name)) fail('AMX3005', `Duplicate field '${field.name}'`, field.source);
          seen.add(field.name);
          const declared = declaration!.fields.find(item => item.name === field.name);
          if (!declared) fail('AMX3001', `Unknown field '${field.name}'`, field.source);
          const target = resolve(declared!.annotation, declared);
          requireType(infer(field.expression, target), target, field.expression.source ?? field.source);
        }
        for (const field of declaration!.fields) {
          if (!seen.has(field.name) && !field.optional && !field.defaultExpression) fail('AMX3002', `Missing required field '${field.name}'`, expression.source);
        }
        return named(expression.name);
      }
      case 'fieldAccess': {
        if (expression.receiver.type === 'identifier') {
          const enumeration = enums.get(expression.receiver.name);
          if (enumeration) {
            const member = enumeration.members.find(item => item.name === expression.field);
            if (!member) fail('AMX3001', `Unknown enum member '${enumeration.name}.${expression.field}'`, expression.source);
            const expectedType = expected?.kind === 'nullable' ? expected.element : expected;
            const primitiveName = enumMemberPrimitiveType(enumeration);
            return expectedType?.kind === 'named'
              && (expectedType.name === enumeration.name || expectedType.name === primitiveName)
              ? expectedType.name === enumeration.name ? named(enumeration.name) : named(primitiveName)
              : named(enumeration.name);
          }
        }
        const receiver = infer(expression.receiver);
        const declaration = receiver.kind === 'named' ? types.get(receiver.name) : undefined;
        if (!declaration) fail('AMX3003', 'Field access requires a non-null record', expression.source);
        const field = declaration!.fields.find(item => item.name === expression.field);
        if (!field) fail('AMX3001', `Unknown field '${expression.field}'`, expression.source);
        return resolve(field!.annotation, field);
      }
      case 'listAccess': {
        const receiver = infer(expression.receiver);
        if (receiver.kind !== 'list') return fail('AMX3002', `List access requires a non-null list, got ${format(receiver)}`, expression.source);
        requireType(infer(expression.index), named('Number'), expression.index.source);
        const index = constantValue(expression.index);
        if (typeof index === 'number' && (!Number.isInteger(index) || index < 1)) {
          fail('AMX3009', `List index ${index} must be a positive integer`, expression.index.source ?? expression.source);
        }
        const length = literalListLength(expression.receiver);
        if (length !== undefined && typeof index === 'number' && index > length) {
          fail('AMX3009', `List index ${index} is out of bounds for length ${length}; expected 1..${length}`, expression.index.source ?? expression.source);
        }
        return receiver.element;
      }
      case 'typeTestExpression':
        infer(expression.value);
        resolveIsTarget(expression.target);
        return named('Boolean');
      case 'binaryExpression': {
        const left = infer(expression.left);
        const right = infer(expression.right, left.kind === 'named' && left.name === 'DateTime' ? left : undefined);
        if (['and', 'or'].includes(expression.operator)) {
          requireOperatorType(left, named('Boolean'), expression.left.source);
          requireOperatorType(right, named('Boolean'), expression.right.source);
        } else if (['==', '!='].includes(expression.operator)) {
          const scalar = (type: CheckedType): boolean => type.kind === 'measurement'
            || type.kind === 'named' && (primitives.has(type.name) || type.name === 'Complex')
            || type.kind === 'nullable' && scalar(type.element);
          const hasMeasurement = (type: CheckedType): boolean => type.kind === 'measurement'
            || (type.kind === 'list' || type.kind === 'nullable') && hasMeasurement(type.element);
          if (!((isRealOrComplex(left) && isRealOrComplex(right))
            || (scalar(left) && equal(left, right))
            || (left.kind === 'null' && right.kind === 'nullable')
            || (right.kind === 'null' && left.kind === 'nullable'))) {
            fail(hasMeasurement(left) || hasMeasurement(right) ? 'AMX3007' : 'AMX3003',
              'Equality requires compatible scalar or measurement operands', expression.operatorSource ?? expression.source);
          }
        } else if (['>', '>=', '<', '<='].includes(expression.operator)) {
          if (left.kind === 'measurement' || right.kind === 'measurement') {
            if (left.kind !== 'measurement' || right.kind !== 'measurement' || !sameVector(left.vector, right.vector)) {
              fail('AMX3007', 'Measurement comparison requires compatible dimensions', expression.operatorSource ?? expression.source);
            }
          } else {
            requireOperatorType(left, named('Number'), expression.left.source);
            requireOperatorType(right, named('Number'), expression.right.source);
          }
        } else if (expression.operator === '+' || expression.operator === '-') {
          if (left.kind === 'measurement' || right.kind === 'measurement') {
            if (left.kind !== 'measurement' || right.kind !== 'measurement' || !sameVector(left.vector, right.vector)) {
              fail('AMX3007', 'Addition and subtraction require compatible measurements', expression.operatorSource ?? expression.source);
            }
            const leftValue = literalMeasurementValue(expression.left);
            const rightValue = literalMeasurementValue(expression.right);
            if (typeof leftValue === 'number' && typeof rightValue === 'number'
              && !Number.isFinite(expression.operator === '+' ? leftValue + rightValue : leftValue - rightValue)) {
              fail('AMX3010', 'Measurement arithmetic result must be finite', expression.operatorSource ?? expression.source);
            }
            return left;
          }
          if (isRealOrComplex(left) && isRealOrComplex(right)) {
            return named(left.kind === 'named' && left.name === 'Complex'
              || right.kind === 'named' && right.name === 'Complex' ? 'Complex' : 'Number');
          }
          requireOperatorType(left, named('Number'), expression.left.source);
          requireOperatorType(right, named('Number'), expression.right.source);
        } else if (expression.operator === '*' || expression.operator === '/') {
          if (left.kind === 'measurement' || right.kind === 'measurement') {
            const leftVector = left.kind === 'measurement' ? left.vector : new Map<string, number>();
            const rightVector = right.kind === 'measurement' ? right.vector : new Map<string, number>();
            if (left.kind !== 'measurement' && (left.kind !== 'named' || left.name !== 'Number')
              || right.kind !== 'measurement' && (right.kind !== 'named' || right.name !== 'Number')) {
              fail('AMX3007', 'Measurement multiplication and division accept only Number operands', expression.operatorSource ?? expression.source);
            }
            if (expression.operator === '/' && right.kind === 'named' && constantValue(expression.right) === 0) {
              fail('AMX3010', 'Measurement division by zero', expression.operatorSource ?? expression.source);
            }
            const denominator = literalMeasurementValue(expression.right) ?? constantValue(expression.right);
            if (expression.operator === '/' && denominator === 0) fail('AMX3010', 'Measurement division by zero', expression.operatorSource ?? expression.source);
            const leftValue = literalMeasurementValue(expression.left) ?? constantValue(expression.left);
            if (typeof leftValue === 'number' && typeof denominator === 'number') {
              const result = expression.operator === '*' ? leftValue * denominator : leftValue / denominator;
              if (!Number.isFinite(result)) fail('AMX3010', 'Measurement arithmetic result must be finite', expression.operatorSource ?? expression.source);
            }
            const vector = combineMeasurementVectors(leftVector, rightVector, expression.operator === '*' ? 1 : -1,
              expression.operatorSource ?? expression.source);
            return vector.size ? { kind: 'measurement', vector } : named('Number');
          }
          if (isRealOrComplex(left) && isRealOrComplex(right)) {
            return named(left.kind === 'named' && left.name === 'Complex'
              || right.kind === 'named' && right.name === 'Complex' ? 'Complex' : 'Number');
          }
          requireOperatorType(left, named('Number'), expression.left.source);
          requireOperatorType(right, named('Number'), expression.right.source);
        } else if (expression.operator === '^') {
          if (left.kind === 'measurement') {
            if (right.kind !== 'named' || right.name !== 'Number') {
              fail('AMX3007', 'A measurement power requires a Number integer-literal exponent', expression.source);
            }
            const exponent = integerExponent(expression.right);
            if (exponent === undefined) fail('AMX3007', 'A dimensional power exponent must be a signed integer literal', expression.right.source);
            const vector = new Map<string, number>();
            for (const [identity, power] of left.vector) {
              const scaled = power * exponent!;
              if (!Number.isSafeInteger(scaled)) fail('AMX3007', 'Measurement dimension exponent is outside the supported range', expression.operatorSource ?? expression.source);
              if (scaled) vector.set(identity, scaled);
            }
            const value = literalMeasurementValue(expression.left);
            if (value === 0 && exponent! < 0) fail('AMX3010', 'Zero measurement cannot be raised to a negative power', expression.operatorSource ?? expression.source);
            if (typeof value === 'number' && !Number.isFinite(Math.pow(value, exponent!))) {
              fail('AMX3010', 'Measurement power result must be finite', expression.operatorSource ?? expression.source);
            }
            return vector.size ? { kind: 'measurement', vector } : named('Number');
          }
          if (left.kind === 'named' && left.name === 'Complex') {
            requireOperatorType(right, named('Number'), expression.right.source);
            return named('Complex');
          }
          requireOperatorType(left, named('Number'), expression.left.source);
          requireOperatorType(right, named('Number'), expression.right.source);
        } else {
          if (left.kind === 'measurement' || right.kind === 'measurement') {
            fail('AMX3007', 'Remainder is not defined for measurements', expression.operatorSource ?? expression.source);
          }
          requireOperatorType(left, named('Number'), expression.left.source);
          requireOperatorType(right, named('Number'), expression.right.source);
        }
        return ['and', 'or', '==', '!=', '>', '>=', '<', '<='].includes(expression.operator) ? named('Boolean') : named('Number');
      }
      case 'unaryExpression': {
        const actual = infer(expression.argument);
        if (expression.operator === '-' && actual.kind === 'measurement') return actual;
        if (expression.operator === '+') {
          if (actual.kind === 'named' && actual.name === 'Complex') return actual;
          return fail('AMX3007', `Expected Complex, got ${format(actual)}`, expression.argument.source);
        }
        if (expression.operator === '-' && actual.kind === 'named' && actual.name === 'Complex') return actual;
        requireOperatorType(actual, named(expression.operator === 'not' ? 'Boolean' : 'Number'), expression.argument.source);
        return named(expression.operator === 'not' ? 'Boolean' : 'Number');
      }
      case 'conditionalExpression': {
        requireType(infer(expression.test), named('Boolean'), expression.test.source);
        const test = expression.test;
        const checkedName = test.type === 'binaryExpression' && ['==', '!='].includes(test.operator)
          ? test.left.type === 'identifier' && test.right.type === 'nullLiteral' ? test.left.name
            : test.right.type === 'identifier' && test.left.type === 'nullLiteral' ? test.right.name : undefined
          : undefined;
        const original = checkedName ? bindings.get(checkedName) : undefined;
        const branch = (value: V02ExpressionNode, narrowed: boolean): CheckedType => {
          if (checkedName && original?.kind === 'nullable' && narrowed) bindings.set(checkedName, original.element);
          try { return infer(value, expected); }
          finally { if (checkedName && original) bindings.set(checkedName, original); }
        };
        const nonNullInConsequent = test.type === 'binaryExpression' && test.operator === '!=';
        const consequent = branch(expression.consequent, nonNullInConsequent);
        const alternate = branch(expression.alternate, !nonNullInConsequent);
        const result = common(consequent, alternate);
        if (!result) fail(consequent.kind === 'measurement' || alternate.kind === 'measurement'
          ? 'AMX3007' : 'AMX3002', 'Conditional branches have incompatible types', expression.source);
        return result!;
      }
      case 'bracedIfExpression': {
        requireType(infer(expression.test), named('Boolean'), expression.test.source);
        const consequent = checkIfExpressionBranch(expression.consequent, expression.consequentSource, expected, expression.source);
        const alternate = checkIfExpressionBranch(expression.alternate, expression.alternateSource, expected, expression.source);
        const result = common(consequent, alternate);
        if (!result) fail(consequent.kind === 'measurement' || alternate.kind === 'measurement'
          ? 'AMX3007' : 'AMX3002', 'Conditional branches have incompatible types', expression.source);
        return result!;
      }
      case 'rangeExpression':
        requireType(infer(expression.start), named('Number'), expression.start.source);
        requireType(infer(expression.end), named('Number'), expression.end.source);
        return list(named('Number'));
      case 'functionCall': {
        const userFunction = functions.get(expression.callee);
        if (userFunction) {
          if (expression.arguments.length !== userFunction.parameters.length) fail('AMX3004', `Invalid arity for '${expression.callee}'`, expression.source);
          expression.arguments.forEach((argument, index) => {
            const target = resolve(userFunction.parameters[index].annotation, userFunction);
            requireType(infer(argument, target), target, argument.source);
          });
          return resolve(userFunction.returnType, userFunction);
        }
        const signature = signatures[expression.callee];
        if (!signature) fail('AMX3004', `Unknown function '${expression.callee}'`, expression.source);
        if (expression.arguments.length < signature.min || expression.arguments.length > signature.args.length) fail('AMX3004', `Invalid arity for '${expression.callee}'`, expression.source);
        if (expression.callee === 'now') return named('DateTime');
        if (expression.callee === 'createDateTime') {
          for (const argument of expression.arguments) {
            requireType(infer(argument), named('Number'), argument.source);
          }
          return named('DateTime');
        }
        if (expression.callee === 'dateDiff') {
          const dateTime = named('DateTime');
          const unit = named('DateTimeUnit');
          requireType(infer(expression.arguments[0], dateTime), dateTime, expression.arguments[0].source);
          requireType(infer(expression.arguments[1], dateTime), dateTime, expression.arguments[1].source);
          requireType(infer(expression.arguments[2]), unit, expression.arguments[2].source);
          return named('Number');
        }
        if (expression.callee === 'addToDateTime' || expression.callee === 'subtractFromDateTime') {
          const dateTime = named('DateTime');
          const unit = named('DateTimeUnit');
          requireType(infer(expression.arguments[0], dateTime), dateTime, expression.arguments[0].source);
          requireType(infer(expression.arguments[1]), named('Number'), expression.arguments[1].source);
          requireType(infer(expression.arguments[2]), unit, expression.arguments[2].source);
          return dateTime;
        }
        if (expression.callee === 'len') {
          if (expression.arguments[0].type === 'listLiteral' && expression.arguments[0].elements.length === 0) {
            return named('Number');
          }
          const value = infer(expression.arguments[0]);
          if (!(value.kind === 'named' && value.name === 'String') && value.kind !== 'list') {
            fail('AMX3002', `len requires a String or list, got ${format(value)}`, expression.arguments[0].source);
          }
          return named('Number');
        }
        if (expression.callee === 'trim' || expression.callee === 'left' || expression.callee === 'right') {
          const value = infer(expression.arguments[0]);
          if (!(value.kind === 'named' && value.name === 'String')) {
            fail('AMX3002', `${expression.callee} requires a String, got ${format(value)}`, expression.arguments[0].source);
          }
          return named('String');
        }
        if (expression.callee === 'format') {
          const value = infer(expression.arguments[0]);
          if (!(value.kind === 'named' && value.name === 'Number') && value.kind !== 'measurement') {
            fail('AMX3002', `format expects a Number or Measurement, got ${format(value)}`, expression.arguments[0].source);
          }
          return named('String');
        }
        if (expression.callee === 'conjugate' || expression.callee === 'arg') {
          const complex = named('Complex');
          requireType(infer(expression.arguments[0]), complex, expression.arguments[0].source);
          return named(expression.callee === 'arg' ? 'Number' : 'Complex');
        }
        if (['sum', 'mean', 'min', 'max'].includes(expression.callee)) {
          const values = infer(expression.arguments[0]);
          if (values.kind !== 'list') return fail('AMX3002', `${expression.callee} requires a Number[] or measurement list`, expression.arguments[0].source);
          if (!(values.element.kind === 'measurement' || values.element.kind === 'named' && values.element.name === 'Number')) {
            fail('AMX3002', `${expression.callee} requires a homogeneous Number or measurement list`, expression.arguments[0].source);
          }
          return values.element;
        }
        const first = infer(expression.arguments[0]);
        if (mathematicalFunctions.has(expression.callee)) {
          if (first.kind === 'named' && first.name === 'Complex' && complexMathematicalFunctions.has(expression.callee)) {
            return named('Complex');
          }
          if (first.kind === 'measurement' && first.vector.size > 0) {
            fail('AMX3007',
              `'${expression.callee}' requires a Number or dimensionless Measurement`,
              expression.arguments[0].source);
          }
          if (!(first.kind === 'named' && first.name === 'Number')
            && !(first.kind === 'measurement' && first.vector.size === 0)) {
            fail('AMX3002',
              `Expected Number or dimensionless Measurement, got ${format(first)}`,
              expression.arguments[0].source);
          }
          return named('Number');
        }
        const numeric = (type: CheckedType): boolean =>
          type.kind === 'named' && type.name === 'Number' || type.kind === 'measurement';
        if (first.kind === 'named' && first.name === 'Complex' && expression.callee === 'abs') return named('Number');
        if (first.kind === 'named' && first.name === 'Complex' && expression.callee === 'sqrt') return named('Complex');
        if (!numeric(first)) fail(containsMeasurement(first) ? 'AMX3007' : 'AMX3002',
          `${expression.callee} requires a Number or measurement`, expression.arguments[0].source);
        if (expression.callee === 'round' && expression.arguments.length > 1) {
          requireType(infer(expression.arguments[1]), named('Number'), expression.arguments[1].source);
        }
        if (expression.callee === 'sqrt' && first.kind === 'measurement') {
          const vector = new Map<string, number>();
          for (const [identity, exponent] of first.vector) {
            if (exponent % 2 !== 0) fail('AMX3007', 'sqrt requires even measurement dimension exponents', expression.source);
            vector.set(identity, exponent / 2);
          }
          const literal = literalMeasurementValue(expression.arguments[0]);
          if (typeof literal === 'number' && literal < 0) {
            fail('AMX3010', 'sqrt of a negative measurement value', expression.source);
          }
          return vector.size ? { kind: 'measurement', vector } : named('Number');
        }
        if (expression.callee === 'pow' && expression.arguments.length > 1) {
          const exponentType = infer(expression.arguments[1]);
          if (first.kind === 'measurement') requireOperatorType(exponentType, named('Number'), expression.arguments[1].source);
          else requireType(exponentType, named('Number'), expression.arguments[1].source);
          if (first.kind === 'measurement') {
            const exponent = integerExponent(expression.arguments[1]);
            if (exponent === undefined) fail('AMX3007', 'A dimensional pow exponent must be a signed integer literal', expression.arguments[1].source);
            const vector = new Map<string, number>();
            for (const [identity, power] of first.vector) {
              const scaled = power * exponent!;
              if (!Number.isSafeInteger(scaled)) fail('AMX3007', 'Measurement dimension exponent is outside the supported range', expression.source);
              if (scaled) vector.set(identity, scaled);
            }
            if (exponent! < 0 && literalMeasurementValue(expression.arguments[0]) === 0) {
              fail('AMX3010', 'Zero measurement cannot be raised to a negative power', expression.source);
            }
            const physicalBase = literalMeasurementValue(expression.arguments[0]);
            if (typeof physicalBase === 'number' && !Number.isFinite(Math.pow(physicalBase, exponent!))) {
              fail('AMX3010', 'Measurement power result must be finite', expression.source);
            }
            return vector.size ? { kind: 'measurement', vector } : named('Number');
          }
        }
        return first;
      }
      case 'qualifiedNativeCall':
        return checkNativeCall(expression);
      case 'matchExpression': {
        const scrutinee = infer(expression.expression);
        if (scrutinee.kind !== 'named' || !['Number', 'String', 'Boolean'].includes(scrutinee.name)) fail('AMX3003', 'Match needs a non-null scalar', expression.expression.source);
        let result: CheckedType | undefined;
        const arms = [...expression.cases.map(arm => ({ ...arm, isCase: true })),
          { expression: expression.defaultExpression, source: expression.defaultSource, isCase: false }]
          .sort((left, right) => (left.source?.line ?? 0) - (right.source?.line ?? 0) || (left.source?.column ?? 0) - (right.source?.column ?? 0));
        for (const arm of arms) {
          if (arm.isCase && 'value' in arm && !equal(infer(arm.value), scrutinee)) fail('AMX3002', 'Match case type differs from scrutinee', arm.source);
          const next = infer(arm.expression, expected);
          const merged = result ? common(result, next) : next;
          if (!merged) fail('AMX3002', 'Match arms have incompatible types', arm.source);
          result = merged;
        }
        return result!;
      }
      case 'forExpression': return checkLoop(expression.variable, expression.iterable, expression.body, expression.source, expected, false);
    }
  }

  function checkLoop(variable: string, iterable: V02ExpressionNode, body: StatementNode[], source?: SourceLocation, expected?: CheckedType, statementForm = true): CheckedType {
    if (variable === 'an') fail('AMX3005', "The 'an' namespace is reserved and cannot be used as a loop binding", source);
    const target = infer(iterable);
    if (target.kind !== 'list') fail(target.kind === 'measurement' ? 'AMX3007' : 'AMX3003',
      'For loop needs a list or range', iterable.source ?? source);
    const prior = bindings.get(variable);
    const existing = new Set(bindings.keys());
    bindings.set(variable, (target as { kind: 'list'; element: CheckedType }).element);
    let returned: CheckedType | undefined;
    const previousMutationPermission = allowListMutation;
    allowListMutation = statementForm;
    loopDepth++;
    try {
      for (const statement of body) {
        if (statement.type === 'returnStatement') returned = infer(statement.expression, expected?.kind === 'list' ? expected.element : undefined);
        else checkStatement(statement);
      }
    } finally {
      loopDepth--;
      allowListMutation = previousMutationPermission;
      for (const name of bindings.keys()) if (!existing.has(name)) bindings.delete(name);
      if (prior) bindings.set(variable, prior);
      else bindings.delete(variable);
    }
    return list(returned ?? named('Number'));
  }

  function checkBranchScope(statements: StatementNode[], check: () => void): void {
    const original = bindings;
    bindings = new Map(original);
    try {
      for (const statement of statements) checkStatement(statement);
      check();
    } finally {
      bindings = original;
    }
  }

  function checkIfExpressionBranch(
    statements: StatementNode[],
    closingSource: SourceLocation | undefined,
    expected: CheckedType | undefined,
    expressionSource: SourceLocation | undefined
  ): CheckedType {
    let result: CheckedType | undefined;
    let hasFallthrough = true;
    const collect = (type: CheckedType, source?: SourceLocation): void => {
      if (!result) result = type;
      else {
        const merged = common(result, type);
        if (!merged) fail('AMX3002', 'Conditional branches have incompatible types', expressionSource ?? source);
        result = merged;
      }
    };
    const walk = (body: StatementNode[]): boolean => {
      let terminates = false;
      const original = bindings;
      bindings = new Map(original);
      try {
        for (const statement of body) {
          if (statement.type === 'returnStatement') {
            collect(infer(statement.expression, expected), statement.source);
            terminates = true;
          } else if (statement.type === 'bracedIfStatement') {
            requireType(infer(statement.test), named('Boolean'), statement.test.source);
            const consequentReturns = walk(statement.consequent);
            const alternateReturns = statement.alternate ? walk(statement.alternate) : false;
            if (consequentReturns && alternateReturns) terminates = true;
          } else {
            checkStatement(statement);
          }
        }
      } finally {
        bindings = original;
      }
      return terminates;
    };
    hasFallthrough = !walk(statements);
    if (hasFallthrough || !result) fail('AMX3021', 'Every possible path in an if expression must return a value', closingSource ?? expressionSource);
    return result!;
  }

  function checkFunctionSequence(statements: StatementNode[], returnType: CheckedType): boolean {
    let canFallThrough = true;
    for (const statement of statements) {
      const statementCanFallThrough = checkFunctionStatement(statement, returnType);
      if (canFallThrough) canFallThrough = statementCanFallThrough;
    }
    return canFallThrough;
  }

  function checkFunctionScopedSequence(statements: StatementNode[], returnType: CheckedType): boolean {
    const original = bindings;
    bindings = new Map(original);
    try {
      return checkFunctionSequence(statements, returnType);
    } finally {
      bindings = original;
    }
  }

  function checkFunctionStatement(statement: StatementNode, returnType: CheckedType): boolean {
    switch (statement.type) {
      case 'returnStatement': {
        const actual = infer(statement.expression, returnType);
        requireType(actual, returnType, statement.expression.source ?? statement.source);
        return false;
      }
      case 'bracedIfStatement': {
        requireType(infer(statement.test), named('Boolean'), statement.test.source);
        const consequentCanFallThrough = checkFunctionScopedSequence(statement.consequent, returnType);
        if (!statement.alternate) return true;
        const alternateCanFallThrough = checkFunctionScopedSequence(statement.alternate, returnType);
        return consequentCanFallThrough || alternateCanFallThrough;
      }
      case 'forStatement': {
        const iterable = infer(statement.iterable);
        if (iterable.kind !== 'list') fail(iterable.kind === 'measurement' ? 'AMX3007' : 'AMX3003',
          'For loop needs a list or range', statement.iterable.source ?? statement.source);
        const original = bindings;
        bindings = new Map(original);
        bindings.set(statement.variable, (iterable as { kind: 'list'; element: CheckedType }).element);
        try {
          checkFunctionSequence(statement.body, returnType);
        } finally {
          bindings = original;
        }
        return true;
      }
      default:
        checkStatement(statement);
        return true;
    }
  }

  function checkDefault(expression: V02ExpressionNode, target: CheckedType): void {
    if (expression.type === 'listLiteral') {
      for (const item of expression.elements) checkDefault(item, target.kind === 'list' ? target.element : target);
    } else if (expression.type === 'recordConstructor') {
      for (const field of expression.fields) {
        const declaration = types.get(expression.name);
        const declared = declaration?.fields.find(item => item.name === field.name);
        if (declared) checkDefault(field.expression, resolve(declared.annotation, declared));
      }
    } else if (!(expression.type === 'unaryExpression' && expression.operator === '-'
      && (expression.argument.type === 'numberLiteral'
        || expression.argument.type === 'measurementAttachment' && expression.argument.value.type === 'numberLiteral'))
      && !['numberLiteral', 'stringLiteral', 'booleanLiteral', 'nullLiteral'].includes(expression.type)
      && !(expression.type === 'measurementAttachment' && expression.value.type === 'numberLiteral')) {
      fail('AMX3005', 'Record default must be a literal', expression.source);
    }
    requireType(infer(expression, target), target, expression.source);
  }

  function checkViewName(name: string, source?: SourceLocation, exported = false): void {
    if (loopDepth > 0) fail('AMX3005', 'Visualizations may only be declared at module top level', source);
    if (exported) fail('AMX3005', 'Visualizations cannot be exported', source);
    if (primitives.has(name) || stdlibNames.has(name) || types.has(name) || functions.has(name) || bindings.has(name) || views.has(name)) {
      fail('AMX3005', `Visualization '${name}' conflicts with another declaration`, source);
    }
    if (context?.isEntryModule === false) fail('AMX3005', 'Visualizations may only be declared in the entry module', source);
  }

  function optionsOf<T extends VisualizationOptionNode['type']>(
    view: TableDeclarationNode | ChartDeclarationNode,
    type: T
  ): Extract<VisualizationOptionNode, { type: T }>[] {
    return view.options.filter((option): option is Extract<VisualizationOptionNode, { type: T }> => option.type === type);
  }

  function oneOption<T extends VisualizationOptionNode['type']>(
    view: TableDeclarationNode | ChartDeclarationNode,
    type: T,
    description: string,
    required: boolean
  ): Extract<VisualizationOptionNode, { type: T }> | undefined {
    const found = optionsOf(view, type);
    if (found.length > 1) fail('AMX3005', `Repeated ${description} option`, found[1].source);
    if (required && found.length === 0) fail('AMX3003', `Missing ${description} option`, view.source);
    return found[0];
  }

  function viewListElement(name: string, source?: SourceLocation): { kind: 'records'; name: string } | { kind: 'numbers' } {
    const valueType = bindings.get(name);
    if (!valueType) return fail('AMX3001', `Unknown visualization binding '${name}'`, source);
    if (valueType.kind !== 'list') return fail('AMX3002', `Visualization binding '${name}' must be a list`, source);
    const element = valueType.element;
    if ((element.kind === 'named' && element.name === 'Number')
      || element.kind === 'measurement'
      || (element.kind === 'nullable' && (element.element.kind === 'measurement'
        || element.element.kind === 'named' && element.element.name === 'Number'))) return { kind: 'numbers' };
    if (element.kind === 'named' && types.has(element.name)) return { kind: 'records', name: element.name };
    return fail('AMX3002', `Unsupported visualization list element type '${format(element)}'`, source);
  }

  function viewField(recordName: string, fieldName: string, source?: SourceLocation): CheckedType {
    const declaration = types.get(recordName)!;
    const field = declaration.fields.find(item => item.name === fieldName);
    if (!field) fail('AMX3001', `Unknown field '${fieldName}' on '${recordName}'`, source);
    return resolve(field!.annotation, field);
  }

  function isScalar(type: CheckedType): boolean {
    if (type.kind === 'named') return primitives.has(type.name) || type.name === 'Complex';
    if (type.kind === 'measurement') return true;
    return type.kind === 'nullable' && (type.element.kind === 'measurement'
      || type.element.kind === 'named' && (primitives.has(type.element.name) || type.element.name === 'Complex'));
  }

  function isNumber(type: CheckedType): boolean {
    return (type.kind === 'named' && type.name === 'Number')
      || type.kind === 'measurement'
      || (type.kind === 'nullable' && (type.element.kind === 'measurement'
        || type.element.kind === 'named' && type.element.name === 'Number'));
  }

  function isCategory(type: CheckedType): boolean {
    return type.kind === 'named' && primitives.has(type.name);
  }

  function chartFieldOption(view: ChartDeclarationNode, role: ChartFieldOptionNode['role'], required: boolean): ChartFieldOptionNode | undefined {
    const found = optionsOf(view, 'chartFieldOption').filter(option => option.role === role);
    if (found.length > 1) fail('AMX3005', `Repeated '${role}' option`, found[1].source);
    if (required && found.length === 0) fail('AMX3003', `Missing '${role}' option`, view.source);
    return found[0];
  }

  function checkTable(view: TableDeclarationNode): void {
    checkViewName(view.name, view.source, view.exported);
    oneOption(view, 'viewTitleOption', 'title', true);
    const columns = optionsOf(view, 'tableColumnOption');
    if (columns.length === 0) fail('AMX3003', 'Table requires at least one column', view.source);
    const allowed = new Set<VisualizationOptionNode['type']>(['viewTitleOption', 'tableColumnOption']);
    const unsupported = view.options.find(option => !allowed.has(option.type));
    if (unsupported) fail('AMX3003', 'Option is not valid for a table', unsupported.source);
    const input = viewListElement(view.binding, view.bindingSource);
    if (input.kind !== 'records') return fail('AMX3002', 'Tables require a list of records', view.bindingSource);
    const fields = new Set<string>();
    for (const column of columns) {
      if (fields.has(column.field)) fail('AMX3005', `Repeated table field '${column.field}'`, column.fieldSource);
      fields.add(column.field);
      const fieldType = viewField(input.name, column.field, column.fieldSource);
      if (!isScalar(fieldType)) fail('AMX3002', `Table column '${column.field}' must have a scalar field type`, column.fieldSource);
    }
    views.set(view.name, view);
  }

  function checkChart(view: ChartDeclarationNode): void {
    checkViewName(view.name, view.source, view.exported);
    oneOption(view, 'viewTitleOption', 'title', true);
    oneOption(view, 'viewDescriptionOption', 'description', true);
    const showTable = oneOption(view, 'chartShowTableOption', "'showTable'", false);
    const allowed: Set<VisualizationOptionNode['type']> = new Set(['viewTitleOption', 'viewDescriptionOption', 'chartFieldOption', 'chartSeriesOption', 'chartShowTableOption']);
    const unsupported = view.options.find(option => !allowed.has(option.type));
    if (unsupported) fail('AMX3003', 'Option is not valid for a chart', unsupported.source);
    if (showTable) {
      const actual = infer(showTable.expression);
      if (!equal(actual, named('Boolean'))) fail('AMX3002', `Expected Boolean, got ${format(actual)}`, showTable.expression.source);
    }
    const input = viewListElement(view.binding, view.bindingSource);
    const fields = optionsOf(view, 'chartFieldOption');
    const series = optionsOf(view, 'chartSeriesOption');
    const seenRoles = new Set<string>();
    for (const field of fields) {
      if (seenRoles.has(field.role)) fail('AMX3005', `Repeated '${field.role}' option`, field.source);
      seenRoles.add(field.role);
    }

    if (input.kind === 'numbers') {
      if (view.kind === 'scatter') fail('AMX3002', 'Scatter charts require a list of records', view.bindingSource);
      if (fields.some(field => field.role !== 'labels')) fail('AMX3003', `Field options are not valid for ${view.kind} charts with scalar-list data`, fields.find(field => field.role !== 'labels')?.source);
      if (series.length !== 1 || series[0].field) fail('AMX3003', `${view.kind} charts with Number[] data require exactly one scalar series label`, series[1]?.source ?? view.source);
      const labels = chartFieldOption(view, 'labels', false);
      if (labels) {
        const labelType = bindings.get(labels.field);
        if (!labelType) fail('AMX3001', `Unknown labels binding '${labels.field}'`, labels.fieldSource);
        if (labelType!.kind !== 'list' || labelType!.element.kind !== 'named' || labelType!.element.name !== 'String') {
          fail('AMX3002', 'Chart labels must bind a String[] value', labels.fieldSource);
        }
      }
      views.set(view.name, view);
      return;
    }

    if (view.kind === 'scatter') {
      const x = chartFieldOption(view, 'x', true)!;
      const y = chartFieldOption(view, 'y', true)!;
      const group = chartFieldOption(view, 'group', false);
      if (fields.some(field => field.role === 'category' || field.role === 'labels')) fail('AMX3003', 'Scatter charts do not accept category or labels', fields.find(field => field.role === 'category' || field.role === 'labels')?.source);
      if (series.length) fail('AMX3003', 'Scatter charts do not accept series options', series[0].source);
      for (const axis of [x, y]) if (!isNumber(viewField(input.name, axis.field, axis.fieldSource))) fail('AMX3002', `Scatter axis '${axis.role}' must bind a Number field`, axis.fieldSource);
      if (group && viewField(input.name, group.field, group.fieldSource).kind !== 'named') fail('AMX3002', 'Scatter group must bind a non-null String field', group.fieldSource);
      if (group && !equal(viewField(input.name, group.field, group.fieldSource), named('String'))) fail('AMX3002', 'Scatter group must bind a non-null String field', group.fieldSource);
      views.set(view.name, view);
      return;
    }

    const requiredRole = view.kind === 'line' ? 'x' : 'category';
    const forbidden = fields.find(field => field.role !== requiredRole);
    if (forbidden) fail('AMX3003', `Option '${forbidden.role}' is not valid for ${view.kind} charts`, forbidden.source);
    if (input.kind === 'records') {
      const role = chartFieldOption(view, requiredRole, true)!;
      const roleType = viewField(input.name, role.field, role.fieldSource);
      if (view.kind === 'line') {
        if (!(isNumber(roleType) || equal(roleType, named('DateTime')))) fail('AMX3002', 'Line chart x must bind a Number, measurement, or DateTime field', role.fieldSource);
      } else if (!isCategory(roleType)) {
        fail('AMX3002', 'Bar/column category must bind a non-null scalar field', role.fieldSource);
      }
      if (series.length === 0 || series.some(item => !item.field)) fail('AMX3003', `${view.kind} charts with record data require field series`, view.source);
      const seenSeries = new Set<string>();
      for (const item of series) {
        if (seenSeries.has(item.field!)) fail('AMX3005', `Repeated chart series field '${item.field}'`, item.fieldSource);
        seenSeries.add(item.field!);
        if (!isNumber(viewField(input.name, item.field!, item.fieldSource))) fail('AMX3002', 'Chart series must bind a Number field', item.fieldSource);
      }
      views.set(view.name, view);
      return;
    }
    fail('AMX3003', `Unsupported ${view.kind} chart data shape`, view.bindingSource);
  }

  function checkDiagram(diagram: DiagramDeclarationNode): void {
    if (hasName(diagram.name)) fail('AMX3005', `Duplicate declaration '${diagram.name}'`, diagram.nameSource ?? diagram.source);
    diagramNames.add(diagram.name);
    diagramCount++;
    if (diagramCount > 16) {
      fail('AMXD012', 'A single report can have up to 16 diagrams maximum.', diagram.source);
    }

    const diagramProperties = new Map<string, DiagramPropertyNode>();
    const diagramPropertyNames = new Set(['title', 'description', 'width', 'height']);
    for (const property of diagram.properties) {
      if (!diagramPropertyNames.has(property.name)) fail('AMXD002', 'Unknown diagram property', property.nameSource ?? property.source);
      if (diagramProperties.has(property.name)) fail('AMX3005', `Repeated diagram property '${property.name}'`, property.nameSource ?? property.source);
      diagramProperties.set(property.name, property);
    }
    const requiredDiagramProperty = (name: string): DiagramPropertyNode => {
      const property = diagramProperties.get(name);
      if (!property) fail('AMXD001', `Missing required field: ${name}`, diagram.source);
      return property!;
    };
    const title = requiredDiagramProperty('title');
    const description = requiredDiagramProperty('description');
    const width = requiredDiagramProperty('width');
    const height = requiredDiagramProperty('height');
    if (title.expression.type !== 'stringLiteral') {
      requireType(infer(title.expression), named('String'), title.valueSource ?? title.source);
      return fail('AMXD001', 'Missing required field: title', diagram.source);
    }
    if (description.expression.type !== 'stringLiteral') {
      requireType(infer(description.expression), named('String'), description.valueSource ?? description.source);
      return fail('AMXD001', 'Missing required field: description', diagram.source);
    }
    if (!title.expression.value.trim()) fail('AMXD001', 'Missing required field: title', diagram.source);
    if (!description.expression.value.trim()) fail('AMXD001', 'Missing required field: description', diagram.source);
    requireType(infer(width.expression), named('Number'), width.valueSource ?? width.source);
    requireType(infer(height.expression), named('Number'), height.valueSource ?? height.source);

    if (diagram.times.length === 0) fail('AMXD001', 'Missing required field: time', diagram.source);
    if (diagram.times.length > 1) {
      fail('AMX3005', 'Repeated diagram time declaration', diagram.times[1].source ?? diagram.source);
    }
    const time = diagram.times[0];
    requireType(infer(time.from), named('Number'), time.fromSource ?? time.source);
    requireType(infer(time.to), named('Number'), time.toSource ?? time.source);
    requireType(infer(time.duration), named('Number'), time.durationSource ?? time.source);

    const outerBindings = bindings;
    const localBindings = new Map(bindings);
    localBindings.set(time.name, named('Number'));
    bindings = localBindings;
    try {
      function checkDiagramContent(content: DiagramContentNode[]): void {
        for (const node of content) {
          if (node.type === 'diagramElement') {
            checkDiagramElement(node);
            continue;
          }
          if (node.type === 'diagramForBlock') {
            if (node.variable === time.name) {
              fail('AMXD6001', `Variable [${time.name}] is already used to control the diagrams timeline. Use a different variable name.`,
                node.variableSource ?? node.source);
            }
            if (expressionReferencesIdentifier(node.iterable, time.name)) {
              fail('AMXD6001', `Variable [${time.name}] is already used to control the diagrams timeline. Use a different variable name.`,
                identifierSource(node.iterable, time.name) ?? node.iterableSource ?? node.source);
            }
            const iterable = infer(node.iterable);
            if (iterable.kind !== 'list') {
              fail(iterable.kind === 'measurement' ? 'AMX3007' : 'AMX3003', 'For loop needs a list or range', node.iterableSource ?? node.source);
            }
            const outerBindings = bindings;
            bindings = new Map(outerBindings);
            bindings.set(node.variable, (iterable as { kind: 'list'; element: CheckedType }).element);
            try {
              checkDiagramContent(node.content);
            } finally {
              bindings = outerBindings;
            }
            continue;
          }
          if (expressionReferencesIdentifier(node.test, time.name)) {
            fail('AMXD6001', `Variable [${time.name}] is already used to control the diagrams timeline. Use a different variable name.`,
              identifierSource(node.test, time.name) ?? node.testSource ?? node.source);
          }
          requireType(infer(node.test), named('Boolean'), node.testSource ?? node.source);
          checkDiagramContent(node.consequent);
          if (node.alternate) checkDiagramContent(node.alternate);
        }
      }

      function checkDiagramElement(element: DiagramElementNode): void {
        diagramElementCount++;
        if (diagramElementCount > 512) {
          fail('AMXD013', 'A single report can have up to 512 elements maximum.', element.source);
        }
        if (hasName(element.name)) fail('AMX3005', `Duplicate declaration '${element.name}'`, element.nameSource ?? element.source);
        diagramElementNames.add(element.name);
        const requirements: Record<string, { required: string[]; optional: string[]; numberProperties: string[]; stringProperties: string[] }> = {
          line: { required: ['x1', 'y1', 'x2', 'y2', 'stroke', 'lineWidth'], optional: ['arrow'], numberProperties: ['x1', 'y1', 'x2', 'y2'], stringProperties: [] },
          rectangle: { required: ['x', 'y', 'width', 'height', 'stroke', 'lineWidth'], optional: ['fill'], numberProperties: ['x', 'y', 'width', 'height'], stringProperties: [] },
          circle: { required: ['cx', 'cy', 'r', 'stroke', 'lineWidth'], optional: ['fill'], numberProperties: ['cx', 'cy', 'r'], stringProperties: [] },
          text: { required: ['x', 'y', 'value', 'fill'], optional: [], numberProperties: ['x', 'y'], stringProperties: ['value'] }
        };
        const requirement = requirements[element.primitive];
        if (!requirement) fail('AMXD002', 'Unknown diagram property', element.source);
        const allowed = new Set([...requirement.required, ...requirement.optional]);
        const elementProperties = new Map<string, DiagramPropertyNode>();
        for (const property of element.properties) {
          if (!allowed.has(property.name)) fail('AMXD002', 'Unknown diagram property', property.nameSource ?? property.source);
          if (elementProperties.has(property.name)) fail('AMX3005', `Repeated diagram property '${property.name}'`, property.nameSource ?? property.source);
          elementProperties.set(property.name, property);
        }
        for (const name of requirement.required) {
          if (!elementProperties.has(name)) fail('AMXD001', `Missing required field: ${name}`, element.source);
        }
        for (const property of element.properties) {
          if ((property.name === 'stroke' || property.name === 'fill' || property.name === 'lineWidth' || property.name === 'arrow')
            && expressionReferencesIdentifier(property.expression, time.name)) {
            fail('AMXD006', 'Inconsistent time style', property.valueSource ?? property.source);
          }
          if (requirement.numberProperties.includes(property.name)) {
            requireType(infer(property.expression), named('Number'), property.valueSource ?? property.source);
          } else if (requirement.stringProperties.includes(property.name)) {
            requireType(infer(property.expression), named('String'), property.valueSource ?? property.source);
          } else if (property.name === 'stroke' || property.name === 'fill') {
            if (property.expression.type !== 'stringLiteral'
              || !(property.expression.value === 'none' || /^#[0-9a-fA-F]{6}$/.test(property.expression.value))) {
              fail('AMXD015', 'Invalid diagram style specified', property.valueSource ?? property.source);
            }
          } else if (property.name === 'lineWidth') {
            if (property.expression.type !== 'numberLiteral' || !Number.isFinite(property.expression.value) || property.expression.value <= 0) {
              fail('AMXD015', 'Invalid diagram style specified', property.valueSource ?? property.source);
            }
          } else if (property.name === 'arrow') {
            if (property.expression.type !== 'stringLiteral'
              || !['none', 'start', 'end', 'both'].includes(property.expression.value)) {
              fail('AMXD007', 'Unsupported arrow literal', property.valueSource ?? property.source);
            }
          }
        }
      }
      checkDiagramContent(diagram.content);
    } finally {
      bindings = outerBindings;
    }
  }

  function checkStatement(statement: StatementNode): void {
    if ('name' in statement && statement.name === 'an') {
      const source = 'nameSource' in statement ? statement.nameSource : statement.source;
      fail('AMX3005', "The 'an' namespace is reserved and cannot be declared", source);
    }
    if (statement.type === 'importDeclaration' || statement.type === 'exportNamesDeclaration') {
      const reserved = statement.names.find(item => item.name === 'an');
      if (reserved) fail('AMX3005', "The 'an' namespace is reserved and cannot be imported or re-exported", reserved.source ?? statement.source);
    }
    switch (statement.type) {
      case 'importDeclaration':
        return;
      case 'exportNamesDeclaration':
        reExport(statement);
        return;
      case 'dimensionDeclaration':
        checkDimension(statement);
        return;
      case 'unitDeclaration':
        checkUnit(statement);
        return;
      case 'inputDeclaration': {
        if (hasName(statement.name)) {
          fail('AMX3005', `Input '${statement.name}' collides with another declaration`, statement.source);
        }
        bindings.set(statement.name, resolve(statement.annotation));
        if (statement.source) bindingSources.set(statement.name, statement.source);
        immutableNames.add(statement.name);
        inputNames.add(statement.name);
        return;
      }
      case 'typeDeclaration': {
        if (hasName(statement.name)) fail('AMX3005', `Duplicate type '${statement.name}'`, statement.source);
        setDeclaringRegistry(statement, moduleRegistry);
        const declaredFields = statement.declaredFields ?? statement.fields;
        statement.declaredFields = declaredFields;
        const inheritedFields: RecordFieldNode[] = [];
        const inheritedPositions = new Map<string, number>();
        const inheritedParents = new Map<string, { name: string; field: RecordFieldNode }>();
        for (const parent of statement.parents ?? []) {
          const parentDeclaration = types.get(parent.name);
          if (!parentDeclaration) return fail('AMX3001', `Unknown type '${parent.name}'`, parent.source);
          for (const field of parentDeclaration.fields) {
            const previous = inheritedParents.get(field.name);
            if (previous && !declaredFields.some(candidate => candidate.name === field.name && candidate.override)) {
              fail('AMX3011', `Parent ${previous.name} and Parent ${parent.name} have the same property: '${field.name}'`, field.source, previous.field.source);
            }
            if (!previous) inheritedParents.set(field.name, { name: parent.name, field });
            if (!inheritedPositions.has(field.name)) {
              inheritedPositions.set(field.name, inheritedFields.length);
              inheritedFields.push(field);
            }
          }
        }
        const fields = new Set<string>();
        for (const field of declaredFields) {
          if (fields.has(field.name)) fail('AMX3005', `Duplicate field '${field.name}'`, field.source);
          fields.add(field.name);
          const inherited = inheritedParents.get(field.name);
          if (inherited && !field.override) {
            fail('AMX3012', `This type declared '${field.name}' which is also declared by "${inherited.name}", use the override keyword to declare this property.`, field.source, inherited.field.source);
          }
          if (!inherited && field.override) {
            fail('AMX3013', `No inherited type includes "${field.name}", override is not necessary`, field.source);
          }
          setDeclaringRegistry(field, moduleRegistry);
          const target = resolve(field.annotation, field);
          if (field.optional && !field.defaultExpression && target.kind !== 'nullable') fail('AMX3005', `Optional field '${field.name}' needs a nullable type or default`, field.source);
        }
        const effectiveFields = [...inheritedFields];
        for (const field of declaredFields) {
          const inheritedPosition = inheritedPositions.get(field.name);
          if (inheritedPosition === undefined) {
            effectiveFields.push(field);
          } else {
            effectiveFields[inheritedPosition] = field;
          }
        }
        statement.fields = effectiveFields;
        types.set(statement.name, statement);
        for (const field of declaredFields) if (field.defaultExpression) checkDefault(field.defaultExpression, resolve(field.annotation, field));
        if (statement.exported) exportedTypes.set(statement.name, statement);
        return;
      }
      case 'enumDeclaration': {
        if (hasName(statement.name)) fail('AMX3005', `Duplicate declaration '${statement.name}'`, statement.nameSource ?? statement.source);
        if (statement.members.length === 0) {
          fail('AMX3015', 'Enums need at least one value', statement.closingSource ?? statement.source);
        }
        const memberNames = new Set<string>();
        for (const member of statement.members) {
          if (memberNames.has(member.name)) fail('AMX3016', 'Enum members names have to be unique', member.nameSource ?? statement.source);
          memberNames.add(member.name);
        }
        const hasExplicitValue = statement.members.some(member => member.value !== undefined);
        if (!hasExplicitValue) {
          statement.resolvedValues = statement.members.map((_, index) => index + 1);
        } else {
          const missing = statement.members.find(member => member.value === undefined);
          if (missing) fail('AMX3019', 'All members should have explicitly assigned values', missing.nameSource ?? statement.source);
          const values: Array<string | number> = [];
          let valueType: 'Number' | 'String' | undefined;
          for (const member of statement.members) {
            const value = member.value!;
            let literal: string | number;
            let literalType: 'Number' | 'String';
            if (value.type === 'numberLiteral') {
              literal = value.value;
              literalType = 'Number';
            } else if (value.type === 'stringLiteral') {
              literal = value.value;
              literalType = 'String';
            } else {
              return fail('AMX3020', 'Only constant values can be assigned to enum members', member.valueSource ?? value.source ?? member.nameSource ?? statement.source);
            }
            if (valueType && valueType !== literalType) {
              fail('AMX3018', 'Enum members should all have the same value types, all Number or String', member.valueSource ?? value.source ?? member.nameSource ?? statement.source);
            }
            valueType = literalType;
            if (values.includes(literal)) {
              fail('AMX3017', 'All enum members must have unique values', member.valueSource ?? value.source ?? member.nameSource ?? statement.source);
            }
            values.push(literal);
          }
          statement.resolvedValues = values;
        }
        enums.set(statement.name, statement);
        if (statement.exported) exportedEnums.set(statement.name, statement);
        return;
      }
      case 'functionDeclaration': {
        if (hasName(statement.name)) fail('AMX3005', `Duplicate declaration '${statement.name}'`, statement.source);
        if (stdlibNames.has(statement.name)) fail('AMX3005', `Function '${statement.name}' cannot shadow a standard-library function`, statement.source);
        setDeclaringRegistry(statement, moduleRegistry);
        const paramNames = new Set<string>();
        const paramScope = new Map<string, CheckedType>();
        for (const parameter of statement.parameters) {
          if (parameter.name === 'an') fail('AMX3005', "The 'an' namespace is reserved and cannot be used as a parameter", parameter.source);
          if (paramNames.has(parameter.name)) fail('AMX3005', `Duplicate parameter '${parameter.name}'`, parameter.source);
          paramNames.add(parameter.name);
          paramScope.set(parameter.name, resolve(parameter.annotation));
        }
        const returnType = resolve(statement.returnType);
        const outerBindings = bindings;
        bindings = paramScope;
        try {
          if (statement.body.kind === 'expression') {
            if (bodyContainsForExpression(statement.body.expression)) fail('AMX3003', 'Function bodies cannot contain a for expression', statement.body.expression.source ?? statement.source);
            const actual = infer(statement.body.expression, returnType);
            requireType(actual, returnType, statement.body.expression.source ?? statement.source);
          } else {
            if (bodyContainsForStatements(statement.body.statements)) {
              fail('AMX3003', 'Function bodies cannot contain a for expression', statement.body.source ?? statement.source);
            }
            if (checkFunctionSequence(statement.body.statements, returnType)) {
              fail('AMXF4001', 'Missing return value from function', statement.body.closingSource);
            }
          }
        } finally {
          bindings = outerBindings;
        }
        functions.set(statement.name, statement);
        if (statement.exported) exportedFunctions.set(statement.name, statement);
        return;
      }
      case 'variableDeclaration': {
        if (typescriptOutputNames.has(statement.name)) fail('AMX3005', `Binding '${statement.name}' collides with a prior TypeScript output`, statement.source);
        if (types.has(statement.name) || enums.has(statement.name) || functions.has(statement.name) || views.has(statement.name) || dimensions.has(statement.name) || units.has(statement.name)) fail('AMX3005', `Binding '${statement.name}' conflicts with another declaration`, statement.source);
        if (inputNames.has(statement.name)) fail('AMX3005', `Binding '${statement.name}' conflicts with an input`, statement.source);
        if (immutableNames.has(statement.name)) moduleError('AMX5002', `Cannot redeclare imported binding '${statement.name}'`, statement.source, file);
        const langiumDeclaration = statement.source
          ? langiumDeclarations.get(`${statement.source.line}:${statement.name}`)
          : undefined;
        const validationIssue = langiumDeclaration
          ? amxTypir.validateNode(langiumDeclaration, amxInferenceContext())[0]
          : undefined;
        if (validationIssue) fail(validationIssue.code, validationIssue.message, statement.expression.source ?? statement.source);
        const target = statement.annotation ? resolve(statement.annotation) : bindings.get(statement.name);
        const actual = infer(statement.expression, target);
        if (!target && actual.kind === 'null') fail('AMX3002', 'Null needs a nullable type annotation', statement.expression.source);
        if (target) requireType(actual, target, statement.expression.source ?? statement.source);
        const finalType = target ?? actual;
        if (containsUnstorableNativeValue(finalType) && finalType.kind !== 'named') {
          fail('AMX3005', 'Internal native API values cannot be stored in a list or record', statement.expression.source);
        }
        if (statement.exported && containsInternalNativeValue(finalType)) {
          fail('AMX3005', 'Internal native API values cannot be exported', statement.source);
        }
        bindings.set(statement.name, finalType);
        if (statement.source) bindingSources.set(statement.name, statement.source);
        if (statement.exported) exportedBindings.set(statement.name, finalType);
        return;
      }
      case 'assignmentStatement': case 'compoundAssignmentStatement': {
        if (typescriptConstNames.has(statement.name)) fail('AMX3005', `Cannot assign to immutable TypeScript const '${statement.name}'`, statement.source);
        if (views.has(statement.name)) fail('AMX3005', `Cannot assign to immutable visualization '${statement.name}'`, statement.source);
        if (inputNames.has(statement.name)) fail('AMX3005', `Cannot assign to immutable input '${statement.name}'`, statement.source);
        if (immutableNames.has(statement.name)) moduleError('AMX5002', `Cannot assign to imported binding '${statement.name}'`, statement.source, file);
        const target = bindings.get(statement.name);
        if (!target) fail('AMX3001', `Unknown identifier '${statement.name}'`, statement.source);
        if (statement.type === 'compoundAssignmentStatement') requireType(target!, named('Number'), statement.source);
        requireType(infer(statement.expression, target), target!, statement.expression.source ?? statement.source);
        return;
      }
      case 'addStatement': case 'removeStatement': {
        if (!allowListMutation) fail('AMX3003', 'List mutations are not allowed in expression-form loops', statement.source);
        const target = bindings.get(statement.name);
        if (!target) return fail('AMX3001', `Unknown identifier '${statement.name}'`, statement.targetSource ?? statement.source);
        if (target.kind !== 'list') return fail('AMX3002', `Mutation target '${statement.name}' must be a list`, statement.targetSource ?? statement.source);
        if (statement.type === 'addStatement') {
          requireType(infer(statement.value, target.element), target.element, statement.value.source ?? statement.source);
          if (statement.index) {
            requireType(infer(statement.index), named('Number'), statement.index.source);
            const index = constantValue(statement.index);
            if (typeof index === 'number' && (!Number.isInteger(index) || index < 1)) {
              fail('AMX3009', `Insertion position ${index} must be a positive integer`, statement.index.source);
            }
          }
        } else {
          requireType(infer(statement.count), named('Number'), statement.count.source);
          const count = constantValue(statement.count);
          if (typeof count === 'number' && (!Number.isInteger(count) || count < 1)) {
            fail('AMX3009', `Removal count ${count} must be a positive integer`, statement.count.source);
          }
          if (statement.index) {
            requireType(infer(statement.index), named('Number'), statement.index.source);
            const index = constantValue(statement.index);
            if (typeof index === 'number' && (!Number.isInteger(index) || index < 1)) {
              fail('AMX3009', `Removal position ${index} must be a positive integer`, statement.index.source);
            }
          }
        }
        return;
      }
      case 'tableDeclaration': checkTable(statement); return;
      case 'chartDeclaration': checkChart(statement); return;
      case 'diagramDeclaration': checkDiagram(statement); return;
      case 'showStatement':
        if (loopDepth > 0) fail('AMX3005', 'Show statements may only occur at module top level', statement.source);
        if (context?.isEntryModule === false) fail('AMX3005', 'Show statements may only occur in the entry module', statement.source);
        if (!views.has(statement.name)) fail('AMX3001', `Unknown or not-yet-declared visualization '${statement.name}'`, statement.nameSource ?? statement.source);
        return;
      case 'forStatement': checkLoop(statement.variable, statement.iterable, statement.body, statement.source, undefined, true); return;
      case 'bracedIfStatement': {
        requireType(infer(statement.test), named('Boolean'), statement.test.source);
        checkBranchScope(statement.consequent, () => {});
        if (statement.alternate) checkBranchScope(statement.alternate, () => {});
        return;
      }
      case 'returnStatement':
        if (loopDepth > 0) infer(statement.expression);
        else fail('AMX3003', 'Return outside expression loop', statement.source);
    }
  }

  function checkInheritanceCycles(): void {
    const declarations = doc.nodes.flatMap(node => node.type === 'executableCodeBlock' ? node.statements : [])
      .filter((statement): statement is TypeDeclarationNode => statement.type === 'typeDeclaration');
    const declarationsByName = new Map<string, TypeDeclarationNode>();
    const duplicateNames = new Set<string>();
    for (const declaration of declarations) {
      if (declarationsByName.has(declaration.name)) duplicateNames.add(declaration.name);
      else declarationsByName.set(declaration.name, declaration);
    }
    for (const name of duplicateNames) declarationsByName.delete(name);

    const states = new Map<string, 'visiting' | 'visited'>();
    const visit = (declaration: TypeDeclarationNode): void => {
      states.set(declaration.name, 'visiting');
      for (const parent of declaration.parents ?? []) {
        const parentDeclaration = declarationsByName.get(parent.name);
        if (!parentDeclaration) continue;
        const state = states.get(parent.name);
        if (state === 'visiting') {
          fail('AMX3014', 'The inherited type causes a circular dependency', parent.source, parentDeclaration.nameSource);
        }
        if (!state) visit(parentDeclaration);
      }
      states.set(declaration.name, 'visited');
    };

    for (const declaration of declarationsByName.values()) {
      if (!states.has(declaration.name)) visit(declaration);
    }
  }

  let sawNonImport = false;
  let sawInput = false;
  let sawOtherItem = false;
  checkInheritanceCycles();
  for (let nodeIndex = 0; nodeIndex < doc.nodes.length; nodeIndex++) {
    const node = doc.nodes[nodeIndex];
    if (node.type === 'typescriptCodeBlock') {
      const visibleBindings: TypeScriptRuntimeBindingPlan[] = [...bindings].map(([name, type]) => ({
        name,
        type,
        mutable: !immutableNames.has(name),
        origin: inputNames.has(name) ? 'input'
          : typescriptConstNames.has(name) ? 'typescript-const'
            : typescriptOutputNames.has(name) ? 'typescript-let'
              : context?.bindings?.has(name) ? 'import' : 'amx',
        source: bindingSources.get(name)
      }));
      const visibleTypes = new Map(types);
      const visibleEnums = new Map([...enums].filter(([name]) => name !== 'DateTimeUnit'));
      const outputs = checkTypeScriptBlock(node, {
        bindings,
        immutableNames,
        types,
        enums,
        isNameVisible: hasName
      }, file);
      for (const output of outputs) {
        if (hasName(output.name)) fail('AMX3005', `TypeScript output '${output.name}' collides with a visible declaration`, output.source);
        bindings.set(output.name, output.type);
        bindingSources.set(output.name, output.source);
        typescriptOutputNames.add(output.name);
        if (!output.mutable) {
          immutableNames.add(output.name);
          typescriptConstNames.add(output.name);
        }
      }
      typescriptRuntimePlans.set(nodeIndex, {
        nodeIndex,
        node,
        visibleBindings,
        visibleTypes,
        visibleEnums,
        outputs
      });
      continue;
    }
    if (node.type !== 'executableCodeBlock') continue;
    for (const statement of node.statements) {
      if (statement.type === 'importDeclaration') {
        if (sawNonImport) fail('AMX3005', 'Import declarations must precede all other executable items', statement.source);
      } else if (statement.type === 'inputDeclaration') {
        if (sawOtherItem) fail('AMX3005', 'Input declarations must precede other executable items', statement.source);
        sawInput = true;
        sawNonImport = true;
      } else {
        sawOtherItem = true;
        sawNonImport = true;
      }
      checkStatement(statement);
    }
  }

  const result: ModuleCheckResult = {
    exportedTypes,
    exportedEnums,
    exportedFunctions,
    exportedBindings,
    bindingTypes: new Map(bindings),
    exportedDimensions,
    exportedUnits,
    dimensions,
    units,
    baseUnits: new Map(baseUnits)
  };
  const checked = { result, typescriptBlocks: typescriptRuntimePlans };
  registerAmxRuntimeModels(checked, langiumDocuments);
  return checked;
}