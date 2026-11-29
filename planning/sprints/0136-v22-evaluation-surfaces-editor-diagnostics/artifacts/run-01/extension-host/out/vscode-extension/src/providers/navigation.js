"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerNavigationProviders = registerNavigationProviders;
const fs = __importStar(require("fs"));
const vscode = __importStar(require("vscode"));
const parseDocument_1 = require("../../../src/parser/parseDocument");
const moduleAnalysis_1 = require("./moduleAnalysis");
const symbolRanges_1 = require("./symbolRanges");
const symbols_1 = require("../../../src/editor/symbols");
const refactoring_1 = require("../../../src/editor/refactoring");
function statements(document) {
    return document.nodes.flatMap(node => node.type === 'executableCodeBlock' ? node.statements : []);
}
function typeText(type) {
    if (type.kind === 'named')
        return type.name;
    if (type.kind === 'measurement')
        return 'measurement';
    if (type.kind === 'null')
        return 'null';
    return `${typeText(type.element)}${type.kind === 'list' ? '[]' : '?'}`;
}
function declaration(document, statement) {
    if (!('name' in statement))
        return undefined;
    const range = (0, symbolRanges_1.declarationRange)(document, statement);
    if (!range)
        return undefined;
    const kind = statement.type === 'variableDeclaration' ? 'binding' : statement.type.replace('Declaration', '');
    const detail = statement.type === 'functionDeclaration'
        ? `fn ${statement.name}(${statement.parameters.map(param => `${param.name}: ${param.annotation.name ?? param.annotation.type}`).join(', ')}): ${statement.returnType.name ?? statement.returnType.type}`
        : statement.type === 'variableDeclaration' || statement.type === 'inputDeclaration'
            ? `${kind} ${statement.name}${statement.annotation ? `: ${statement.annotation.name ?? statement.annotation.type}` : ''}`
            : `${kind} ${statement.name}`;
    return { range, target: new vscode.Location(document.uri, range), declaration: true, kind, detail };
}
function openDocument(file) {
    let canonical;
    try {
        canonical = fs.realpathSync(file);
    }
    catch {
        return undefined;
    }
    return vscode.workspace.textDocuments.find(document => {
        if (document.uri.scheme !== 'file')
            return false;
        try {
            return fs.realpathSync(document.uri.fsPath) === canonical;
        }
        catch {
            return false;
        }
    });
}
async function graphDocuments(document, analysis) {
    const documents = new Map();
    if (!analysis?.modules)
        return documents;
    for (const file of analysis.modules.keys()) {
        documents.set(file, openDocument(file) ?? await vscode.workspace.openTextDocument(vscode.Uri.file(file)));
    }
    return documents;
}
async function occurrences(document) {
    let parsed;
    try {
        parsed = (0, parseDocument_1.parseDocumentText)(document.getText());
    }
    catch {
        return new Map();
    }
    let analysis;
    try {
        analysis = (0, moduleAnalysis_1.analyzeEditorDocument)(document.getText(), document.uri.scheme === 'file' ? document.uri.fsPath : undefined);
    }
    catch { /* Local parsed facts remain usable. */ }
    const files = await graphDocuments(document, analysis);
    const entry = document.uri.scheme === 'file' ? fs.realpathSync(document.uri.fsPath) : document.uri.toString();
    files.set(entry, document);
    const result = new Map();
    const moduleSources = new Map([...files].map(([file, current]) => [file, current.getText()]));
    const facts = (0, symbols_1.editorSymbolFacts)(document.getText(), entry, parsed, analysis, moduleSources);
    for (const [file, current] of files)
        result.set(file, { document: current, items: [] });
    for (const fact of facts) {
        const sourceDocument = files.get(fact.file);
        const targetDocument = files.get(fact.target.file);
        if (!sourceDocument || !targetDocument)
            continue;
        const range = new vscode.Range(sourceDocument.positionAt(fact.from), sourceDocument.positionAt(fact.to));
        const targetRange = new vscode.Range(targetDocument.positionAt(fact.target.from), targetDocument.positionAt(fact.target.to));
        result.get(fact.file).items.push({ range, target: new vscode.Location(targetDocument.uri, targetRange), declaration: fact.declaration,
            kind: fact.kind, detail: fact.detail, origin: fact.origin });
    }
    return result;
}
function at(items, position) {
    return items.find(item => item.range.contains(position) && !item.range.end.isEqual(position));
}
function symbolKind(statement) {
    switch (statement.type) {
        case 'typeDeclaration': return vscode.SymbolKind.Struct;
        case 'enumDeclaration': return vscode.SymbolKind.Enum;
        case 'functionDeclaration': return vscode.SymbolKind.Function;
        case 'inputDeclaration': return vscode.SymbolKind.Variable;
        case 'tableDeclaration':
        case 'chartDeclaration': return vscode.SymbolKind.Object;
        case 'diagramDeclaration': return vscode.SymbolKind.Object;
        default: return vscode.SymbolKind.Variable;
    }
}
function registerNavigationProviders() {
    const selector = 'amx';
    return [
        vscode.languages.registerHoverProvider(selector, {
            async provideHover(document, position) {
                const found = at((await occurrences(document)).get(document.uri.scheme === 'file' ? fs.realpathSync(document.uri.fsPath) : document.uri.toString())?.items ?? [], position);
                if (!found)
                    return undefined;
                const text = `${found.detail}${found.origin ? `\nImported from ${found.origin}` : ''}`;
                return new vscode.Hover(new vscode.MarkdownString().appendText(text), found.range);
            }
        }),
        vscode.languages.registerDefinitionProvider(selector, {
            async provideDefinition(document, position) {
                const found = at((await occurrences(document)).get(document.uri.scheme === 'file' ? fs.realpathSync(document.uri.fsPath) : document.uri.toString())?.items ?? [], position);
                return found?.target;
            }
        }),
        vscode.languages.registerDocumentSymbolProvider(selector, {
            provideDocumentSymbols(document) {
                let parsed;
                try {
                    parsed = (0, parseDocument_1.parseDocumentText)(document.getText());
                }
                catch {
                    return [];
                }
                const symbols = [];
                for (const statement of statements(parsed)) {
                    if (!('name' in statement) || statement.type === 'showStatement' || statement.type === 'assignmentStatement' || statement.type === 'compoundAssignmentStatement')
                        continue;
                    const range = (0, symbolRanges_1.declarationRange)(document, statement);
                    if (!range)
                        continue;
                    const symbol = new vscode.DocumentSymbol(statement.name, '', symbolKind(statement), range, range);
                    if (statement.type === 'typeDeclaration') {
                        for (const field of statement.fields) {
                            const fieldRange = (0, symbolRanges_1.tokenRange)(document, field.source, field.name);
                            if (fieldRange)
                                symbol.children.push(new vscode.DocumentSymbol(field.name, '', vscode.SymbolKind.Field, fieldRange, fieldRange));
                        }
                    }
                    else if (statement.type === 'enumDeclaration') {
                        for (const member of statement.members) {
                            const memberRange = (0, symbolRanges_1.tokenRange)(document, member.nameSource, member.name);
                            if (memberRange)
                                symbol.children.push(new vscode.DocumentSymbol(member.name, '', vscode.SymbolKind.EnumMember, memberRange, memberRange));
                        }
                    }
                    else if (statement.type === 'diagramDeclaration') {
                        for (const time of statement.times) {
                            const timeRange = (0, symbolRanges_1.tokenRange)(document, time.nameSource, time.name);
                            if (timeRange)
                                symbol.children.push(new vscode.DocumentSymbol(time.name, 'diagram-local time', vscode.SymbolKind.Variable, timeRange, timeRange));
                        }
                        for (const element of statement.content) {
                            if (element.type !== 'diagramElement')
                                continue;
                            const elementRange = (0, symbolRanges_1.tokenRange)(document, element.nameSource, element.name);
                            if (elementRange)
                                symbol.children.push(new vscode.DocumentSymbol(element.name, element.primitive, vscode.SymbolKind.Object, elementRange, elementRange));
                        }
                    }
                    if (symbol.children.length)
                        symbol.range = new vscode.Range(range.start, symbol.children[symbol.children.length - 1].range.end);
                    symbols.push(symbol);
                }
                return symbols;
            }
        }),
        vscode.languages.registerReferenceProvider(selector, {
            async provideReferences(document, position, context) {
                const graph = await occurrences(document);
                const current = graph.get(document.uri.scheme === 'file' ? fs.realpathSync(document.uri.fsPath) : document.uri.toString());
                const found = at(current?.items ?? [], position);
                if (!found)
                    return [];
                const matches = [];
                for (const { document: source, items } of graph.values()) {
                    for (const item of items) {
                        if (item.target.uri.toString() === found.target.uri.toString() && item.target.range.isEqual(found.target.range)
                            && (context.includeDeclaration || !item.declaration))
                            matches.push(new vscode.Location(source.uri, item.range));
                    }
                }
                return matches;
            }
        }),
        vscode.languages.registerRenameProvider(selector, {
            async prepareRename(document, position) {
                const graph = await occurrences(document);
                const current = graph.get(document.uri.scheme === 'file' ? fs.realpathSync(document.uri.fsPath) : document.uri.toString());
                const found = at(current?.items ?? [], position);
                return found ? { range: found.range, placeholder: document.getText(found.range) } : undefined;
            },
            async provideRenameEdits(document, position, newName, token) {
                if (!(0, refactoring_1.isSafeRenameIdentifier)(newName))
                    return undefined;
                const graph = await occurrences(document);
                if (token.isCancellationRequested)
                    return undefined;
                const entry = document.uri.scheme === 'file' ? fs.realpathSync(document.uri.fsPath) : document.uri.toString();
                const found = at(graph.get(entry)?.items ?? [], position);
                if (!found)
                    return undefined;
                const oldName = document.getText(found.range);
                if (oldName === newName)
                    return new vscode.WorkspaceEdit();
                for (const { document: source } of graph.values()) {
                    let parsed;
                    try {
                        parsed = (0, parseDocument_1.parseDocumentText)(source.getText());
                    }
                    catch {
                        return undefined;
                    }
                    for (const statement of statements(parsed)) {
                        if ('name' in statement && statement.name === newName)
                            return undefined;
                        if (statement.type === 'importDeclaration' && statement.names.some(item => item.name === newName))
                            return undefined;
                    }
                }
                const edit = new vscode.WorkspaceEdit();
                let count = 0;
                for (const { document: source, items } of graph.values()) {
                    for (const item of items) {
                        if (item.target.uri.toString() !== found.target.uri.toString() || !item.target.range.isEqual(found.target.range))
                            continue;
                        if (source.getText(item.range) !== oldName)
                            return undefined;
                        edit.replace(source.uri, item.range, newName);
                        count++;
                    }
                }
                return count ? edit : undefined;
            }
        })
    ];
}
