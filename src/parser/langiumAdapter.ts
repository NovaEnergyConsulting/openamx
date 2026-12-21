import { isCompositeCstNode } from 'langium';
import type { AstNode, CstNode } from 'langium';
import type {
  AssignmentStatement,
    AddStatement as LangiumAddStatement,
  BinaryExpression,
  BooleanLiteral,
  BracedIfExpression,
    BracedIfStatement as LangiumBracedIfStatement,
    ChartDeclaration as LangiumChartDeclaration,
    ChartDescription as LangiumChartDescription,
    ChartField as LangiumChartField,
    ChartSeries as LangiumChartSeries,
    ChartShowTable as LangiumChartShowTable,
    ChartTitle as LangiumChartTitle,
  ConditionalExpression,
  DimensionDeclaration as LangiumDimensionDeclaration,
  DiagramContent as LangiumDiagramContent,
  DiagramDeclaration as LangiumDiagramDeclaration,
  DiagramElement as LangiumDiagramElement,
  DiagramForBlock as LangiumDiagramForBlock,
  DiagramIfBlock as LangiumDiagramIfBlock,
  DiagramProperty as LangiumDiagramProperty,
  DiagramTime as LangiumDiagramTime,
  EnumDeclaration as LangiumEnumDeclaration,
  Expression,
  ExportNamesDeclaration as LangiumExportNamesDeclaration,
  FieldAccess,
  ForExpression,
    ForStatement as LangiumForStatement,
  FunctionBlockBody as LangiumFunctionBlockBody,
  FunctionDeclaration as LangiumFunctionDeclaration,
  FunctionExpressionBody as LangiumFunctionExpressionBody,
  FunctionCall,
  QualifiedNativeCall,
  FunctionBodyStatement,
  ImportDeclaration as LangiumImportDeclaration,
  Identifier,
  ImaginaryLiteral,
  InputDeclaration as LangiumInputDeclaration,
  ListLiteral,
  ListAccess,
  MatchCase,
  MatchExpression,
  MeasurementAttachment,
  MeasurementConversion,
  Model,
  NullLiteral,
  NumberLiteral,
  RangeExpression,
  RecordConstructor,
  RemoveStatement as LangiumRemoveStatement,
  ShowStatement,
  Statement,
  StringLiteral,
  TypeReference,
  TypeDeclaration as LangiumTypeDeclaration,
  TypeTestExpression,
  TableColumn as LangiumTableColumn,
  TableDeclaration as LangiumTableDeclaration,
  TableTitle as LangiumTableTitle,
  UnitDeclaration as LangiumUnitDeclaration,
  UnaryExpression,
  VariableDeclaration
} from '../language/generated/ast.js';
import type {
  AddStatementNode,
  BracedIfStatementNode,
  ChartDeclarationNode,
  ChartFieldOptionNode,
  ChartSeriesOptionNode,
  SourceLocation,
  DimensionDeclarationNode,
  DiagramContentNode,
  DiagramDeclarationNode,
  DiagramElementNode,
  DiagramForBlockNode,
  DiagramIfBlockNode,
  DiagramPropertyNode,
  DiagramTimeNode,
  EnumDeclarationNode,
  ExportNamesDeclarationNode,
  ImportedNameNode,
  ImportDeclarationNode,
  InputDeclarationNode,
  MatchCaseNode,
  StatementNode,
  ForStatementNode,
  RemoveStatementNode,
  TableColumnOptionNode,
  TableDeclarationNode,
  FunctionDeclarationNode,
  TypeDeclarationNode,
  TypeReferenceNode,
  UnitDeclarationNode,
  V02ExpressionNode
} from '../ast/types';
import { parseExpression } from './parseExpression';
import { readIfBlocks } from './parseIf';
import { parseStatements } from './parseStatements';
import { parseAmxBlock } from '../language/amx-module';

export class UnsupportedLangiumNodeError extends Error {}

export function parseAmxStatements(text: string, blockStart: SourceLocation): StatementNode[] {
  const result = parseAmxBlock(text);
  if (result.lexerErrors.length === 0 && result.parserErrors.length === 0) {
    try {
      return adaptLangiumModel(result.value, blockStart);
    } catch (error) {
      if (!(error instanceof UnsupportedLangiumNodeError)) throw error;
    }
  }
  return parseStatements(text, blockStart);
}

export function parseAmxExpression(text: string, source?: SourceLocation): V02ExpressionNode {
  const expressionStart = source ?? { line: 1, column: 1 };
  const result = parseAmxBlock(`let __openamx_inline =\n${text}`);
  if (result.lexerErrors.length || result.parserErrors.length) return parseExpression(text, source);
  try {
    const [statement] = adaptLangiumModel(result.value, {
      line: expressionStart.line - 1,
      column: expressionStart.column
    });
    if (statement?.type === 'variableDeclaration') return statement.expression;
  } catch (error) {
    if (!(error instanceof UnsupportedLangiumNodeError)) throw error;
  }
  return parseExpression(text, source);
}

export function adaptLangiumModel(model: Model, blockStart: SourceLocation): StatementNode[] {
  const sourceText = model.$cstNode?.root.fullText ?? '';
  return model.statements.map(statement => adaptStatement(statement, blockStart, sourceText));
}

