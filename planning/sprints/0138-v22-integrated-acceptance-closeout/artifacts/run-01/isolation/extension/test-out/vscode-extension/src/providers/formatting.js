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
exports.registerFormattingProvider = registerFormattingProvider;
const vscode = __importStar(require("vscode"));
const parseDocument_1 = require("../../../src/parser/parseDocument");
const formatAmx_1 = require("../../../src/formatter/formatAmx");
function registerFormattingProvider() {
    return vscode.languages.registerDocumentFormattingEditProvider('amx', {
        provideDocumentFormattingEdits(document) {
            let parsed;
            try {
                parsed = (0, parseDocument_1.parseDocumentText)(document.getText());
            }
            catch {
                return [];
            }
            const edits = [];
            for (const node of parsed.nodes) {
                if (node.type !== 'executableCodeBlock' || !node.source)
                    continue;
                const start = document.offsetAt(new vscode.Position(node.source.line, 0));
                const range = new vscode.Range(document.positionAt(start), document.positionAt(start + node.content.length));
                const canonical = (0, formatAmx_1.formatAmx)(node.content);
                const formatted = document.eol === vscode.EndOfLine.CRLF
                    ? canonical.replace(/\n/g, '\r\n')
                    : canonical;
                if (formatted !== node.content)
                    edits.push(vscode.TextEdit.replace(range, formatted));
            }
            return edits;
        }
    });
}
