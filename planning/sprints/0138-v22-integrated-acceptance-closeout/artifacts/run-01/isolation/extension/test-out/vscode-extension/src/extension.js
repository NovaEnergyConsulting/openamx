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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const completion_1 = require("./providers/completion");
const diagnostics_1 = require("./providers/diagnostics");
const formatting_1 = require("./providers/formatting");
const navigation_1 = require("./providers/navigation");
const codeActions_1 = require("./providers/codeActions");
function activate(context) {
    const diagnostics = (0, diagnostics_1.createDiagnostics)();
    context.subscriptions.push(diagnostics);
    context.subscriptions.push((0, formatting_1.registerFormattingProvider)());
    context.subscriptions.push((0, completion_1.registerCompletionProvider)());
    context.subscriptions.push(...(0, navigation_1.registerNavigationProviders)());
    context.subscriptions.push((0, codeActions_1.registerCodeActions)());
    const update = (document) => (0, diagnostics_1.updateDiagnostics)(diagnostics, document);
    for (const document of vscode.workspace.textDocuments)
        update(document);
    context.subscriptions.push(vscode.workspace.onDidOpenTextDocument(update));
    context.subscriptions.push(vscode.workspace.onDidChangeTextDocument(event => {
        update(event.document);
        for (const document of vscode.workspace.textDocuments) {
            if (document.languageId === 'amx' && document.uri.toString() !== event.document.uri.toString())
                update(document);
        }
    }));
    context.subscriptions.push(vscode.window.onDidChangeActiveTextEditor(editor => {
        if (editor)
            update(editor.document);
    }));
    context.subscriptions.push(vscode.workspace.onDidCloseTextDocument(document => (0, diagnostics_1.clearDiagnosticsForDocument)(diagnostics, document)));
}
function deactivate() { }