function adaptStatement(statement: Statement, blockStart: SourceLocation, sourceText: string): StatementNode {
  const source = statement.$type === 'VariableDeclaration'
    ? keywordLocation(statement, 'let', blockStart, sourceText)
    : sourceLocation(statement, blockStart);
  switch (statement.$type) {
    case 'VariableDeclaration': {
      const declaration = statement as VariableDeclaration;
      return {
        type: 'variableDeclaration',
        name: declaration.name,
        expression: adaptExpression(
          declaration.expression,
          blockStart,
          sourceLocation(declaration.expression, blockStart),
          sourceText
        ),
        ...(declaration.annotation ? { annotation: adaptTypeReference(declaration.annotation, blockStart) } : {}),
        ...(declaration.exported ? { exported: true } : {}),
        source
      };
    }
    case 'AssignmentStatement': {
      const assignment = statement as AssignmentStatement;
      const expression = adaptExpression(
        assignment.expression,
        blockStart,
        sourceLocation(assignment.expression, blockStart),
        sourceText
      );
      return assignment.operator === '+='
        ? { type: 'compoundAssignmentStatement', name: assignment.name, operator: '+=', expression, source }
        : { type: 'assignmentStatement', name: assignment.name, expression, source };
    }
    case 'ShowStatement': {
      const show = statement as ShowStatement;
      return {
        type: 'showStatement',
        name: show.name,
        nameSource: propertyLocation(show, 'show', show.name, blockStart, sourceText),
        source
      };
    }
    case 'ImportDeclaration':
      return adaptImportDeclaration(statement as LangiumImportDeclaration, blockStart, sourceText);
    case 'ExportNamesDeclaration':
      return adaptExportNamesDeclaration(statement as LangiumExportNamesDeclaration, blockStart, sourceText);
    case 'DimensionDeclaration': {
      const dimension = statement as LangiumDimensionDeclaration;
      return {
        type: 'dimensionDeclaration',
        name: dimension.name,
        nameSource: propertyLocation(dimension, 'dimension', dimension.name, blockStart, sourceText),
        ...(dimension.expression ? {
          expression: adaptExpression(dimension.expression, blockStart, sourceLocation(dimension.expression, blockStart), sourceText)
        } : {}),
        ...(dimension.exported ? { exported: true } : {}),
        source: keywordLocation(dimension, 'dimension', blockStart, sourceText)
      } satisfies DimensionDeclarationNode;
    }
    case 'UnitDeclaration': {
      const unit = statement as LangiumUnitDeclaration;
      return {
        type: 'unitDeclaration',
        name: unit.name,
        nameSource: propertyLocation(unit, 'unit', unit.name, blockStart, sourceText),
        ...(unit.dimension ? {
          dimension: unit.dimension,
          dimensionSource: propertyLocation(unit, unit.name, unit.dimension, blockStart, sourceText)
        } : {}),
        ...(unit.expression ? {
          expression: adaptExpression(unit.expression, blockStart, sourceLocation(unit.expression, blockStart), sourceText)
        } : {}),
        ...(unit.exported ? { exported: true } : {}),
        source: keywordLocation(unit, 'unit', blockStart, sourceText)
      } satisfies UnitDeclarationNode;
    }
    case 'InputDeclaration': {
      const input = statement as LangiumInputDeclaration;
      return {
        type: 'inputDeclaration',
        name: input.name,
        annotation: adaptTypeReference(input.annotation, blockStart),
        source,
      } satisfies InputDeclarationNode;
    }
    case 'AddStatement': {
      const add = statement as LangiumAddStatement;
      return {
        type: 'addStatement',
        name: add.name,
        targetSource: propertyLocation(add, 'to', add.name, blockStart, sourceText),
        value: adaptExpression(add.value, blockStart, sourceLocation(add.value, blockStart), sourceText),
        ...(add.index ? { index: adaptExpression(add.index, blockStart, sourceLocation(add.index, blockStart), sourceText) } : {}),
        source
      } satisfies AddStatementNode;
    }
    case 'RemoveStatement': {
      const remove = statement as LangiumRemoveStatement;
      return {
        type: 'removeStatement',
        name: remove.name,
        targetSource: propertyLocation(remove, 'from', remove.name, blockStart, sourceText),
        count: adaptExpression(remove.count, blockStart, sourceLocation(remove.count, blockStart), sourceText),
        ...(remove.index ? { index: adaptExpression(remove.index, blockStart, sourceLocation(remove.index, blockStart), sourceText) } : {}),
        source
      } satisfies RemoveStatementNode;
    }
    case 'ForStatement': {
      const loop = statement as LangiumForStatement;
      if (containsUnsupportedLoopBody(loop.body)) {
        throw new UnsupportedLangiumNodeError('Loop body requires legacy validation');
      }
      return {
        type: 'forStatement',
        variable: loop.variable,
        iterable: adaptExpression(loop.iterable, blockStart, source, sourceText),
        body: loop.body.map(child => adaptStatement(child, blockStart, sourceText)),
        source
      } satisfies ForStatementNode;
    }
    case 'BracedIfStatement':
      return adaptBracedIfStatement(statement as LangiumBracedIfStatement, blockStart, sourceText);
    case 'TableDeclaration':
      return adaptTableDeclaration(statement as LangiumTableDeclaration, blockStart, sourceText);
    case 'ChartDeclaration':
      return adaptChartDeclaration(statement as LangiumChartDeclaration, blockStart, sourceText);
    case 'DiagramDeclaration':
      return adaptDiagramDeclaration(statement as LangiumDiagramDeclaration, blockStart, sourceText);
    case 'TypeDeclaration':
      return adaptTypeDeclaration(statement as LangiumTypeDeclaration, blockStart, sourceText);
    case 'EnumDeclaration':
      return adaptEnumDeclaration(statement as LangiumEnumDeclaration, blockStart, sourceText);
    case 'FunctionDeclaration':
      return adaptFunctionDeclaration(statement as LangiumFunctionDeclaration, blockStart, sourceText);
    default:
      throw new UnsupportedLangiumNodeError(`Unsupported Langium statement: ${(statement as AstNode).$type}`);
  }
}

