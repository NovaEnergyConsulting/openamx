import type { AbstractAstReflection, AstNode, LangiumDefaultCoreServices, LangiumSharedCoreServices } from 'langium';
import {
  CustomKind,
  InferenceRuleNotApplicable,
  isCustomType,
  type CustomTypeProperties,
  type Type
} from 'typir';
import {
  createTypirLangiumServicesWithAdditionalServices,
  initializeLangiumTypirServices
} from 'typir-langium';
import type {
  LangiumTypeSystemDefinition,
  TypirLangiumServices,
  TypirLangiumSpecifics
} from 'typir-langium';
import type {
  BinaryExpression,
  ConditionalExpression,
  Expression,
  FieldAccess,
  FunctionCall,
  Identifier,
  ListAccess,
  ListLiteral,
  MeasurementAttachment,
  MeasurementConversion,
  openamxAstType,
  RecordConstructor,
  TypeReference as LangiumTypeReference,
  VariableDeclaration,
  UnaryExpression
} from './generated/ast.js';
import type { CheckedType } from '../typechecker/checkDocument.js';

interface AmxTypirSpecifics extends TypirLangiumSpecifics {
  AstTypes: openamxAstType;
}

interface AmxTypeProperties extends CustomTypeProperties {
  [key: string]: string;
  key: string;
}

type AmxCustomKind = CustomKind<AmxTypeProperties, AmxTypirSpecifics>;
type AmxTypeSystemServices = TypirLangiumServices<AmxTypirSpecifics>;

export interface AmxInferenceContext {
  resolveIdentifier(name: string): CheckedType | undefined;
  resolveUnit?(name: string): ReadonlyMap<string, number> | undefined;
  resolveFunction?(name: string): CheckedType | undefined;
  resolveNamedType?(name: string): CheckedType | undefined;
  resolveField?(receiver: CheckedType, field: string): CheckedType | undefined;
}

function normalized(type: CheckedType): unknown {
  if (type.kind === 'measurement') {
    return {
      kind: type.kind,
      vector: [...type.vector]
        .filter(([, exponent]) => exponent !== 0)
        .sort(([left], [right]) => left.localeCompare(right))
    };
  }
  if (type.kind === 'list' || type.kind === 'nullable') {
    return { kind: type.kind, element: normalized(type.element) };
  }
  return type;
}

function typeKey(type: CheckedType): string {
  return JSON.stringify(normalized(type));
}

function decodeType(key: string): CheckedType {
  const parsed = JSON.parse(key) as {
    kind: string;
    name?: string;
    vector?: Array<[string, number]>;
    element?: unknown;
  };
  if (parsed.kind === 'measurement') {
    return { kind: 'measurement', vector: new Map(parsed.vector ?? []) };
  }
  if (parsed.kind === 'list' || parsed.kind === 'nullable') {
    if (parsed.element === undefined) throw new Error(`Missing ${parsed.kind} element type`);
    return { kind: parsed.kind, element: decodeType(JSON.stringify(parsed.element)) };
  }
  if (parsed.kind === 'named' && parsed.name !== undefined) return { kind: 'named', name: parsed.name };
  if (parsed.kind === 'null') return { kind: 'null' };
  throw new Error(`Unsupported AMX type '${parsed.kind}'`);
}

function formatType(type: CheckedType): string {
  if (type.kind === 'named') return type.name;
  if (type.kind === 'measurement') {
    return `Measurement<${[...type.vector].map(([key, exponent]) => `${key}^${exponent}`).join(',') || '1'}>`;
  }
  if (type.kind === 'null') return 'null';
  return type.kind === 'list' ? `${formatType(type.element)}[]` : `${formatType(type.element)}?`;
}

function amxAssignable(actual: CheckedType, expected: CheckedType): boolean {
  if (typeKey(actual) === typeKey(expected)) return true;
  if (expected.kind === 'nullable') {
    return actual.kind === 'null' || amxAssignable(actual, expected.element);
  }
  return actual.kind === 'list' && expected.kind === 'list'
    && amxAssignable(actual.element, expected.element);
}

