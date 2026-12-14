import {
  EMPTY_SCOPE,
  MapScope
} from 'langium';
import type {
  AstNode,
  AstNodeDescription,
  LangiumDocument,
  Reference,
  ReferenceInfo,
  Scope,
  ScopeProvider
} from 'langium';
import type { Model, NamedDeclaration } from './generated/ast.js';

export interface AmxVisibleSymbol {
  name: string;
  type: string;
}

export interface AmxLinkingResult {
  indexedSymbols: ReadonlyMap<string, AstNodeDescription>;
  linkedReferences: number;
  unresolvedReferences: number;
}

const declarationTypes = new Set([
  'VariableDeclaration', 'InputDeclaration', 'TypeDeclaration', 'EnumDeclaration',
  'FunctionDeclaration', 'DimensionDeclaration', 'UnitDeclaration', 'TableDeclaration',
  'ChartDeclaration', 'DiagramDeclaration'
]);

function visitNodes(node: AstNode, visit: (node: AstNode) => void): void {
  visit(node);
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item && typeof item === 'object' && '$type' in item) visitNodes(item as AstNode, visit);
      }
    } else if (value && typeof value === 'object' && '$type' in value) {
      visitNodes(value as AstNode, visit);
    }
  }
}

function rootOf(node: AstNode): AstNode {
  let root = node;
  while (root.$container) root = root.$container;
  return root;
}

function createDescription(
  node: AstNode,
  name: string,
  document: LangiumDocument<Model>
): AstNodeDescription {
  return {
    node,
    name,
    type: node.$type,
    documentUri: document.uri,
    path: ''
  };
}

function createExternalNode(symbol: AmxVisibleSymbol): NamedDeclaration {
  return { $type: symbol.type, name: symbol.name } as NamedDeclaration;
}

function isWithin(node: AstNode, parent: AstNode): boolean {
  for (let current: AstNode | undefined = node; current; current = current.$container) {
    if (current === parent) return true;
  }
  return false;
}

function localDescriptions(
  identifier: AstNode,
  document: LangiumDocument<Model>
): AstNodeDescription[] {
  const name = (identifier as AstNode & { target?: Reference }).target?.$refText;
  if (!name) return [];
  const result: AstNodeDescription[] = [];
  for (let current = identifier.$container; current; current = current.$container) {
    if (current.$type === 'FunctionDeclaration') {
      const parameters = (current as AstNode & { parameters?: AstNode[] }).parameters ?? [];
      const parameter = parameters.find(item =>
        (item as AstNode & { name?: string }).name === name
      );
      if (parameter) result.push(createDescription(parameter, name, document));
    }
    if (current.$type === 'ForStatement' || current.$type === 'ForExpression' || current.$type === 'DiagramForBlock') {
      const loop = current as AstNode & { variable?: string; iterable?: AstNode };
      if (loop.variable === name && (!loop.iterable || !isWithin(identifier, loop.iterable))) {
        const declaration = { $type: 'VariableDeclaration', name } as NamedDeclaration;
        result.push(createDescription(declaration, name, document));
      }
    }
  }
  return result;
}

class AmxScopeProvider implements ScopeProvider {
  constructor(private readonly scopes: WeakMap<AstNode, Scope>) {}

  getScope(context: ReferenceInfo): Scope {
    const root = rootOf(context.container);
    const outer = this.scopes.get(root) ?? EMPTY_SCOPE;
    const document = (root as AstNode & { $document?: LangiumDocument<Model> }).$document;
    if (!document) return outer;
    const local = localDescriptions(context.container, document);
    return local.length ? new MapScope(local.reverse(), outer) : outer;
  }
}

export function linkAmxDocuments(
  documents: readonly LangiumDocument<Model>[],
  importedSymbols: readonly AmxVisibleSymbol[],
  builtinSymbols: readonly AmxVisibleSymbol[]
): AmxLinkingResult {
  const indexedSymbols = new Map<string, AstNodeDescription>();
  const firstDocument = documents[0];

  for (const document of documents) {
    for (const statement of document.parseResult.value.statements) {
      if (!declarationTypes.has(statement.$type) || !('name' in statement)
        || typeof statement.name !== 'string' || indexedSymbols.has(statement.name)) continue;
      indexedSymbols.set(statement.name, createDescription(statement as NamedDeclaration, statement.name, document));
    }
  }

  if (firstDocument) {
    for (const symbols of [importedSymbols, builtinSymbols]) {
      for (const symbol of symbols) {
        if (indexedSymbols.has(symbol.name)) continue;
        const node = createExternalNode(symbol);
        indexedSymbols.set(symbol.name, createDescription(node, symbol.name, firstDocument));
      }
    }
  }

  const globalScope = new MapScope(indexedSymbols.values());
  const scopes = new WeakMap<AstNode, Scope>();
  for (const document of documents) scopes.set(document.parseResult.value, globalScope);
  const scopeProvider = new AmxScopeProvider(scopes);
  let linkedReferences = 0;
  let unresolvedReferences = 0;

  for (const document of documents) {
    visitNodes(document.parseResult.value, node => {
      if (node.$type !== 'Identifier' || !('target' in node)) return;
      const reference = node.target as Reference<NamedDeclaration> & { _ref?: AstNode };
      const description = scopeProvider.getScope({
        container: node,
        property: 'target',
        reference
      }).getElement(reference.$refText);
      if (!description?.node) {
        unresolvedReferences++;
        return;
      }
      if (reference._ref === undefined) {
        reference._ref = description.node;
        document.references.push(reference);
      }
      linkedReferences++;
    });
  }

  return { indexedSymbols, linkedReferences, unresolvedReferences };
}