function adaptImportDeclaration(
  declaration: LangiumImportDeclaration,
  blockStart: SourceLocation,
  sourceText: string
): ImportDeclarationNode {
  const cst = declaration.$cstNode;
  if (!cst) throw new UnsupportedLangiumNodeError('Import declaration has no CST range');
  const nodeText = sourceText.slice(cst.offset, cst.end);
  const fromOffset = nodeText.indexOf('from');
  const quoteOffset = nodeText.indexOf('"', fromOffset);
  const closingQuote = nodeText.indexOf('"', quoteOffset + 1);
  if (fromOffset < 0 || quoteOffset < 0 || closingQuote < 0) {
    throw new UnsupportedLangiumNodeError('Only double-quoted import paths are supported');
  }
  const names = identifierLocations(declaration, declaration.names, sourceText, blockStart, nodeText.indexOf('{') + 1);
  return {
    type: 'importDeclaration',
    names,
    path: nodeText.slice(quoteOffset + 1, closingQuote),
    pathSource: offsetLocation(sourceText, cst.offset + quoteOffset + 1, blockStart),
    source: sourceLocation(declaration, blockStart)
  };
}

function adaptExportNamesDeclaration(
  declaration: LangiumExportNamesDeclaration,
  blockStart: SourceLocation,
  sourceText: string
): ExportNamesDeclarationNode {
  const nodeText = declaration.$cstNode?.text ?? '';
  return {
    type: 'exportNamesDeclaration',
    names: identifierLocations(declaration, declaration.names, sourceText, blockStart, nodeText.indexOf('{') + 1),
    source: sourceLocation(declaration, blockStart)
  };
}

function identifierLocations(
  node: AstNode,
  names: string[],
  sourceText: string,
  blockStart: SourceLocation,
  relativeStart: number
): ImportedNameNode[] {
  const cst = node.$cstNode;
  if (!cst) return names.map(name => ({ name, source: blockStart }));
  let cursor = cst.offset + Math.max(0, relativeStart);
  return names.map(name => {
    const offset = sourceText.indexOf(name, cursor);
    if (offset < 0 || offset >= cst.end) throw new UnsupportedLangiumNodeError(`Unable to locate identifier '${name}'`);
    cursor = offset + name.length;
    return { name, source: offsetLocation(sourceText, offset, blockStart) };
  });
}

