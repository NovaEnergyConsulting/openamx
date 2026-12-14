import { EnumDeclarationNode, OpenAmxDocument, StatementNode, TypeReferenceNode } from '../ast/types';
import { AmxError } from '../diagnostics/errors';
import type { CheckedType, TypeScriptBlockRuntimePlan } from '../typechecker/checkDocument';
import { getAmxLangiumDocumentMetadata } from '../language/amx-module';
import { getAmxRuntimeModelContext } from '../language/amx-runtime';
import { adaptLangiumModel, UnsupportedLangiumNodeError } from '../parser/langiumAdapter';
import { Environment } from './environment';
import { evaluateStatements, validateRuntimeValue } from './evaluateExpression';

export type PreparedTypeScriptBlocks = ReadonlyMap<number, string>;

function runtimeFailure(
  plan: TypeScriptBlockRuntimePlan,
  file: string | undefined,
  phase: string,
  error: unknown
): never {
  const message = error instanceof Error ? error.message : String(error);
  throw new AmxError({
    code: 'AMX3025',
    message: `TypeScript ${phase} failed: ${message}`,
    file,
    line: plan.node.contentSource.line,
    column: plan.node.contentSource.column
  });
}

function supportsReference(
  reference: TypeReferenceNode,
  plan: TypeScriptBlockRuntimePlan,
  seen = new Set<string>()
): boolean {
  if (reference.type === 'listType' || reference.type === 'nullableType') {
    return !!reference.element && supportsReference(reference.element, plan, seen);
  }
  const name = reference.name;
  if (!name) return false;
  if (name === 'Number' || name === 'String' || name === 'Boolean' || name === 'DateTime') return true;
  if (plan.visibleEnums.has(name)) return true;
  const declaration = plan.visibleTypes.get(name);
  if (!declaration || seen.has(name) || declaration.fields.some(field => field.optional)) return false;
  const nextSeen = new Set(seen).add(name);
  return declaration.fields.every(field => supportsReference(field.annotation, plan, nextSeen));
}

function supportsType(
  type: CheckedType,
  plan: TypeScriptBlockRuntimePlan,
  seen = new Set<string>()
): boolean {
  if (type.kind === 'list' || type.kind === 'nullable') return supportsType(type.element, plan, seen);
  if (type.kind !== 'named') return false;
  if (type.name === 'Number' || type.name === 'String' || type.name === 'Boolean' || type.name === 'DateTime') return true;
  if (plan.visibleEnums.has(type.name)) return true;
  const declaration = plan.visibleTypes.get(type.name);
  if (!declaration || seen.has(type.name) || declaration.fields.some(field => field.optional)) return false;
  const nextSeen = new Set(seen).add(type.name);
  return declaration.fields.every(field => supportsReference(field.annotation, plan, nextSeen));
}

function enumValueObject(declaration: EnumDeclarationNode): Readonly<Record<string, string | number>> {
  const values = declaration.resolvedValues;
  if (!values || values.length !== declaration.members.length) {
    throw new Error(`Enum '${declaration.name}' has unresolved runtime values`);
  }
  const valueObject: Record<string, string | number> = Object.create(null);
  declaration.members.forEach((member, index) => {
    Object.defineProperty(valueObject, member.name, {
      value: values[index],
      enumerable: true,
      writable: false,
      configurable: false
    });
  });
  return Object.freeze(valueObject);
}

function cloneData(value: unknown, copies = new WeakMap<object, unknown>()): unknown {
  if (value === null || typeof value !== 'object') return value;
  const prior = copies.get(value);
  if (prior !== undefined) return prior;
  if (Array.isArray(value)) {
    const copy: unknown[] = new Array(value.length);
    copies.set(value, copy);
    for (let index = 0; index < value.length; index++) copy[index] = cloneData(value[index], copies);
    return copy;
  }
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== Object.prototype && prototype !== null) return value;
  const copy: Record<string, unknown> = Object.create(prototype);
  copies.set(value, copy);
  for (const [field, item] of Object.entries(value)) copy[field] = cloneData(item, copies);
  return copy;
}

export function prepareTypeScriptBlocks(
  plans: ReadonlyMap<number, TypeScriptBlockRuntimePlan>,
  file?: string
): PreparedTypeScriptBlocks {
  const prepared = new Map<number, string>();
  for (const [nodeIndex, plan] of plans) {
    try {
      const transpiler = new Bun.Transpiler({ loader: 'ts' });
      prepared.set(nodeIndex, transpiler.transformSync(plan.node.content));
    } catch (error) {
      runtimeFailure(plan, file, 'transpilation', error);
    }
  }
  return prepared;
}

