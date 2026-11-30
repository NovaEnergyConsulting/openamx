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
exports.createDiagnostics = createDiagnostics;
exports.updateDiagnostics = updateDiagnostics;
exports.publishErrorDiagnostics = publishErrorDiagnostics;
exports.clearDiagnosticsForDocument = clearDiagnosticsForDocument;
const vscode = __importStar(require("vscode"));
const errors_1 = require("../../../src/diagnostics/errors");
const parseFrontMatter_1 = require("../../../src/parser/parseFrontMatter");
const moduleAnalysis_1 = require("./moduleAnalysis");
const publishedByEntry = new WeakMap();
function createDiagnostics() {
    return vscode.languages.createDiagnosticCollection('openamx');
}
function updateDiagnostics(collection, document) {
    if (document.languageId !== 'amx')
        return;
    const entryKey = document.uri.toString();
    const published = publishedByEntry.get(collection) ?? new Map();
    publishedByEntry.set(collection, published);
    clearEntryDiagnostics(collection, published, entryKey);
    if ((0, parseFrontMatter_1.parseFrontMatter)(document.getText()).error) {
        return;
    }
    try {
        const entryFile = document.uri.scheme === 'file' ? document.uri.fsPath : undefined;
        (0, moduleAnalysis_1.analyzeEditorDocument)(document.getText(), entryFile);
    }
    catch (error) {
        publishErrorDiagnostics(collection, document, error);
    }
}
function publishErrorDiagnostics(collection, document, error) {
    const entryKey = document.uri.toString();
    const published = publishedByEntry.get(collection) ?? new Map();
    publishedByEntry.set(collection, published);
    clearEntryDiagnostics(collection, published, entryKey);
    const issues = error instanceof errors_1.AmxError && error.diagnostics?.length
        ? error.diagnostics
        : [error];
    const byTarget = new Map();
    for (const issue of issues) {
        const targetUri = issue.file ? vscode.Uri.file(issue.file) : document.uri;
        const targetDocument = targetUri.toString() === document.uri.toString()
            ? document
            : vscode.workspace.textDocuments.find(item => item.uri.toString() === targetUri.toString());
        const line = Math.max(0, (issue.line ?? 1) - 1);
        const column = Math.max(0, (issue.column ?? 1) - 1);
        const lineLength = targetDocument && line < targetDocument.lineCount
            ? targetDocument.lineAt(line).text.length
            : column + 1;
        const position = new vscode.Position(line, Math.min(column, lineLength));
        const range = new vscode.Range(position, new vscode.Position(line, Math.min(column + 1, lineLength)));
        const diagnostic = new vscode.Diagnostic(range, issue.message, vscode.DiagnosticSeverity.Error);
        diagnostic.code = issue.code;
        diagnostic.source = 'OpenAMX';
        const targetKey = targetUri.toString();
        const targetDiagnostics = byTarget.get(targetKey) ?? [];
        targetDiagnostics.push(diagnostic);
        byTarget.set(targetKey, targetDiagnostics);
    }
    published.set(entryKey, byTarget);
    publishTargets(collection, published, byTarget.keys());
}
function clearDiagnosticsForDocument(collection, document) {
    const published = publishedByEntry.get(collection);
    if (published)
        clearEntryDiagnostics(collection, published, document.uri.toString());
}
function clearEntryDiagnostics(collection, published, entryKey) {
    const previous = published.get(entryKey);
    if (!previous)
        return;
    published.delete(entryKey);
    publishTargets(collection, published, previous.keys());
}
function publishTargets(collection, published, targetKeys) {
    for (const targetKey of targetKeys) {
        const merged = new Map();
        for (const outputs of published.values()) {
            const ownerDiagnostics = new Map();
            for (const diagnostic of outputs.get(targetKey) ?? []) {
                const key = JSON.stringify([
                    diagnostic.code, diagnostic.message, diagnostic.source, diagnostic.severity,
                    diagnostic.range.start.line, diagnostic.range.start.character,
                    diagnostic.range.end.line, diagnostic.range.end.character
                ]);
                const item = ownerDiagnostics.get(key);
                if (item)
                    item.count++;
                else
                    ownerDiagnostics.set(key, { diagnostic, count: 1 });
            }
            for (const [key, item] of ownerDiagnostics) {
                const existing = merged.get(key);
                if (!existing)
                    merged.set(key, item);
                else
                    existing.count = Math.max(existing.count, item.count);
            }
        }
        const diagnostics = [...merged.values()].flatMap(({ diagnostic, count }) => Array.from({ length: count }, () => diagnostic));
        const targetUri = vscode.Uri.parse(targetKey);
        if (diagnostics.length)
            collection.set(targetUri, diagnostics);
        else
            collection.delete(targetUri);
    }
}
