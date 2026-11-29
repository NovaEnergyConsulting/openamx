"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseBracedIfExpression = parseBracedIfExpression;
exports.parseBracedIfStatement = parseBracedIfStatement;
exports.findBracedIfExpressionEnd = findBracedIfExpressionEnd;
exports.readIfBlocks = readIfBlocks;
const errors_1 = require("../diagnostics/errors");
const parseExpression_1 = require("./parseExpression");
const parseStatements_1 = require("./parseStatements");
function parseBracedIfExpression(text, source) {
    const blocks = readIfBlocks(text, source);
    if (!blocks.alternate)
        (0, errors_1.syntaxError)("Expression-form 'if' requires an 'else' block", source);
    return {
        type: 'bracedIfExpression',
        test: (0, parseExpression_1.parseExpression)(blocks.condition, offsetLocation(text, text.indexOf(blocks.condition), source)),
        consequent: (0, parseStatements_1.parseStatements)(blocks.consequent, blocks.consequentSource, { allowReturn: true }),
        alternate: (0, parseStatements_1.parseStatements)(blocks.alternate, blocks.alternateSource, { allowReturn: true }),
        consequentSource: blocks.consequentClosingSource,
        alternateSource: blocks.alternateClosingSource,
        source
    };
}
function parseBracedIfStatement(text, source, context = {}) {
    const blocks = readIfBlocks(text, source);
    const statementText = text.slice(0, blocks.endOffset);
    return {
        statement: {
            type: 'bracedIfStatement',
            test: (0, parseExpression_1.parseExpression)(blocks.condition, offsetLocation(text, text.indexOf(blocks.condition), source)),
            consequent: (0, parseStatements_1.parseStatements)(blocks.consequent, blocks.consequentSource, context),
            ...(blocks.alternate === undefined ? {} : { alternate: (0, parseStatements_1.parseStatements)(blocks.alternate, blocks.alternateSource, context) }),
            consequentSource: blocks.consequentClosingSource,
            ...(blocks.alternateClosingSource ? { alternateSource: blocks.alternateClosingSource } : {}),
            source
        },
        lineCount: statementText.split(/\r?\n/).length
    };
}
function findBracedIfExpressionEnd(text, start) {
    if (!/^if\b/.test(text.slice(start)))
        return undefined;
    const firstOpen = findFirstBlockOpen(text, start + 2);
    if (firstOpen === undefined)
        return undefined;
    if (containsTopLevelWord(text, start + 2, firstOpen, 'then'))
        return undefined;
    const firstClose = matchingBrace(text, firstOpen);
    if (firstClose === undefined)
        return undefined;
    let cursor = skipWhitespace(text, firstClose + 1);
    if (!text.startsWith('else', cursor) || /[A-Za-z0-9_]/.test(text[cursor + 4] ?? ''))
        return firstClose;
    cursor = skipWhitespace(text, cursor + 4);
    if (text[cursor] !== '{')
        return firstClose;
    return matchingBrace(text, cursor);
}
function containsTopLevelWord(text, start, end, word) {
    let depth = 0;
    for (let index = start; index < end; index++) {
        const character = text[index];
        if (character === '"' || character === "'") {
            const close = quotedEnd(text, index);
            if (close === undefined)
                return false;
            index = close;
        }
        else if (character === '(' || character === '[') {
            depth++;
        }
        else if (character === ')' || character === ']') {
            depth--;
        }
        else if (depth === 0 && text.startsWith(word, index)
            && !/[A-Za-z0-9_]/.test(text[index - 1] ?? '')
            && !/[A-Za-z0-9_]/.test(text[index + word.length] ?? '')) {
            return true;
        }
    }
    return false;
}
function readIfBlocks(text, source) {
    const firstOpen = findFirstBlockOpen(text, 2);
    if (firstOpen === undefined)
        (0, errors_1.syntaxError)("Expected '{' after braced 'if' condition", source);
    const firstClose = matchingBrace(text, firstOpen);
    if (firstClose === undefined)
        (0, errors_1.syntaxError)("Unclosed 'if' block", source);
    const condition = text.slice(2, firstOpen).trim();
    if (!condition)
        (0, errors_1.syntaxError)("Expected condition after 'if'", source);
    const consequentBody = text.slice(firstOpen + 1, firstClose);
    const consequentSource = offsetLocation(text, firstOpen + 1, source);
    const consequentOpenSource = offsetLocation(text, firstOpen, source);
    const consequentClosingSource = offsetLocation(text, firstClose, source);
    let cursor = skipWhitespace(text, firstClose + 1);
    if (!text.startsWith('else', cursor) || /[A-Za-z0-9_]/.test(text[cursor + 4] ?? '')) {
        return {
            condition,
            consequent: consequentBody,
            consequentSource,
            consequentOpenSource,
            consequentClosingSource,
            endOffset: firstClose + 1
        };
    }
    const elseStart = cursor;
    cursor = skipWhitespace(text, cursor + 4);
    if (text[cursor] !== '{')
        (0, errors_1.syntaxError)("Expected '{' after 'else'", offsetLocation(text, cursor, source));
    const alternateClose = matchingBrace(text, cursor);
    if (alternateClose === undefined)
        (0, errors_1.syntaxError)("Unclosed 'else' block", offsetLocation(text, cursor, source));
    return {
        condition,
        consequent: consequentBody,
        alternate: text.slice(cursor + 1, alternateClose),
        consequentSource,
        alternateSource: offsetLocation(text, cursor + 1, source),
        consequentOpenSource,
        consequentClosingSource,
        alternateOpenSource: offsetLocation(text, cursor, source),
        alternateClosingSource: offsetLocation(text, alternateClose, source),
        elseSource: offsetLocation(text, elseStart, source),
        endOffset: alternateClose + 1
    };
}
function findFirstBlockOpen(text, start) {
    let depth = 0;
    for (let index = start; index < text.length; index++) {
        const character = text[index];
        if (character === '"' || character === "'") {
            const close = quotedEnd(text, index);
            if (close === undefined)
                return undefined;
            index = close;
        }
        else if (character === '(' || character === '[') {
            depth++;
        }
        else if (character === ')' || character === ']') {
            depth--;
        }
        else if (character === '{' && depth === 0) {
            return index;
        }
    }
    return undefined;
}
function matchingBrace(text, open) {
    let depth = 0;
    for (let index = open; index < text.length; index++) {
        const character = text[index];
        if (character === '"' || character === "'") {
            const close = quotedEnd(text, index);
            if (close === undefined)
                return undefined;
            index = close;
        }
        else if (character === '{') {
            depth++;
        }
        else if (character === '}' && --depth === 0) {
            return index;
        }
    }
    return undefined;
}
function quotedEnd(text, start) {
    const quote = text[start];
    for (let index = start + 1; index < text.length; index++) {
        if (text[index] === '\\')
            index++;
        else if (text[index] === quote)
            return index;
    }
    return undefined;
}
function skipWhitespace(text, start) {
    let index = start;
    while (index < text.length && /\s/.test(text[index]))
        index++;
    return index;
}
function offsetLocation(text, offset, source) {
    const before = text.slice(0, offset).split(/\r?\n/);
    return {
        line: (source?.line ?? 1) + before.length - 1,
        column: before.length === 1 ? (source?.column ?? 1) + before[0].length : before.at(-1).length + 1
    };
}
