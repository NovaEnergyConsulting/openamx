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
exports.analyzeEditorDocument = analyzeEditorDocument;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const vscode = __importStar(require("vscode"));
const errors_1 = require("../../../src/diagnostics/errors");
const parseDocument_1 = require("../../../src/parser/parseDocument");
const moduleAnalysis_1 = require("../../../src/editor/moduleAnalysis");
/** VS Code owns disk and open-buffer access; parsing and checking are shared with desktop. */
function analyzeEditorDocument(text, entryFile) {
    let imports = false;
    try {
        imports = (0, parseDocument_1.parseDocumentText)(text).nodes.flatMap(node => node.type === 'executableCodeBlock' ? node.statements : [])
            .some(statement => statement.type === 'importDeclaration');
    }
    catch { /* Shared analysis owns parser diagnostics. */ }
    let canonicalEntry = entryFile;
    if (imports && entryFile) {
        try {
            canonicalEntry = fs.realpathSync(entryFile);
        }
        catch {
            throw new errors_1.AmxError({ code: 'AMX5001', message: `Entry module '${entryFile}' could not be read`, file: entryFile });
        }
    }
    let importRoot = canonicalEntry ? path.dirname(canonicalEntry) : undefined;
    if (entryFile) {
        const workspaceFolder = vscode.workspace.getWorkspaceFolder(vscode.Uri.file(entryFile));
        if (workspaceFolder) {
            try {
                importRoot = fs.realpathSync(workspaceFolder.uri.fsPath);
            }
            catch {
                throw new errors_1.AmxError({ code: 'AMX5001', message: `Workspace root '${workspaceFolder.uri.fsPath}' could not be read`, file: entryFile });
            }
        }
    }
    return (0, moduleAnalysis_1.analyzeEditorModules)(text, canonicalEntry, imports ? (_fromFile, targetPath, importNode) => {
        if (!importRoot)
            throw new errors_1.AmxError({ code: 'AMX5001', message: 'Local imports require a saved file in the workspace', file: entryFile, line: importNode.pathSource?.line, column: importNode.pathSource?.column });
        const relativeTarget = path.relative(importRoot, targetPath);
        if (relativeTarget === '' || relativeTarget === '..' || relativeTarget.startsWith(`..${path.sep}`) || path.isAbsolute(relativeTarget)) {
            throw new errors_1.AmxError({ code: 'AMX5001', message: `Module '${importNode.path}' resolves outside the workspace`, file: _fromFile, line: importNode.pathSource?.line, column: importNode.pathSource?.column });
        }
        let segment = importRoot;
        for (const part of relativeTarget.split(path.sep)) {
            segment = path.join(segment, part);
            try {
                if (fs.lstatSync(segment).isSymbolicLink()) {
                    throw new errors_1.AmxError({ code: 'AMX5001', message: `Module '${importNode.path}' uses a symbolic link`, file: _fromFile, line: importNode.pathSource?.line, column: importNode.pathSource?.column });
                }
            }
            catch (error) {
                if (error instanceof errors_1.AmxError)
                    throw error;
                throw new errors_1.AmxError({ code: 'AMX5001', message: `Module '${importNode.path}' could not be found`, file: _fromFile, line: importNode.pathSource?.line, column: importNode.pathSource?.column });
            }
        }
        let canonical;
        try {
            canonical = fs.realpathSync(targetPath);
        }
        catch {
            throw new errors_1.AmxError({ code: 'AMX5001', message: `Module '${importNode.path}' could not be found`, file: _fromFile, line: importNode.pathSource?.line, column: importNode.pathSource?.column });
        }
        const relation = path.relative(importRoot, canonical);
        if (!relation || relation.startsWith('..') || path.isAbsolute(relation)) {
            throw new errors_1.AmxError({ code: 'AMX5001', message: `Module '${importNode.path}' resolves outside the workspace`, file: _fromFile, line: importNode.pathSource?.line, column: importNode.pathSource?.column });
        }
        const openDocument = vscode.workspace.textDocuments.find(document => {
            if (document.uri.scheme !== 'file')
                return false;
            try {
                return fs.realpathSync(document.uri.fsPath) === canonical;
            }
            catch {
                return false;
            }
        });
        return { file: canonical, text: openDocument?.getText() ?? fs.readFileSync(canonical, 'utf8') };
    } : undefined, importRoot);
}