function adaptExpression(
  expression: Expression,
  blockStart: SourceLocation,
  expressionSource: SourceLocation,
  sourceText: string
): V02ExpressionNode {
  const nodeSource = sourceLocation(expression, blockStart);
  switch (expression.$type) {
    case 'NumberLiteral':
      return { type: 'numberLiteral', value: (expression as NumberLiteral).value, source: nodeSource };
    case 'ImaginaryLiteral':
      return { type: 'imaginaryLiteral', coefficient: (expression as ImaginaryLiteral).coefficient, source: nodeSource };
    case 'BooleanLiteral':
      return { type: 'booleanLiteral', value: (expression as BooleanLiteral).value === 'true', source: nodeSource };
    case 'StringLiteral':
      return parseExpression(expression.$cstNode?.text ?? (expression as StringLiteral).value, nodeSource);
    case 'NullLiteral':
      return { type: 'nullLiteral', source: nodeSource };
    case 'Identifier':
      return { type: 'identifier', name: (expression as Identifier).target.$refText, source: nodeSource };
    case 'BinaryExpression': {
      const binary = expression as BinaryExpression;
      return {
        type: 'binaryExpression',
        operator: binary.operator,
        left: adaptExpression(binary.left, blockStart, expressionSource, sourceText),
        right: adaptExpression(binary.right, blockStart, expressionSource, sourceText),
        operatorSource: operatorLocation(binary, blockStart, sourceText),
        source: expressionSource
      };
    }
    case 'ConditionalExpression': {
      const conditional = expression as ConditionalExpression;
      return {
        type: 'conditionalExpression',
        test: adaptExpression(conditional.test, blockStart, expressionSource, sourceText),
        consequent: adaptExpression(conditional.consequent, blockStart, expressionSource, sourceText),
        alternate: adaptExpression(conditional.alternate, blockStart, expressionSource, sourceText),
        source: expressionSource
      };
    }
    case 'FunctionCall': {
      const call = expression as FunctionCall;
      return {
        type: 'functionCall',
        callee: call.callee,
        arguments: call.arguments.map(argument => adaptExpression(argument, blockStart, expressionSource, sourceText)),
        source: nodeSource
      };
    }
    case 'QualifiedNativeCall': {
      const call = expression as QualifiedNativeCall;
      const path = [call.namespace, ...call.path];
      return {
        type: 'qualifiedNativeCall',
        path,
        pathSources: identifierPathLocations(call, path, blockStart, sourceText),
        arguments: call.arguments.map(argument => adaptExpression(argument, blockStart, sourceLocation(argument, blockStart), sourceText)),
        source: nodeSource
      };
    }
    case 'RecordConstructor': {
      const record = expression as RecordConstructor;
      return {
        type: 'recordConstructor',
        name: record.name,
        fields: record.fields.map(field => ({
          name: field.name,
          expression: adaptExpression(field.expression, blockStart, expressionSource, sourceText),
          source: firstTokenLocation(field, field.name, blockStart, sourceText)
        })),
        source: nodeSource
      };
    }
    case 'ListLiteral':
      return adaptListExpression(expression as ListLiteral, blockStart, expressionSource, sourceText);
    case 'FieldAccess': {
      const field = expression as FieldAccess;
      return {
        type: 'fieldAccess',
        receiver: adaptExpression(field.receiver, blockStart, expressionSource, sourceText),
        field: field.field,
        source: tokenLocationAfter(field, field.receiver.$cstNode?.end, '.', blockStart, sourceText)
      };
    }
    case 'ListAccess': {
      const access = expression as ListAccess;
      return {
        type: 'listAccess',
        receiver: adaptExpression(access.receiver, blockStart, expressionSource, sourceText),
        index: adaptExpression(access.index, blockStart, expressionSource, sourceText),
        source: tokenLocationAfter(access, access.receiver.$cstNode?.end, '[', blockStart, sourceText)
      };
    }
    case 'MeasurementAttachment': {
      const attachment = expression as MeasurementAttachment;
      const value = adaptExpression(attachment.value, blockStart, expressionSource, sourceText);
      return {
        type: 'measurementAttachment',
        value,
        unit: attachment.unit,
        unitSource: tokenLocationAfter(attachment, attachment.value.$cstNode?.end, attachment.unit, blockStart, sourceText),
        source: value.source ?? expressionSource
      };
    }
    case 'MeasurementConversion': {
      const conversion = expression as MeasurementConversion;
      return {
        type: 'measurementConversion',
        value: adaptExpression(conversion.value, blockStart, expressionSource, sourceText),
        unit: conversion.unit,
        unitSource: tokenLocationAfter(conversion, conversion.value.$cstNode?.end, conversion.unit, blockStart, sourceText),
        source: tokenLocationAfter(conversion, conversion.value.$cstNode?.end, 'in', blockStart, sourceText)
      };
    }
    case 'TypeTestExpression': {
      const typeTest = expression as TypeTestExpression;
      return {
        type: 'typeTestExpression',
        value: adaptExpression(typeTest.value, blockStart, expressionSource, sourceText),
        target: adaptTypeReference(typeTest.target, blockStart),
        operatorSource: tokenLocationAfter(typeTest, typeTest.value.$cstNode?.end, 'is', blockStart, sourceText),
        source: expressionSource
      };
    }
    case 'BracedIfExpression': {
      const conditional = expression as BracedIfExpression;
      const locations = readIfBlocks(conditional.$cstNode?.text ?? '', nodeSource);
      return {
        type: 'bracedIfExpression',
        test: adaptExpression(conditional.test, blockStart, sourceLocation(conditional.test, blockStart), sourceText),
        consequent: conditional.consequent.map(statement => adaptFunctionBodyStatement(statement, blockStart, sourceText)),
        alternate: conditional.alternate.map(statement => adaptFunctionBodyStatement(statement, blockStart, sourceText)),
        consequentSource: locations.consequentClosingSource,
        alternateSource: locations.alternateClosingSource,
        source: expressionSource
      };
    }
    case 'ForExpression': {
      const loop = expression as ForExpression;
      const returnCount = loop.body.filter(statement => statement.$type === 'ReturnStatement').length;
      if (returnCount !== 1) throw new UnsupportedLangiumNodeError('Expression-form for loop requires exactly one return');
      return {
        type: 'forExpression',
        variable: loop.variable,
        iterable: adaptExpression(loop.iterable, blockStart, expressionSource, sourceText),
        body: loop.body.map(statement => adaptFunctionBodyStatement(statement, blockStart, sourceText)),
        source: expressionSource
      };
    }
    case 'MatchExpression':
      return adaptMatchExpression(expression as MatchExpression, blockStart, sourceText);
    case 'UnaryExpression': {
      const unary = expression as UnaryExpression;
      return {
        type: 'unaryExpression',
        operator: unary.operator,
        argument: adaptExpression(unary.operand, blockStart, expressionSource, sourceText),
        source: expressionSource
      };
    }
    default:
      throw new UnsupportedLangiumNodeError(`Unsupported Langium expression: ${(expression as AstNode).$type}`);
  }
}

function adaptTypeReference(type: TypeReference, blockStart: SourceLocation): TypeReferenceNode {
  const source = sourceLocation(type, blockStart);
  let result: TypeReferenceNode = { type: 'namedType', name: type.name, source };
  for (const suffix of type.suffixes) {
    if (suffix === '?' && result.type === 'nullableType') {
      throw new UnsupportedLangiumNodeError('Duplicate nullable type suffix');
    }
    result = suffix === '[]'
      ? { type: 'listType', element: result, source }
      : { type: 'nullableType', element: result, source };
  }
  return result;
}

function sourceLocation(node: AstNode, blockStart: SourceLocation): SourceLocation {
  const position = node.$cstNode?.range.start;
  if (!position) return blockStart;
  return {
    line: blockStart.line + position.line,
    column: position.line === 0 ? blockStart.column + position.character : position.character + 1
  };
}

function keywordLocation(node: AstNode, keyword: string, blockStart: SourceLocation, sourceText: string): SourceLocation {
  const cst = node.$cstNode;
  if (!cst) return blockStart;
  const text = sourceText.slice(cst.offset, cst.end);
  const relativeOffset = text.indexOf(keyword);
  return relativeOffset < 0 ? sourceLocation(node, blockStart) : offsetLocation(sourceText, cst.offset + relativeOffset, blockStart);
}

function propertyLocation(
  node: AstNode,
  keyword: string,
  propertyValue: string,
  blockStart: SourceLocation,
  sourceText: string
): SourceLocation {
  const cst = node.$cstNode;
  if (!cst) return sourceLocation(node, blockStart);
  const text = sourceText.slice(cst.offset, cst.end);
  const keywordEnd = text.indexOf(keyword) + keyword.length;
  const relativeOffset = text.indexOf(propertyValue, keywordEnd);
  return relativeOffset < keywordEnd
    ? sourceLocation(node, blockStart)
    : offsetLocation(sourceText, cst.offset + relativeOffset, blockStart);
}

