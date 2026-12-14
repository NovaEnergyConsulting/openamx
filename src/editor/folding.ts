import type { OpenAmxDocument, SourceLocation } from "../ast/types";
import { sourceOffset } from "./sourceRanges";
import { findStringLiteralEnd } from "../parser/stringScanner";

export interface EditorFoldingFact {
	from: number;
	to: number;
}

function closeBrace(text: string, open: number): number | undefined {
	let depth = 0;
	for (let offset = open; offset < text.length; offset++) {
		if (text[offset] === "'" || text[offset] === '"') {
			const end = findStringLiteralEnd(text, offset);
			if (end === undefined) return undefined;
		offset = end;
		} else if (text[offset] === "{") depth++;
		else if (text[offset] === "}" && --depth === 0) return offset;
	}
	return undefined;
}

function scannedBlock(text: string, source: SourceLocation | undefined, ignoreNestedDelimiters: boolean): EditorFoldingFact | undefined {
	const start = sourceOffset(text, source);
	if (start === undefined) return undefined;
	let parentheses = 0;
	let brackets = 0;
	for (let offset = start; offset < text.length; offset++) {
		const character = text[offset]!;
		if (character === "'" || character === '"') {
			const end = findStringLiteralEnd(text, offset);
			if (end === undefined) return undefined;
			offset = end;
		} else if (character === "(") parentheses++;
		else if (character === ")") parentheses = Math.max(0, parentheses - 1);
		else if (character === "[") brackets++;
		else if (character === "]") brackets = Math.max(0, brackets - 1);
		else if (character === "{" && (!ignoreNestedDelimiters || (parentheses === 0 && brackets === 0))) {
			const close = closeBrace(text, offset);
			if (close === undefined) return undefined;
			const openLine = text.slice(0, offset).split("\n").length - 1;
			const closeLine = text.slice(0, close).split("\n").length - 1;
			return closeLine > openLine ? { from: offset + 1, to: close } : undefined;
		}
	}
	return undefined;
}

function explicitBlock(text: string, openSource: SourceLocation | undefined, closeSource: SourceLocation | undefined): EditorFoldingFact | undefined {
	const open = sourceOffset(text, openSource);
	const close = sourceOffset(text, closeSource);
	if (open === undefined || close === undefined || text[open] !== "{" || text[close] !== "}") return undefined;
	const openLine = text.slice(0, open).split("\n").length - 1;
	const closeLine = text.slice(0, close).split("\n").length - 1;
	return closeLine > openLine ? { from: open + 1, to: close } : undefined;
}

function blockEndingAt(text: string, start: number, closeSource: SourceLocation | undefined): EditorFoldingFact | undefined {
	const close = sourceOffset(text, closeSource);
	if (close === undefined || text[close] !== "}") return undefined;
	for (let offset = start; offset < close; offset++) {
		if (text[offset] === "'" || text[offset] === '"') {
			const end = findStringLiteralEnd(text, offset);
			if (end === undefined) return undefined;
			offset = end;
		} else if (text[offset] === "{") {
			if (closeBrace(text, offset) !== close) continue;
			const openLine = text.slice(0, offset).split("\n").length - 1;
			const closeLine = text.slice(0, close).split("\n").length - 1;
			return closeLine > openLine ? { from: offset + 1, to: close } : undefined;
		}
	}
	return undefined;
}

function matchBlock(text: string, source: SourceLocation | undefined, children: Array<SourceLocation | undefined>): EditorFoldingFact | undefined {
	const start = sourceOffset(text, source);
	const child = children.map(item => sourceOffset(text, item)).filter((item): item is number => item !== undefined)
		.sort((left, right) => left - right)[0];
	if (start === undefined || child === undefined) return undefined;
	let open = -1;
	for (let offset = start; offset < child; offset++) {
		if (text[offset] === "'" || text[offset] === '"') {
			const end = findStringLiteralEnd(text, offset);
			if (end === undefined) return undefined;
			offset = end;
		} else if (text[offset] === "{") open = offset;
		else if (text[offset] === "}") open = -1;
	}
	if (open < 0) return undefined;
	const close = closeBrace(text, open);
	if (close === undefined) return undefined;
	const openLine = text.slice(0, open).split("\n").length - 1;
	const closeLine = text.slice(0, close).split("\n").length - 1;
	return closeLine > openLine ? { from: open + 1, to: close } : undefined;
}

function isBlockNode(value: Record<string, unknown>): boolean {
	if (value.type === "functionDeclaration") {
		return (value.body as { kind?: string } | undefined)?.kind === "statements";
	}
	return value.type === "typeDeclaration" || value.type === "enumDeclaration"
		|| value.type === "diagramDeclaration" || value.type === "forStatement"
		|| value.type === "bracedIfStatement" || value.type === "forExpression"
		|| value.type === "bracedIfExpression";
}

export function editorFoldingFacts(text: string, document: OpenAmxDocument): EditorFoldingFact[] {
	const facts: EditorFoldingFact[] = [];
	const visited = new Set<object>();
	const add = (fact: EditorFoldingFact | undefined) => { if (fact) facts.push(fact); };
	const visit = (value: unknown): void => {
		if (!value || typeof value !== "object" || visited.has(value)) return;
		visited.add(value);
		if (Array.isArray(value)) {
			value.forEach(visit);
			return;
		}
		const node = value as Record<string, unknown>;
		if (node.type === "diagramForBlock") {
			add(explicitBlock(text, node.openSource as SourceLocation | undefined, node.closeSource as SourceLocation | undefined));
		} else if (node.type === "diagramIfBlock") {
			add(explicitBlock(text, node.consequentOpenSource as SourceLocation | undefined, node.consequentCloseSource as SourceLocation | undefined));
			add(explicitBlock(text, node.alternateOpenSource as SourceLocation | undefined, node.alternateCloseSource as SourceLocation | undefined));
		} else if (node.type === "matchExpression") {
			const cases = node.cases as Array<{ source?: SourceLocation }> | undefined;
			add(matchBlock(text, node.source as SourceLocation | undefined, [
				...(cases ?? []).map(item => item.source), node.defaultSource as SourceLocation | undefined
			]));
		} else if (node.type === "bracedIfStatement" || node.type === "bracedIfExpression") {
			const consequent = scannedBlock(text, node.source as SourceLocation | undefined, true);
			add(consequent);
			if (consequent && node.alternateSource) {
				add(blockEndingAt(text, consequent.to + 1, node.alternateSource as SourceLocation));
			}
		} else if (isBlockNode(node)) {
			add(scannedBlock(text, node.source as SourceLocation | undefined,
				node.type === "forStatement" || node.type === "forExpression"));
		}
		Object.values(node).forEach(visit);
	};
	for (const node of document.nodes) if (node.type === "executableCodeBlock") node.statements.forEach(visit);
	const unique = new Map<string, EditorFoldingFact>();
	for (const fact of facts) unique.set(`${fact.from}:${fact.to}`, fact);
	return [...unique.values()].sort((left, right) => left.from - right.from || right.to - left.to);
}