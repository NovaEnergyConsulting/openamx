"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AmxError = void 0;
exports.inputError = inputError;
exports.throwInputErrors = throwInputErrors;
exports.staticError = staticError;
exports.throwMeasurementDomainError = throwMeasurementDomainError;
exports.syntaxError = syntaxError;
exports.moduleError = moduleError;
exports.outputError = outputError;
exports.createUndefinedIdentifierDiagnostic = createUndefinedIdentifierDiagnostic;
exports.throwUndefinedIdentifier = throwUndefinedIdentifier;
exports.throwInvalidRangeBounds = throwInvalidRangeBounds;
exports.throwInvalidLoopIterable = throwInvalidLoopIterable;
exports.throwInvalidReturnContext = throwInvalidReturnContext;
exports.throwFunctionFallthrough = throwFunctionFallthrough;
exports.throwListOperationError = throwListOperationError;
/**
 * Error subclass carrying AmxDiagnostic information.
 */
class AmxError extends Error {
    code;
    file;
    line;
    column;
    declarationSource;
    fieldSource;
    diagnostics;
    constructor(diag, diagnostics) {
        super(diag.message);
        this.name = 'AmxError';
        this.code = diag.code;
        this.file = diag.file;
        this.line = diag.line;
        this.column = diag.column;
        this.declarationSource = diag.declarationSource;
        this.fieldSource = diag.fieldSource;
        this.diagnostics = diagnostics;
    }
}
exports.AmxError = AmxError;
function inputError(code, message, context = {}) {
    return { code, message, ...context };
}
function throwInputErrors(diagnostics) {
    const first = diagnostics[0] ?? inputError('AMX4001', 'Input validation failed');
    throw new AmxError(first, diagnostics);
}
function staticError(code, message, source, file, declarationSource) {
    throw new AmxError({ code, message, file, line: source?.line, column: source?.column, declarationSource });
}
function throwMeasurementDomainError(message, source, file) {
    throw new AmxError({ code: 'AMX1009', message, file, line: source?.line, column: source?.column });
}
function syntaxError(message, source, file) {
    throw new AmxError({ code: 'AMX3006', message, file, line: source?.line, column: source?.column });
}
function moduleError(code, message, source, file) {
    throw new AmxError({ code, message, file, line: source?.line, column: source?.column });
}
function outputError(code, message) {
    throw new AmxError({ code, message });
}
/**
 * Create an AMX1004 undefined identifier diagnostic.
 */
function createUndefinedIdentifierDiagnostic(name, source, file) {
    return {
        code: 'AMX1004',
        message: `Undefined identifier '${name}'`,
        file,
        line: source?.line,
        column: source?.column
    };
}
/**
 * Throw an AMX1004 error for an undefined identifier.
 */
function throwUndefinedIdentifier(name, source, file) {
    const diag = createUndefinedIdentifierDiagnostic(name, source, file);
    throw new AmxError(diag);
}
function throwInvalidRangeBounds(source, file) {
    throw new AmxError({
        code: 'AMX1005',
        message: 'Range bounds must be finite integers',
        file,
        line: source?.line,
        column: source?.column
    });
}
function throwInvalidLoopIterable(source, file) {
    throw new AmxError({
        code: 'AMX1006',
        message: 'For loops require a list or range value',
        file,
        line: source?.line,
        column: source?.column
    });
}
function throwInvalidReturnContext(source, file) {
    throw new AmxError({
        code: 'AMX1007',
        message: 'Return is only valid inside an expression-form for loop',
        file,
        line: source?.line,
        column: source?.column
    });
}
function throwFunctionFallthrough(source, file) {
    throw new AmxError({
        code: 'AMXF4002',
        message: 'Function finished without returning a valid expression',
        file,
        line: source?.line,
        column: source?.column
    });
}
function throwListOperationError(message, source, file) {
    throw new AmxError({ code: 'AMX1008', message, file, line: source?.line, column: source?.column });
}