function operatorLocation(node: BinaryExpression, blockStart: SourceLocation, sourceText: string): SourceLocation | undefined {
  const leftEnd = node.left.$cstNode?.end;
  const rightStart = node.right.$cstNode?.offset;
  if (leftEnd === undefined || rightStart === undefined) return undefined;
  const operatorOffset = sourceText.slice(leftEnd, rightStart).indexOf(node.operator);
  return operatorOffset < 0 ? undefined : offsetLocation(sourceText, leftEnd + operatorOffset, blockStart);
}

function offsetLocation(text: string, offset: number, blockStart: SourceLocation): SourceLocation {
  const before = text.slice(0, offset).split(/\r?\n/);
  return {
    line: blockStart.line + before.length - 1,
    column: before.length === 1 ? blockStart.column + before[0].length : before.at(-1)!.length + 1
  };
}

function identifierPathLocations(
  node: AstNode,
  path: readonly string[],
  blockStart: SourceLocation,
  sourceText: string
): SourceLocation[] {
  const cst = node.$cstNode;
  if (!cst) return path.map(() => sourceLocation(node, blockStart));
  let cursor = cst.offset;
  return path.map(segment => {
    const offset = sourceText.indexOf(segment, cursor);
    if (offset < cursor || offset >= cst.end) throw new UnsupportedLangiumNodeError(`Unable to locate namespace segment '${segment}'`);
    cursor = offset + segment.length;
    return offsetLocation(sourceText, offset, blockStart);
  });
}

function adaptListExpression(
  list: ListLiteral,
  blockStart: SourceLocation,
  expressionSource: SourceLocation,
  sourceText: string
): V02ExpressionNode {
  if (list.range) {
    const range = list.range as RangeExpression;
    return {
      type: 'rangeExpression',
      start: adaptExpression(range.start, blockStart, expressionSource, sourceText),
      end: adaptExpression(range.end, blockStart, expressionSource, sourceText),
      source: expressionSource
    };
  }
  return {
    type: 'listLiteral',
    elements: list.elements.map(element => adaptExpression(element, blockStart, expressionSource, sourceText)),
    source: expressionSource
  };
}

function adaptMatchExpression(
  match: MatchExpression,
  blockStart: SourceLocation,
  sourceText: string
): V02ExpressionNode {
  const matchSource = sourceLocation(match, blockStart);
  const cases: MatchCaseNode[] = match.cases.map(item => {
    const source = sourceLocation(item, blockStart);
    const nodeText = item.$cstNode?.text ?? '';
    const arrow = nodeText.indexOf('=>');
    const pattern = nodeText.slice('case'.length, arrow < 0 ? undefined : arrow).trim();
    const valueSource = tokenLocationAfter(item, item.$cstNode?.offset, pattern, blockStart, sourceText);
    const value = parseExpression(pattern, valueSource);
    if (value.type !== 'numberLiteral' && value.type !== 'stringLiteral' && value.type !== 'booleanLiteral') {
      throw new UnsupportedLangiumNodeError('Unsupported Langium match pattern');
    }
    return {
      value,
      expression: adaptExpression(item.expression, blockStart, sourceLocation(item.expression, blockStart), sourceText),
      source
    };
  });
  return {
    type: 'matchExpression',
    expression: adaptExpression(match.expression, blockStart, sourceLocation(match.expression, blockStart), sourceText),
    cases,
    defaultExpression: adaptExpression(
      match.default.expression,
      blockStart,
      sourceLocation(match.default.expression, blockStart),
      sourceText
    ),
    defaultSource: sourceLocation(match.default, blockStart),
    source: matchSource
  };
}

function tokenLocationAfter(
  node: AstNode,
  startOffset: number | undefined,
  token: string,
  blockStart: SourceLocation,
  sourceText: string
): SourceLocation | undefined {
  const cst = node.$cstNode;
  if (!cst || startOffset === undefined) return undefined;
  const offset = sourceText.indexOf(token, startOffset);
  return offset < 0 || offset >= cst.end ? undefined : offsetLocation(sourceText, offset, blockStart);
}

function adaptTypeDeclaration(
  declaration: LangiumTypeDeclaration,
  blockStart: SourceLocation,
  sourceText: string
): TypeDeclarationNode {
  const cstText = declaration.$cstNode?.text ?? '';
  const extendsOffset = cstText.indexOf('extends');
  const parents = declaration.parents.length
    ? identifierLocations(declaration, declaration.parents, sourceText, blockStart, extendsOffset + 'extends'.length)
      .map(parent => ({ name: parent.name, source: parent.source }))
    : undefined;
  return {
    type: 'typeDeclaration',
    name: declaration.name,
    nameSource: propertyLocation(declaration, 'type', declaration.name, blockStart, sourceText),
    fields: declaration.fields.map(field => ({
      name: field.name,
      optional: field.optional,
      annotation: adaptTypeReference(field.annotation, blockStart),
      ...(field.override ? {
        override: true,
        overrideSource: firstTokenLocation(field, 'override', blockStart, sourceText)
      } : {}),
      ...(field.defaultExpression ? {
        defaultExpression: adaptExpression(
          field.defaultExpression,
          blockStart,
          sourceLocation(field.defaultExpression, blockStart),
          sourceText
        )
      } : {}),
      source: firstTokenLocation(field, field.name, blockStart, sourceText)
    })),
    ...(parents ? { parents } : {}),
    ...(declaration.exported ? { exported: true } : {}),
    source: keywordLocation(declaration, 'type', blockStart, sourceText)
  };
}