export interface AmxTypirAdapter {
  isAssignable(actual: CheckedType, expected: CheckedType): boolean;
  inferExpression(node: Expression, context: AmxInferenceContext): CheckedType | undefined;
  validateNode(node: AstNode, context: AmxInferenceContext): AmxTypirValidationIssue[];
}

export interface AmxTypirValidationIssue {
  code: 'AMX3002' | 'AMX3007';
  message: string;
}

class AmxTypeSystem implements LangiumTypeSystemDefinition<AmxTypirSpecifics> {
  private kind!: AmxCustomKind;
  private typir!: AmxTypeSystemServices;
  private readonly types = new Map<string, Type>();
  private inferenceContext?: AmxInferenceContext;

  onInitialize(typir: AmxTypeSystemServices): void {
    this.typir = typir;
    this.kind = new CustomKind<AmxTypeProperties, AmxTypirSpecifics>(typir, {
      name: 'OpenAMX',
      calculateTypeIdentifier: ({ key }) => `amx:${key}`,
      calculateTypeName: ({ key }) => formatType(decodeType(key)),
      calculateTypeUserRepresentation: ({ key }) => formatType(decodeType(key)),
      isNewCustomTypeSubTypeOf: (subType, superType) => {
        if (!isCustomType<AmxTypeProperties, AmxTypirSpecifics>(superType, this.kind)) return false;
        return amxAssignable(decodeType(subType.properties.key), decodeType(superType.properties.key));
      },
      isNewCustomTypeSuperTypeOf: (subType, superType) => {
        if (!isCustomType<AmxTypeProperties, AmxTypirSpecifics>(subType, this.kind)) return false;
        return amxAssignable(decodeType(subType.properties.key), decodeType(superType.properties.key));
      }
    });

    typir.Inference.addInferenceRulesForAstNodes({
      NumberLiteral: () => this.toTypir({ kind: 'named', name: 'Number' }),
      ImaginaryLiteral: () => this.toTypir({ kind: 'named', name: 'Complex' }),
      BooleanLiteral: () => this.toTypir({ kind: 'named', name: 'Boolean' }),
      StringLiteral: () => this.toTypir({ kind: 'named', name: 'String' }),
      NullLiteral: () => this.toTypir({ kind: 'null' }),
      TypeTestExpression: () => this.toTypir({ kind: 'named', name: 'Boolean' }),
      RangeExpression: () => this.toTypir({ kind: 'list', element: { kind: 'named', name: 'Number' } }),
      MeasurementConversion: (node: MeasurementConversion) => this.inferMeasurementConversion(node),
      Identifier: (node: Identifier) => {
        const name = node.target.$refText;
        const type = name === 'PI' || name === 'E'
          ? { kind: 'named', name: 'Number' } as const
          : this.inferenceContext?.resolveIdentifier(name);
        return type ? this.toTypir(type) : InferenceRuleNotApplicable;
      },
      UnaryExpression: (node: UnaryExpression) => {
        if (node.operator === 'not') return this.toTypir({ kind: 'named', name: 'Boolean' });
        const type = this.inferNode(node.operand);
        return type ? this.toTypir(type) : InferenceRuleNotApplicable;
      },
      BinaryExpression: (node: BinaryExpression) => this.inferBinary(node),
      ConditionalExpression: (node: ConditionalExpression) => this.inferConditional(node),
      ListLiteral: (node: ListLiteral) => this.inferList(node),
      ListAccess: (node: ListAccess) => {
        const receiver = this.inferNode(node.receiver);
        return receiver?.kind === 'list' ? this.toTypir(receiver.element) : InferenceRuleNotApplicable;
      },
      RecordConstructor: (node: RecordConstructor) => {
        const type = this.inferenceContext?.resolveNamedType?.(node.name);
        return type ? this.toTypir(type) : InferenceRuleNotApplicable;
      },
      FieldAccess: (node: FieldAccess) => {
        const receiver = this.inferNode(node.receiver);
        const type = receiver && this.inferenceContext?.resolveField?.(receiver, node.field);
        return type ? this.toTypir(type) : InferenceRuleNotApplicable;
      },
      FunctionCall: (node: FunctionCall) => {
        const type = this.inferenceContext?.resolveFunction?.(node.callee);
        return type ? this.toTypir(type) : InferenceRuleNotApplicable;
      },
      MeasurementAttachment: (node: MeasurementAttachment) => {
        const vector = this.inferenceContext?.resolveUnit?.(node.unit);
        return vector ? this.toTypir({ kind: 'measurement', vector }) : InferenceRuleNotApplicable;
      },
      VariableDeclaration: (node: VariableDeclaration) => node.expression
    });

    typir.validation.Collector.addValidationRule<VariableDeclaration>((node, accept) => {
      if (!node.annotation) return;
      const expected = this.resolveTypeReference(node.annotation);
      if (!expected || expected.kind === 'named' && expected.name === 'DateTime'
        && node.expression.$type === 'StringLiteral') return;
      const actual = this.inferNode(node.expression);
      if (!actual || this.isAssignable(actual, expected)) return;
      accept({
        languageNode: node.expression,
        severity: 'error',
        message: `Expected ${formatType(expected)}, got ${formatType(actual)}`,
        code: expected.kind === 'measurement' || actual.kind === 'measurement' ? 'AMX3007' : 'AMX3002'
      });
    });
  }

