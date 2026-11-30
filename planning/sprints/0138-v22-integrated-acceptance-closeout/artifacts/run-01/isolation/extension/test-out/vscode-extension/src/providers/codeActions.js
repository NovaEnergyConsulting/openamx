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
exports.registerCodeActions = registerCodeActions;
const vscode = __importStar(require("vscode"));
const parseDocument_1 = require("../../../src/parser/parseDocument");
const refactoring_1 = require("../../../src/editor/refactoring");
function registerCodeActions() {
    const pending = new WeakMap();
    return vscode.languages.registerCodeActionsProvider('amx', {
        provideCodeActions(document, _range, context) {
            const revision = document.version;
            let parsed;
            try {
                parsed = (0, parseDocument_1.parseDocumentText)(document.getText());
            }
            catch {
                return [];
            }
            const source = document.getText();
            const facts = (0, refactoring_1.editorCodeActionFacts)(source, parsed, context.diagnostics.map(item => ({
                code: String(item.code ?? ''), message: item.message,
                from: document.offsetAt(item.range.start), to: document.offsetAt(item.range.end)
            })));
            const actions = [];
            for (const fact of facts) {
                const range = new vscode.Range(document.positionAt(fact.from), document.positionAt(fact.to));
                const oldText = source.slice(fact.from, fact.to);
                const diagnostic = context.diagnostics.find(item => item.code === fact.code && item.message === `Unknown or not-yet-declared visualization '${oldText}'` && item.range.contains(range.start));
                if (!diagnostic || document.version !== revision || document.getText(range) !== oldText)
                    continue;
                const action = new vscode.CodeAction(fact.title, vscode.CodeActionKind.QuickFix);
                action.diagnostics = [diagnostic];
                action.isPreferred = false;
                pending.set(action, { document, version: revision, range, oldText, replacement: fact.replacement, diagnostic });
                actions.push(action);
            }
            return actions;
        },
        resolveCodeAction(action) {
            const request = pending.get(action);
            if (!request)
                return action;
            const { document, version, range, oldText, replacement, diagnostic } = request;
            if (document.version !== version || document.getText(range) !== oldText ||
                !vscode.languages.getDiagnostics(document.uri).some(item => item.code === diagnostic.code
                    && item.message === diagnostic.message && item.range.isEqual(diagnostic.range))) {
                action.disabled = { reason: 'The document or diagnostic changed' };
                return action;
            }
            const edit = new vscode.WorkspaceEdit();
            edit.replace(document.uri, range, replacement);
            action.edit = edit;
            return action;
        }
    }, { providedCodeActionKinds: [vscode.CodeActionKind.QuickFix] });
}