function adaptEnumDeclaration(
  declaration: LangiumEnumDeclaration,
  blockStart: SourceLocation,
  sourceText: string
): EnumDeclarationNode {
  const cst = declaration.$cstNode;
  const cstText = cst?.text ?? '';
  const closeOffset = cstText.lastIndexOf('}');
  return {
    type: 'enumDeclaration',
    name: declaration.name,
    nameSource: propertyLocation(declaration, 'enum', declaration.name, blockStart, sourceText),
    members: declaration.members.map(member => ({
      name: member.name,
      nameSource: firstTokenLocation(member, member.name, blockStart, sourceText),
      ...(member.value ? {
        value: adaptExpression(member.value, blockStart, sourceLocation(member.value, blockStart), sourceText),
        valueSource: sourceLocation(member.value, blockStart)
      } : {})
    })),
    ...(closeOffset >= 0 && cst ? {
      closingSource: offsetLocation(sourceText, cst.offset + closeOffset, blockStart)
    } : {}),
    ...(declaration.exported ? { exported: true } : {}),
    source: keywordLocation(declaration, 'enum', blockStart, sourceText)
  };
}

function firstTokenLocation(node: AstNode, token: string, blockStart: SourceLocation, sourceText: string): SourceLocation {
  const cst = node.$cstNode;
  if (!cst) return sourceLocation(node, blockStart);
  const relativeOffset = cst.text.indexOf(token);
  return relativeOffset < 0
    ? sourceLocation(node, blockStart)
    : offsetLocation(sourceText, cst.offset + relativeOffset, blockStart);
}

function adaptFunctionDeclaration(
  declaration: LangiumFunctionDeclaration,
  blockStart: SourceLocation,
  sourceText: string
): FunctionDeclarationNode {
  const body = declaration.body;
  let adaptedBody: FunctionDeclarationNode['body'];
  if (body.$type === 'FunctionExpressionBody') {
    const expressionBody = body as LangiumFunctionExpressionBody;
    if (containsFunctionExpressionModuleDeclaration(expressionBody.expression)) {
      throw new UnsupportedLangiumNodeError('Function expression contains a module-scope declaration');
    }
    adaptedBody = {
      kind: 'expression',
      expression: adaptExpression(
        expressionBody.expression,
        blockStart,
        sourceLocation(expressionBody.expression, blockStart),
        sourceText
      )
    };
  } else {
    const blockBody = body as LangiumFunctionBlockBody;
    if (blockBody.statements.some(isProhibitedFunctionStatement)) {
      throw new UnsupportedLangiumNodeError('Function body contains a prohibited declaration');
    }
    const openingSource = firstTokenLocation(blockBody, '{', blockStart, sourceText);
    const closingSource = lastTokenLocation(blockBody, '}', blockStart, sourceText);
    adaptedBody = {
      kind: 'statements',
      statements: blockBody.statements.map(statement => adaptFunctionBodyStatement(statement, blockStart, sourceText)),
      source: openingSource,
      openingSource,
      closingSource
    };
  }
  return {
    type: 'functionDeclaration',
    name: declaration.name,
    parameters: declaration.parameters.map(parameter => ({
      name: parameter.name,
      annotation: adaptTypeReference(parameter.annotation, blockStart),
      source: firstTokenLocation(parameter, parameter.name, blockStart, sourceText)
    })),
    returnType: adaptTypeReference(declaration.returnType, blockStart),
    body: adaptedBody,
    ...(declaration.exported ? { exported: true } : {}),
    source: keywordLocation(declaration, 'fn', blockStart, sourceText)
  };
}

function adaptFunctionBodyStatement(
  statement: FunctionBodyStatement,
  blockStart: SourceLocation,
  sourceText: string
): StatementNode {
  if (statement.$type === 'ReturnStatement') {
    const expression = statement.expression;
    return {
      type: 'returnStatement',
      expression: adaptExpression(expression, blockStart, sourceLocation(expression, blockStart), sourceText),
      source: sourceLocation(statement, blockStart)
    };
  }
  return adaptStatement(statement, blockStart, sourceText);
}

function isProhibitedFunctionStatement(statement: FunctionBodyStatement): boolean {
  if (statement.$type === 'ImportDeclaration'
    || statement.$type === 'TypeDeclaration'
    || statement.$type === 'EnumDeclaration'
    || statement.$type === 'DimensionDeclaration'
    || statement.$type === 'UnitDeclaration'
    || statement.$type === 'InputDeclaration'
    || statement.$type === 'ShowStatement'
    || statement.$type === 'TableDeclaration'
    || statement.$type === 'ChartDeclaration'
    || statement.$type === 'DiagramDeclaration'
    || statement.$type === 'FunctionDeclaration'
    || statement.$type === 'ExportNamesDeclaration') return true;
  return 'exported' in statement && statement.exported;
}

function containsFunctionExpressionModuleDeclaration(node: AstNode): boolean {
  if (node.$type === 'DimensionDeclaration'
    || node.$type === 'UnitDeclaration'
    || node.$type === 'ExportNamesDeclaration') return true;
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (Array.isArray(value)) {
      if (value.some(item => isAstNodeValue(item) && containsFunctionExpressionModuleDeclaration(item))) return true;
    } else if (isAstNodeValue(value) && containsFunctionExpressionModuleDeclaration(value)) {
      return true;
    }
  }
  return false;
}

function isAstNodeValue(value: unknown): value is AstNode {
  return typeof value === 'object' && value !== null && '$type' in value;
}

function lastTokenLocation(node: AstNode, token: string, blockStart: SourceLocation, sourceText: string): SourceLocation {
  const cst = node.$cstNode;
  if (!cst) return sourceLocation(node, blockStart);
  const relativeOffset = cst.text.lastIndexOf(token);
  return relativeOffset < 0
    ? sourceLocation(node, blockStart)
    : offsetLocation(sourceText, cst.offset + relativeOffset, blockStart);
}