  onNewAstNode(languageNode: AstNode, _typir: AmxTypeSystemServices): void {
    if ((languageNode.$type === 'TypeDeclaration' || languageNode.$type === 'EnumDeclaration')
      && 'name' in languageNode && typeof languageNode.name === 'string') {
      this.toTypir({ kind: 'named', name: languageNode.name });
    }
  }

  toTypir(type: CheckedType): Type {
    const key = typeKey(type);
    const existing = this.types.get(key);
    if (existing) return existing;
    const initializer = this.kind.create({ properties: { key } }).finish();
    const resolved = this.typir.infrastructure.TypeResolver.resolve(initializer);
    this.types.set(key, resolved);
    return resolved;
  }

  fromTypir(type: Type): CheckedType | undefined {
    if (!isCustomType<AmxTypeProperties, AmxTypirSpecifics>(type, this.kind)) return undefined;
    return decodeType(type.properties.key);
  }

  isAssignable(actual: CheckedType, expected: CheckedType): boolean {
    return this.typir.Assignability.isAssignable(this.toTypir(actual), this.toTypir(expected));
  }

  inferExpression(node: Expression, context: AmxInferenceContext): CheckedType | undefined {
    this.inferenceContext = context;
    try {
      return this.inferNode(node);
    } finally {
      this.inferenceContext = undefined;
    }
  }

  validateNode(node: AstNode, context: AmxInferenceContext): AmxTypirValidationIssue[] {
    this.inferenceContext = context;
    try {
      return this.typir.validation.Collector.validate(node).flatMap(problem => {
        const code = (problem as typeof problem & { code?: string }).code;
        return code === 'AMX3002' || code === 'AMX3007'
          ? [{ code, message: problem.message }]
          : [];
      });
    } finally {
      this.inferenceContext = undefined;
    }
  }

  private inferNode(node: Expression): CheckedType | undefined {
    const inferred = this.typir.Inference.inferType(node);
    return Array.isArray(inferred) ? undefined : this.fromTypir(inferred);
  }

