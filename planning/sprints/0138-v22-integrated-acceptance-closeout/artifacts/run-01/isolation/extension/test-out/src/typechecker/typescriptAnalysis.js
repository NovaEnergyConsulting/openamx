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
exports.checkTypeScriptBlock = checkTypeScriptBlock;
const ts = __importStar(require("typescript"));
const errors_1 = require("../diagnostics/errors");
const bridgeReservedTypeNames = new Set(['Array']);
function declarationIdentifiers(statement) {
    const identifiers = [];
    const collectBindingName = (name) => {
        if (ts.isIdentifier(name)) {
            identifiers.push(name);
            return;
        }
        for (const element of name.elements) {
            if (ts.isOmittedExpression(element))
                continue;
            collectBindingName(element.name);
        }
    };
    if (ts.isVariableStatement(statement)) {
        for (const declaration of statement.declarationList.declarations)
            collectBindingName(declaration.name);
    }
    else if (ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement)
        || ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement)
        || ts.isEnumDeclaration(statement) || ts.isModuleDeclaration(statement)) {
        if (statement.name && ts.isIdentifier(statement.name))
            identifiers.push(statement.name);
    }
    return identifiers;
}
function typeReferenceText(reference, view, dateTimeName, seen = new Set(), readonlyArrays = false) {
    if (reference.type === 'listType') {
        const element = reference.element && typeReferenceText(reference.element, view, dateTimeName, seen, readonlyArrays);
        return element ? readonlyArrays ? `ReadonlyArray<${element}>` : `${element}[]` : undefined;
    }
    if (reference.type === 'nullableType') {
        const element = reference.element && typeReferenceText(reference.element, view, dateTimeName, seen, readonlyArrays);
        return element ? `${element} | null` : undefined;
    }
    const name = reference.name;
    if (!name)
        return undefined;
    if (name === 'Number')
        return 'number';
    if (name === 'String')
        return 'string';
    if (name === 'Boolean')
        return 'boolean';
    if (name === 'DateTime')
        return dateTimeName;
    if (view.enums.has(name))
        return name;
    const declaration = view.types.get(name);
    if (!declaration || seen.has(name) || declaration.fields.some(field => field.optional))
        return undefined;
    const nextSeen = new Set(seen).add(name);
    for (const field of declaration.fields) {
        if (!typeReferenceText(field.annotation, view, dateTimeName, nextSeen, readonlyArrays))
            return undefined;
    }
    return name;
}
function checkedTypeText(type, view, dateTimeName, seen = new Set(), readonlyArrays = false) {
    switch (type.kind) {
        case 'named': {
            if (type.name === 'Number')
                return 'number';
            if (type.name === 'String')
                return 'string';
            if (type.name === 'Boolean')
                return 'boolean';
            if (type.name === 'DateTime')
                return dateTimeName;
            if (view.enums.has(type.name))
                return type.name;
            const declaration = view.types.get(type.name);
            if (!declaration || seen.has(type.name) || declaration.fields.some(field => field.optional))
                return undefined;
            const nextSeen = new Set(seen).add(type.name);
            for (const field of declaration.fields) {
                if (!typeReferenceText(field.annotation, view, dateTimeName, nextSeen, readonlyArrays))
                    return undefined;
            }
            return type.name;
        }
        case 'list': {
            const element = checkedTypeText(type.element, view, dateTimeName, seen, readonlyArrays);
            return element ? readonlyArrays ? `ReadonlyArray<${element}>` : `${element}[]` : undefined;
        }
        case 'nullable': {
            const element = checkedTypeText(type.element, view, dateTimeName, seen, readonlyArrays);
            return element ? `${element} | null` : undefined;
        }
        case 'measurement':
        case 'null': return undefined;
    }
}
function outputReferenceSupported(reference, view, seen = new Set()) {
    if (reference.type === 'listType' || reference.type === 'nullableType') {
        return !!reference.element && outputReferenceSupported(reference.element, view, seen);
    }
    const name = reference.name;
    if (!name || name === 'DateTime')
        return false;
    if (name === 'Number' || name === 'String' || name === 'Boolean' || view.enums.has(name))
        return true;
    const declaration = view.types.get(name);
    if (!declaration || seen.has(name) || declaration.fields.some(field => field.optional))
        return false;
    const nextSeen = new Set(seen).add(name);
    return declaration.fields.every(field => outputReferenceSupported(field.annotation, view, nextSeen));
}
function outputType(type, view, dateTimeName, seen = new Set()) {
    if (ts.isParenthesizedTypeNode(type))
        return outputType(type.type, view, dateTimeName, seen);
    if (type.kind === ts.SyntaxKind.NumberKeyword)
        return { kind: 'named', name: 'Number' };
    if (type.kind === ts.SyntaxKind.StringKeyword)
        return { kind: 'named', name: 'String' };
    if (type.kind === ts.SyntaxKind.BooleanKeyword)
        return { kind: 'named', name: 'Boolean' };
    if (ts.isArrayTypeNode(type)) {
        const element = outputType(type.elementType, view, dateTimeName, seen);
        return element ? { kind: 'list', element } : undefined;
    }
    if (ts.isUnionTypeNode(type)) {
        const nullTypes = type.types.filter(item => ts.isLiteralTypeNode(item) && item.literal.kind === ts.SyntaxKind.NullKeyword);
        if (type.types.length !== 2 || nullTypes.length !== 1)
            return undefined;
        const base = type.types.find(item => item !== nullTypes[0]);
        const element = base && outputType(base, view, dateTimeName, seen);
        return element ? { kind: 'nullable', element } : undefined;
    }
    if (!ts.isTypeReferenceNode(type) || !ts.isIdentifier(type.typeName))
        return undefined;
    const name = type.typeName.text;
    if (name === 'Array' && type.typeArguments?.length === 1) {
        const element = outputType(type.typeArguments[0], view, dateTimeName, seen);
        return element ? { kind: 'list', element } : undefined;
    }
    if (type.typeArguments?.length)
        return undefined;
    if (name === 'DateTime' || name === dateTimeName)
        return undefined;
    if (view.enums.has(name))
        return { kind: 'named', name };
    const declaration = view.types.get(name);
    if (!declaration || !outputReferenceSupported({ type: 'namedType', name }, view, seen))
        return undefined;
    return { kind: 'named', name };
}
function sourceLocation(block, sourceFile, offset) {
    const position = sourceFile.getLineAndCharacterOfPosition(Math.min(offset, sourceFile.text.length));
    return {
        line: block.contentSource.line + position.line,
        column: position.line === 0 ? block.contentSource.column + position.character : position.character + 1
    };
}
function makeIssue(block, sourceFile, offset, code, message, file) {
    const source = sourceLocation(block, sourceFile, offset);
    return {
        offset,
        diagnostic: { code, message, file, line: source.line, column: source.column }
    };
}
function hasModifier(node, kind) {
    return ts.canHaveModifiers(node) && (ts.getModifiers(node)?.some(modifier => modifier.kind === kind) ?? false);
}
function compilerPrelude(view, rawSource, file) {
    const identifiers = new Set();
    const collectIdentifiers = (node) => {
        if (ts.isIdentifier(node))
            identifiers.add(node.text);
        ts.forEachChild(node, collectIdentifiers);
    };
    collectIdentifiers(rawSource);
    const privateName = (base) => {
        let name = base;
        while (identifiers.has(name) || view.isNameVisible(name))
            name += '_';
        identifiers.add(name);
        return name;
    };
    const recordBrand = privateName('__openamx_record_brand');
    const dateTimeBrand = privateName('__openamx_datetime_brand');
    const dateTimeName = privateName('__OpenAmxDateTime');
    const lines = [
        `declare const ${recordBrand}: unique symbol;`,
        `declare const ${dateTimeBrand}: unique symbol;`,
        `type ${dateTimeName} = string & { readonly [${dateTimeBrand}]: true };`,
        `type DateTime = ${dateTimeName};`
    ];
    for (const [name, declaration] of view.types) {
        if (declaration.fields.some(field => field.optional))
            continue;
        const fields = declaration.fields.map(field => {
            const fieldType = typeReferenceText(field.annotation, view, dateTimeName, new Set(), true);
            return fieldType ? `  readonly ${JSON.stringify(field.name)}: ${fieldType};` : undefined;
        });
        if (fields.some(field => field === undefined))
            continue;
        lines.push(`interface ${name} {`);
        lines.push(`  readonly [${recordBrand}]: ${JSON.stringify(name)};`);
        lines.push(...fields);
        lines.push('}');
    }
    for (const [name, declaration] of view.enums) {
        const values = declaration.resolvedValues ?? [];
        if (values.length !== declaration.members.length)
            continue;
        lines.push(`declare enum ${name} {`);
        declaration.members.forEach((member, index) => {
            lines.push(`  ${JSON.stringify(member.name)} = ${JSON.stringify(values[index])},`);
        });
        lines.push('}');
    }
    for (const [name, type] of view.bindings) {
        const typeText = checkedTypeText(type, view, dateTimeName, new Set(), view.immutableNames.has(name));
        if (!typeText)
            continue;
        lines.push(`declare ${view.immutableNames.has(name) ? 'const' : 'let'} ${name}: ${typeText};`);
    }
    return { text: lines.join('\n'), dateTimeName };
}
function checkTypeScriptBlock(block, view, file) {
    const rawSource = ts.createSourceFile('__openamx_raw.ts', block.content, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
    const prelude = compilerPrelude(view, rawSource);
    const bodyFileName = ts.sys.resolvePath('__openamx_mixed_body.ts');
    const preludeFileName = ts.sys.resolvePath('__openamx_mixed_prelude.d.ts');
    const bodyText = `${block.content}\nexport {};`;
    const options = {
        noEmit: true,
        strict: true,
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
        moduleResolution: ts.ModuleResolutionKind.Bundler,
        noResolve: true,
        types: [],
        skipLibCheck: true
    };
    const host = ts.createCompilerHost(options);
    const virtualFiles = new Map([
        [bodyFileName, ts.createSourceFile(bodyFileName, bodyText, options.target, true, ts.ScriptKind.TS)],
        [preludeFileName, ts.createSourceFile(preludeFileName, prelude.text, options.target, true, ts.ScriptKind.TS)]
    ]);
    const normalize = (path) => ts.sys.resolvePath(path);
    const originalGetSourceFile = host.getSourceFile.bind(host);
    const originalFileExists = host.fileExists.bind(host);
    const originalReadFile = host.readFile.bind(host);
    host.getSourceFile = (path, languageVersionOrOptions, onError, shouldCreateNewSourceFile) => virtualFiles.get(normalize(path))
        ?? originalGetSourceFile(path, languageVersionOrOptions, onError, shouldCreateNewSourceFile);
    host.fileExists = path => virtualFiles.has(normalize(path)) || originalFileExists(path);
    host.readFile = path => virtualFiles.get(normalize(path))?.text ?? originalReadFile(path);
    const program = ts.createProgram([bodyFileName, preludeFileName], options, host);
    const bodySource = program.getSourceFile(bodyFileName);
    if (!bodySource)
        throw new Error('TypeScript compiler did not load the virtual body');
    const issues = [];
    const report = (node, code, message) => {
        issues.push(makeIssue(block, rawSource, node.getStart(rawSource), code, message, file));
    };
    const visitRestrictions = (node, functionDepth) => {
        const nestedFunctionDepth = functionDepth + (ts.isFunctionLike(node) ? 1 : 0);
        if (hasModifier(node, ts.SyntaxKind.AsyncKeyword)) {
            report(node, 'AMX3023', 'Async functions are not supported in TypeScript blocks');
        }
        if (node.kind === ts.SyntaxKind.ImportDeclaration || node.kind === ts.SyntaxKind.ExportDeclaration
            || node.kind === ts.SyntaxKind.ExportAssignment) {
            report(node, 'AMX3023', 'TypeScript module declarations are not supported in TypeScript blocks');
        }
        if (ts.isImportEqualsDeclaration(node)) {
            report(node, 'AMX3023', 'Import assignments are not supported in TypeScript blocks');
        }
        if (node.kind === ts.SyntaxKind.NamespaceExportDeclaration) {
            report(node, 'AMX3023', 'Namespace exports are not supported in TypeScript blocks');
        }
        if (ts.isModuleDeclaration(node)
            && (ts.isStringLiteral(node.name) || ts.isIdentifier(node.name) && node.name.text === 'global')) {
            report(node, 'AMX3023', 'Ambient module declarations and global augmentations are not supported in TypeScript blocks');
        }
        if (ts.isImportTypeNode(node)) {
            report(node, 'AMX3023', 'Import types are not supported in TypeScript blocks');
        }
        if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword) {
            report(node, 'AMX3023', 'Dynamic imports are not supported in TypeScript blocks');
        }
        if (ts.isMetaProperty(node) && node.keywordToken === ts.SyntaxKind.ImportKeyword) {
            report(node, 'AMX3023', 'import.meta is not supported in TypeScript blocks');
        }
        if (ts.isAwaitExpression(node) && functionDepth === 0) {
            report(node, 'AMX3023', 'Top-level await is not supported in TypeScript blocks');
        }
        if (hasModifier(node, ts.SyntaxKind.ExportKeyword) || hasModifier(node, ts.SyntaxKind.DefaultKeyword)) {
            report(node, 'AMX3023', 'Export declarations are not supported in TypeScript blocks');
        }
        ts.forEachChild(node, child => visitRestrictions(child, nestedFunctionDepth));
    };
    visitRestrictions(rawSource, 0);
    for (const statement of rawSource.statements) {
        for (const identifier of declarationIdentifiers(statement)) {
            if (view.isNameVisible(identifier.text) || bridgeReservedTypeNames.has(identifier.text)) {
                report(identifier, 'AMX3024', `TypeScript declaration '${identifier.text}' shadows a visible or bridge-reserved name`);
            }
        }
    }
    for (const diagnostic of [
        ...program.getSyntacticDiagnostics(bodySource),
        ...program.getSemanticDiagnostics(bodySource)
    ]) {
        if (diagnostic.start !== undefined && diagnostic.start > block.content.length)
            continue;
        const offset = diagnostic.start ?? 0;
        const source = sourceLocation(block, rawSource, offset);
        issues.push({
            offset,
            diagnostic: {
                code: `TS${diagnostic.code}`,
                message: ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'),
                file,
                line: source.line,
                column: source.column
            }
        });
    }
    const outputs = [];
    const outputNames = new Set();
    for (const statement of rawSource.statements) {
        if (!ts.isVariableStatement(statement))
            continue;
        const flags = statement.declarationList.flags;
        const isConst = (flags & ts.NodeFlags.Const) !== 0;
        const isLet = (flags & ts.NodeFlags.Let) !== 0;
        if (!isConst && !isLet) {
            for (const declaration of statement.declarationList.declarations) {
                if (declaration.type)
                    report(declaration, 'AMX3023', 'Top-level var declarations cannot be exposed to AMX');
            }
            continue;
        }
        for (const declaration of statement.declarationList.declarations) {
            if (!ts.isIdentifier(declaration.name)) {
                if (declaration.type)
                    report(declaration.name, 'AMX3023', 'Destructured TypeScript outputs are not supported');
                continue;
            }
            if (!declaration.type)
                continue;
            const name = declaration.name.text;
            const offset = declaration.name.getStart(rawSource);
            if (outputNames.has(name)) {
                issues.push(makeIssue(block, rawSource, offset, 'AMX3024', `Repeated TypeScript output '${name}'`, file));
                continue;
            }
            const mappedType = outputType(declaration.type, view, prelude.dateTimeName);
            if (!mappedType) {
                report(declaration.type, 'AMX3023', `TypeScript output '${name}' has an unsupported AMX type annotation`);
                continue;
            }
            outputNames.add(name);
            outputs.push({
                name,
                type: mappedType,
                mutable: !isConst,
                source: sourceLocation(block, rawSource, offset)
            });
        }
    }
    if (issues.length) {
        issues.sort((left, right) => left.offset - right.offset);
        const diagnostics = issues.map(issue => issue.diagnostic);
        throw new errors_1.AmxError(diagnostics[0], diagnostics);
    }
    return outputs;
}