function adaptBracedIfStatement(
  conditional: LangiumBracedIfStatement,
  blockStart: SourceLocation,
  sourceText: string
): BracedIfStatementNode {
  const source = sourceLocation(conditional, blockStart);
  const locations = readIfBlocks(conditional.$cstNode?.text ?? '', source);
  return {
    type: 'bracedIfStatement',
    test: adaptExpression(conditional.test, blockStart, sourceLocation(conditional.test, blockStart), sourceText),
    consequent: conditional.consequent.map(statement => adaptStatement(statement, blockStart, sourceText)),
    ...(conditional.alternate.length ? {
      alternate: conditional.alternate.map(statement => adaptStatement(statement, blockStart, sourceText))
    } : {}),
    consequentSource: locations.consequentClosingSource,
    ...(locations.alternateClosingSource ? { alternateSource: locations.alternateClosingSource } : {}),
    source
  };
}

function containsUnsupportedLoopBody(statements: LangiumForStatement['body']): boolean {
  return statements.some(statement => {
    if (statement.$type === 'ForStatement'
      || statement.$type === 'ImportDeclaration'
      || statement.$type === 'TypeDeclaration'
      || statement.$type === 'EnumDeclaration'
      || statement.$type === 'FunctionDeclaration'
      || statement.$type === 'InputDeclaration'
      || statement.$type === 'ExportNamesDeclaration'
      || (statement.$type === 'VariableDeclaration' && statement.exported)) return true;
    if (statement.$type === 'BracedIfStatement') {
      return containsUnsupportedLoopBody(statement.consequent)
        || containsUnsupportedLoopBody(statement.alternate);
    }
    return false;
  });
}

function adaptTableDeclaration(
  declaration: LangiumTableDeclaration,
  blockStart: SourceLocation,
  sourceText: string
): TableDeclarationNode {
  const cstText = declaration.$cstNode?.text ?? '';
  const header = cstText.slice(0, cstText.indexOf('{'));
  return {
    type: 'tableDeclaration',
    name: declaration.name,
    binding: declaration.binding,
    bindingSource: relativeTokenLocation(declaration, header, declaration.binding, blockStart, sourceText, true),
    options: declaration.options.map(option => {
      const source = sourceLocation(option, blockStart);
      if (option.$type === 'TableTitle') {
        return { type: 'viewTitleOption', value: quotedValue(option as LangiumTableTitle, sourceText, blockStart), source };
      }
      const column = option as LangiumTableColumn;
      return {
        type: 'tableColumnOption',
        field: column.field,
        label: quotedValue(column, sourceText, blockStart),
        fieldSource: propertyLocation(column, 'column', column.field, blockStart, sourceText),
        source
      } satisfies TableColumnOptionNode;
    }),
    ...(declaration.exported ? { exported: true } : {}),
    source: sourceLocation(declaration, blockStart)
  };
}

function adaptChartDeclaration(
  declaration: LangiumChartDeclaration,
  blockStart: SourceLocation,
  sourceText: string
): ChartDeclarationNode {
  const cstText = declaration.$cstNode?.text ?? '';
  const header = cstText.slice(0, cstText.indexOf('{'));
  return {
    type: 'chartDeclaration',
    name: declaration.name,
    kind: declaration.kind,
    binding: declaration.binding,
    bindingSource: relativeTokenLocation(declaration, header, declaration.binding, blockStart, sourceText, true),
    options: declaration.options.map(option => {
      const source = sourceLocation(option, blockStart);
      switch (option.$type) {
        case 'ChartTitle':
          return { type: 'viewTitleOption', value: quotedValue(option as LangiumChartTitle, sourceText, blockStart), source };
        case 'ChartDescription':
          return { type: 'viewDescriptionOption', value: quotedValue(option as LangiumChartDescription, sourceText, blockStart), source };
        case 'ChartShowTable': {
          const showTable = option as LangiumChartShowTable;
          return {
            type: 'chartShowTableOption',
            expression: adaptExpression(showTable.expression, blockStart, sourceLocation(showTable.expression, blockStart), sourceText),
            source
          };
        }
        case 'ChartField': {
          const field = option as LangiumChartField;
          return {
            type: 'chartFieldOption',
            role: field.role,
            field: field.field,
            fieldSource: propertyLocation(field, field.role, field.field, blockStart, sourceText),
            source
          } satisfies ChartFieldOptionNode;
        }
        case 'ChartSeries': {
          const series = option as LangiumChartSeries;
          return {
            type: 'chartSeriesOption',
            ...(series.field ? {
              field: series.field,
              fieldSource: propertyLocation(series, 'series', series.field, blockStart, sourceText)
            } : {}),
            label: quotedValue(series, sourceText, blockStart),
            source
          } satisfies ChartSeriesOptionNode;
        }
        default:
          throw new UnsupportedLangiumNodeError(`Unsupported chart option: ${(option as AstNode).$type}`);
      }
    }),
    ...(declaration.exported ? { exported: true } : {}),
    source: sourceLocation(declaration, blockStart)
  };
}