  private inferBinary(node: BinaryExpression): Type | typeof InferenceRuleNotApplicable {
    const booleanOperators = new Set(['==', '!=', '>', '>=', '<', '<=', 'and', 'or']);
    if (booleanOperators.has(node.operator)) return this.toTypir({ kind: 'named', name: 'Boolean' });

    const left = this.inferNode(node.left);
    const right = this.inferNode(node.right);
    if (!left || !right) return InferenceRuleNotApplicable;
    if (left.kind === 'measurement' || right.kind === 'measurement') {
      if (node.operator === '+' || node.operator === '-') {
        return left.kind === 'measurement' && right.kind === 'measurement'
          && typeKey(left) === typeKey(right)
          ? this.toTypir(left)
          : InferenceRuleNotApplicable;
      }
      if ((node.operator === '*' || node.operator === '/')
        && (left.kind === 'measurement' || left.kind === 'named' && left.name === 'Number')
        && (right.kind === 'measurement' || right.kind === 'named' && right.name === 'Number')) {
        const vector = this.combineVectors(
          left.kind === 'measurement' ? left.vector : new Map(),
          right.kind === 'measurement' ? right.vector : new Map(),
          node.operator === '*' ? 1 : -1
        );
        if (vector.size === 0) return this.toTypir({ kind: 'named', name: 'Number' });
        return this.toTypir({
          kind: 'measurement',
          vector
        });
      }
      return InferenceRuleNotApplicable;
    }
    if (!this.isNumeric(left) || !this.isNumeric(right)) return InferenceRuleNotApplicable;
    const complex = left.kind === 'named' && left.name === 'Complex'
      || right.kind === 'named' && right.name === 'Complex';
    return this.toTypir({ kind: 'named', name: complex ? 'Complex' : 'Number' });
  }

  private inferConditional(node: ConditionalExpression): Type | typeof InferenceRuleNotApplicable {
    const consequent = this.inferNode(node.consequent);
    const alternate = this.inferNode(node.alternate);
    if (consequent && alternate) {
      if (this.isAssignable(consequent, alternate)) return this.toTypir(alternate);
      if (this.isAssignable(alternate, consequent)) return this.toTypir(consequent);
    }
    return InferenceRuleNotApplicable;
  }

  private inferList(node: ListLiteral): Type | typeof InferenceRuleNotApplicable {
    if (!node.elements.length) return InferenceRuleNotApplicable;
    let elementType = this.inferNode(node.elements[0]!);
    if (!elementType || elementType.kind === 'null') return InferenceRuleNotApplicable;
    for (const element of node.elements.slice(1)) {
      const next = this.inferNode(element);
      if (!next) return InferenceRuleNotApplicable;
      if (this.isAssignable(elementType, next)) elementType = next;
      else if (!this.isAssignable(next, elementType)) return InferenceRuleNotApplicable;
    }
    return this.toTypir({ kind: 'list', element: elementType });
  }

  private inferMeasurementConversion(node: MeasurementConversion): Type | typeof InferenceRuleNotApplicable {
    const type = this.inferNode(node.value);
    return type ? this.toTypir(type) : InferenceRuleNotApplicable;
  }

  private resolveTypeReference(reference: LangiumTypeReference): CheckedType | undefined {
    const primitives = new Set(['Number', 'String', 'Boolean', 'DateTime', 'Complex']);
    let type = primitives.has(reference.name)
      ? { kind: 'named', name: reference.name } as CheckedType
      : this.inferenceContext?.resolveNamedType?.(reference.name);
    if (!type) return undefined;
    for (const suffix of reference.suffixes) {
      type = suffix === '[]' ? { kind: 'list', element: type } : { kind: 'nullable', element: type };
    }
    return type;
  }

  private isNumeric(type: CheckedType): boolean {
    return type.kind === 'named' && (type.name === 'Number' || type.name === 'Complex');
  }

  private combineVectors(
    left: ReadonlyMap<string, number>,
    right: ReadonlyMap<string, number>,
    multiplier: number
  ): ReadonlyMap<string, number> {
    const combined = new Map(left);
    for (const [dimension, exponent] of right) {
      const value = (combined.get(dimension) ?? 0) + exponent * multiplier;
      if (value === 0) combined.delete(dimension);
      else combined.set(dimension, value);
    }
    return new Map([...combined].sort(([leftName], [rightName]) => leftName.localeCompare(rightName)));
  }

  get typeServices(): AmxTypeSystemServices {
    return this.typir;
  }
}

export function createAmxTypirServices(
  shared: LangiumSharedCoreServices,
  core: LangiumDefaultCoreServices,
  reflection: AbstractAstReflection
): AmxTypirAdapter {
  const typeSystem = new AmxTypeSystem();
  const typir = createTypirLangiumServicesWithAdditionalServices(
    shared,
    reflection,
    typeSystem,
    {}
  );
  initializeLangiumTypirServices(core, typir);
  typir.langium.TypeCreator.triggerInitialization();
  return typeSystem;
}
