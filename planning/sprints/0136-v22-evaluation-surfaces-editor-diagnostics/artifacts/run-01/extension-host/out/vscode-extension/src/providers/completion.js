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
exports.registerCompletionProvider = registerCompletionProvider;
const vscode = __importStar(require("vscode"));
const completion_1 = require("../../../src/editor/completion");
const moduleAnalysis_1 = require("./moduleAnalysis");
const kinds = {
    keyword: vscode.CompletionItemKind.Keyword,
    function: vscode.CompletionItemKind.Function,
    class: vscode.CompletionItemKind.Class,
    variable: vscode.CompletionItemKind.Variable,
    reference: vscode.CompletionItemKind.Reference,
    field: vscode.CompletionItemKind.Field
};
function registerCompletionProvider() {
    return vscode.languages.registerCompletionItemProvider('amx', {
        provideCompletionItems(document, position) {
            const text = document.getText();
            const cursorOffset = document.offsetAt(position);
            const prepared = (0, completion_1.prepareEditorCompletion)(text, cursorOffset);
            if (!prepared)
                return undefined;
            let analysis;
            try {
                const entryFile = document.uri.scheme === 'file' ? document.uri.fsPath : undefined;
                analysis = (0, moduleAnalysis_1.analyzeEditorDocument)(prepared.text, entryFile);
            }
            catch {
                analysis = undefined;
            }
            return (0, completion_1.editorCompletionFacts)(prepared.text, cursorOffset, prepared.document, analysis, text)
                .map(item => new vscode.CompletionItem(item.label, kinds[item.kind]));
        }
    });
}