function quotedValue(node: AstNode, sourceText: string, blockStart: SourceLocation): string {
  const raw = node.$cstNode?.text ?? '';
  const quote = raw.search(/["']/);
  if (quote < 0) throw new UnsupportedLangiumNodeError('Expected a quoted visualization label');
  const literal = raw.slice(quote).trim();
  const parsed = parseExpression(literal, offsetLocation(sourceText, (node.$cstNode?.offset ?? 0) + quote, blockStart));
  if (parsed.type !== 'stringLiteral') throw new UnsupportedLangiumNodeError('Visualization labels cannot interpolate');
  return parsed.value;
}

function relativeTokenLocation(
  node: AstNode,
  header: string,
  token: string,
  blockStart: SourceLocation,
  sourceText: string,
  last = false
): SourceLocation | undefined {
  const relativeOffset = last ? header.lastIndexOf(token) : header.indexOf(token);
  if (relativeOffset < 0 || !node.$cstNode) return undefined;
  return offsetLocation(sourceText, node.$cstNode.offset + relativeOffset, blockStart);
}

function adaptDiagramDeclaration(
  declaration: LangiumDiagramDeclaration,
  blockStart: SourceLocation,
  sourceText: string
): DiagramDeclarationNode {
  const result: DiagramDeclarationNode = {
    type: 'diagramDeclaration',
    name: declaration.name,
    nameSource: propertyLocation(declaration, 'diagram', declaration.name, blockStart, sourceText),
    properties: [],
    times: [],
    content: [],
    source: sourceLocation(declaration, blockStart)
  };
  for (const member of declaration.members) {
    if (member.$type === 'DiagramProperty') {
      result.properties.push(adaptDiagramProperty(member as LangiumDiagramProperty, blockStart, sourceText));
    } else if (member.$type === 'DiagramTime') {
      result.times.push(adaptDiagramTime(member as LangiumDiagramTime, blockStart, sourceText));
    } else {
      result.content.push(adaptDiagramContent(member as LangiumDiagramContent, blockStart, sourceText, false));
    }
  }
  return result;
}

function adaptDiagramProperty(
  property: LangiumDiagramProperty,
  blockStart: SourceLocation,
  sourceText: string
): DiagramPropertyNode {
  const expression = adaptExpression(property.expression, blockStart, sourceLocation(property.expression, blockStart), sourceText);
  return {
    name: property.name,
    expression,
    rawValue: property.expression.$cstNode?.text ?? '',
    nameSource: firstTokenLocation(property, property.name, blockStart, sourceText),
    valueSource: sourceLocation(property.expression, blockStart),
    source: sourceLocation(property, blockStart)
  };
}

function adaptDiagramTime(
  time: LangiumDiagramTime,
  blockStart: SourceLocation,
  sourceText: string
): DiagramTimeNode {
  const fromText = time.from.$cstNode?.text ?? '';
  const toText = time.to.$cstNode?.text ?? '';
  const durationText = time.duration.$cstNode?.text ?? '';
  return {
    name: time.name,
    nameSource: propertyLocation(time, 'time', time.name, blockStart, sourceText),
    from: adaptExpression(time.from, blockStart, sourceLocation(time.from, blockStart), sourceText),
    fromText,
    fromSource: sourceLocation(time.from, blockStart),
    to: adaptExpression(time.to, blockStart, sourceLocation(time.to, blockStart), sourceText),
    toText,
    toSource: sourceLocation(time.to, blockStart),
    duration: adaptExpression(time.duration, blockStart, sourceLocation(time.duration, blockStart), sourceText),
    durationText,
    durationSource: sourceLocation(time.duration, blockStart),
    source: sourceLocation(time, blockStart)
  };
}

function adaptDiagramContent(
  content: LangiumDiagramContent,
  blockStart: SourceLocation,
  sourceText: string,
  insideFor: boolean
): DiagramContentNode {
  switch (content.$type) {
    case 'DiagramElement': {
      const element = content as LangiumDiagramElement;
      return {
        type: 'diagramElement',
        primitive: element.primitive,
        name: element.name,
        nameSource: propertyLocation(element, element.primitive, element.name, blockStart, sourceText),
        properties: element.properties.map(property => adaptDiagramProperty(property, blockStart, sourceText)),
        source: sourceLocation(element, blockStart)
      } satisfies DiagramElementNode;
    }
    case 'DiagramForBlock': {
      if (insideFor) throw new UnsupportedLangiumNodeError('Nested diagram loops use legacy diagnostics');
      const loop = content as LangiumDiagramForBlock;
      return {
        type: 'diagramForBlock',
        variable: loop.variable,
        variableSource: propertyLocation(loop, 'for', loop.variable, blockStart, sourceText),
        iterable: adaptExpression(loop.iterable, blockStart, sourceLocation(loop.iterable, blockStart), sourceText),
        iterableText: loop.iterable.$cstNode?.text ?? '',
        iterableSource: sourceLocation(loop.iterable, blockStart),
        content: loop.content.map(child => adaptDiagramContent(child, blockStart, sourceText, true)),
        openSource: firstTokenLocation(loop, '{', blockStart, sourceText),
        closeSource: lastTokenLocation(loop, '}', blockStart, sourceText),
        source: sourceLocation(loop, blockStart)
      } satisfies DiagramForBlockNode;
    }
    case 'DiagramIfBlock': {
      const conditional = content as LangiumDiagramIfBlock;
      const source = sourceLocation(conditional, blockStart);
      const blocks = readIfBlocks(conditional.$cstNode?.text ?? '', source);
      return {
        type: 'diagramIfBlock',
        test: adaptExpression(conditional.test, blockStart, sourceLocation(conditional.test, blockStart), sourceText),
        testText: conditional.test.$cstNode?.text ?? '',
        testSource: sourceLocation(conditional.test, blockStart),
        consequent: conditional.consequent.map(child => adaptDiagramContent(child, blockStart, sourceText, insideFor)),
        ...(conditional.alternate.length ? {
          alternate: conditional.alternate.map(child => adaptDiagramContent(child, blockStart, sourceText, insideFor))
        } : {}),
        consequentOpenSource: blocks.consequentOpenSource,
        consequentCloseSource: blocks.consequentClosingSource,
        ...(blocks.alternate === undefined ? {} : {
          elseSource: blocks.elseSource,
          alternateOpenSource: blocks.alternateOpenSource,
          alternateCloseSource: blocks.alternateClosingSource
        }),
        source
      } satisfies DiagramIfBlockNode;
    }
    default:
      throw new UnsupportedLangiumNodeError(`Unsupported diagram content: ${(content as AstNode).$type}`);
  }
}