function evaluateTypeScriptBlock(
  plan: TypeScriptBlockRuntimePlan,
  code: string,
  env: Environment,
  file?: string
): void {
  const visibleBindings = plan.visibleBindings.filter(binding => supportsType(binding.type, plan));
  const mutableBindings = visibleBindings.filter(binding => binding.mutable);
  const enumEntries = [...plan.visibleEnums.entries()];
  const outputNames = plan.outputs.map(output => output.name);
  const returnNames = [...outputNames, ...mutableBindings.map(binding => binding.name)];
  const argumentNames = [
    ...visibleBindings.map(binding => binding.name),
    ...enumEntries.map(([name]) => name)
  ];

  let visibleValues: unknown[];
  let enumValues: Readonly<Record<string, string | number>>[];
  try {
    visibleValues = visibleBindings.map(binding => env.get(binding.name, binding.source, file));
    enumValues = enumEntries.map(([, declaration]) => enumValueObject(declaration));
  } catch (error) {
    runtimeFailure(plan, file, 'bridge preparation', error);
  }

  let returned: unknown;
  try {
    const body = `"use strict";\n${code}\nreturn [${returnNames.join(', ')}];\n`;
    returned = new Function(...argumentNames, body)(...visibleValues!, ...enumValues!);
  } catch (error) {
    runtimeFailure(plan, file, 'execution', error);
  }
  if (!Array.isArray(returned) || returned.length !== returnNames.length) {
    runtimeFailure(plan, file, 'bridge writeback', new Error('The TypeScript block returned an invalid bridge result'));
  }

  const outputValues = returned.slice(0, plan.outputs.length);
  const mutableValues = returned.slice(plan.outputs.length);
  for (let index = 0; index < plan.outputs.length; index++) {
    const output = plan.outputs[index];
    validateRuntimeValue(outputValues[index], output.type, env, output.source, file, output.name);
  }
  for (let index = 0; index < mutableBindings.length; index++) {
    const binding = mutableBindings[index];
    validateRuntimeValue(mutableValues[index], binding.type, env, binding.source, file, binding.name);
  }

  for (let index = 0; index < plan.outputs.length; index++) {
    const output = plan.outputs[index];
    const value = output.mutable ? outputValues[index] : cloneData(outputValues[index]);
    env.set(output.name, value);
    if (!output.mutable) env.markImmutable(value);
  }
  for (let index = 0; index < mutableBindings.length; index++) {
    const binding = mutableBindings[index];
    env.update(binding.name, mutableValues[index], binding.source, file);
  }
}

export function evaluateDocumentNodes(
  doc: OpenAmxDocument,
  env: Environment,
  file: string | undefined,
  plans: ReadonlyMap<number, TypeScriptBlockRuntimePlan>,
  prepared: PreparedTypeScriptBlocks
): void {
  evaluateDocumentNodesInternal(doc, env, file, plans, prepared);
}

export function evaluateDocumentNodesWithRuntimeModels(
  doc: OpenAmxDocument,
  env: Environment,
  file: string | undefined,
  plans: ReadonlyMap<number, TypeScriptBlockRuntimePlan>,
  prepared: PreparedTypeScriptBlocks,
  runtimeContextOwner: object
): void {
  const statementsByBlock = new Map<number, StatementNode[]>();
  const executableBlocks = doc.nodes.filter(node => node.type === 'executableCodeBlock');
  for (const langiumDocument of getAmxRuntimeModelContext(runtimeContextOwner)?.documents ?? []) {
    const metadata = getAmxLangiumDocumentMetadata(langiumDocument);
    if (!metadata) continue;
    const block = executableBlocks[metadata.blockIndex];
    if (!block || langiumDocument.parseResult.lexerErrors.length || langiumDocument.parseResult.parserErrors.length) {
      if (block) statementsByBlock.set(metadata.blockIndex, block.statements);
      continue;
    }
    try {
      const adapted = adaptLangiumModel(langiumDocument.parseResult.value, metadata.sourceStart);
      for (let index = 0; index < adapted.length; index++) {
        const runtimeStatement = adapted[index];
        const checkedStatement = block.statements[index];
        if (runtimeStatement.type === 'enumDeclaration' && checkedStatement?.type === 'enumDeclaration'
          && runtimeStatement.name === checkedStatement.name && checkedStatement.resolvedValues) {
          adapted[index] = { ...runtimeStatement, resolvedValues: checkedStatement.resolvedValues };
        } else if (runtimeStatement.type === 'typeDeclaration' && checkedStatement?.type === 'typeDeclaration'
          && runtimeStatement.name === checkedStatement.name) {
          adapted[index] = { ...runtimeStatement, fields: checkedStatement.fields };
        }
      }
      statementsByBlock.set(metadata.blockIndex, adapted);
    } catch (error) {
      if (!(error instanceof UnsupportedLangiumNodeError)) throw error;
      statementsByBlock.set(metadata.blockIndex, block.statements);
    }
  }
  evaluateDocumentNodesInternal(doc, env, file, plans, prepared, statementsByBlock);
}

function evaluateDocumentNodesInternal(
  doc: OpenAmxDocument,
  env: Environment,
  file: string | undefined,
  plans: ReadonlyMap<number, TypeScriptBlockRuntimePlan>,
  prepared: PreparedTypeScriptBlocks,
  statementsByBlock?: ReadonlyMap<number, StatementNode[]>
): void {
  let executableBlockIndex = 0;
  for (let nodeIndex = 0; nodeIndex < doc.nodes.length; nodeIndex++) {
    const node = doc.nodes[nodeIndex];
    env.currentDocumentNodeIndex = nodeIndex;
    if (node.type === 'executableCodeBlock') {
      evaluateStatements(statementsByBlock?.get(executableBlockIndex) ?? node.statements, env, file);
      executableBlockIndex++;
      continue;
    }
    if (node.type !== 'typescriptCodeBlock') continue;
    const plan = plans.get(nodeIndex);
    const code = prepared.get(nodeIndex);
    if (!plan || code === undefined) {
      throw new AmxError({
        code: 'AMX3022',
        message: 'TypeScript runtime bridge was not prepared for this block',
        file,
        line: node.source.line,
        column: node.source.column
      });
    }
    evaluateTypeScriptBlock(plan, code, env, file);
  }
}