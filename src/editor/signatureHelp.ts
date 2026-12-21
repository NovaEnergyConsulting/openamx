import type { FunctionDeclarationNode, OpenAmxDocument, StatementNode, TypeReferenceNode } from "../ast/types";
import type { EditorModuleAnalysis } from "./moduleAnalysis";
import { sourceOffset } from "./sourceRanges";
import { findStringLiteralEnd } from "../parser/stringScanner";
import { NATIVE_API_BY_PATH } from "../numeric/nativeApi";

export interface EditorSignatureOverloadFact {
	label: string;
	parameters: string[];
}

export interface EditorSignatureHelpFact extends EditorSignatureOverloadFact {
	activeParameter: number;
	overloads?: EditorSignatureOverloadFact[];
}

interface BuiltinSignature {
	parameters: string[];
	minimum: number;
}

const builtinSignatures: Record<string, BuiltinSignature> = {
	now: { parameters: [], minimum: 0 },
	createDateTime: { parameters: ["day: Number", "month: Number", "year: Number", "hours?: Number", "minutes?: Number", "seconds?: Number"], minimum: 3 },
	dateDiff: { parameters: ["from: DateTime", "to: DateTime", "unit: DateTimeUnit"], minimum: 3 },
	addToDateTime: { parameters: ["value: DateTime", "amount: Number", "unit: DateTimeUnit"], minimum: 3 },
	subtractFromDateTime: { parameters: ["value: DateTime", "amount: Number", "unit: DateTimeUnit"], minimum: 3 },
	sum: { parameters: ["values"], minimum: 1 },
	min: { parameters: ["values"], minimum: 1 },
	max: { parameters: ["values"], minimum: 1 },
	mean: { parameters: ["values"], minimum: 1 },
	round: { parameters: ["value", "digits?: Number"], minimum: 1 },
	abs: { parameters: ["value"], minimum: 1 },
	conjugate: { parameters: ["value: Complex"], minimum: 1 },
	arg: { parameters: ["value: Complex"], minimum: 1 },
	sqrt: { parameters: ["value"], minimum: 1 },
	pow: { parameters: ["base", "exponent: Number"], minimum: 2 },
	len: { parameters: ["value: String | list"], minimum: 1 },
	trim: { parameters: ["value: String"], minimum: 1 },
	left: { parameters: ["value: String", "count?: Number"], minimum: 1 },
	right: { parameters: ["value: String", "count?: Number"], minimum: 1 },
	format: { parameters: ["value", "pattern: String", "locale?: String"], minimum: 2 },
	sin: { parameters: ["value: Number"], minimum: 1 },
	cos: { parameters: ["value: Number"], minimum: 1 },
	tan: { parameters: ["value: Number"], minimum: 1 },
	asin: { parameters: ["value: Number"], minimum: 1 },
	acos: { parameters: ["value: Number"], minimum: 1 },
	atan: { parameters: ["value: Number"], minimum: 1 },
	sinh: { parameters: ["value: Number"], minimum: 1 },
	cosh: { parameters: ["value: Number"], minimum: 1 },
	tanh: { parameters: ["value: Number"], minimum: 1 },
	asinh: { parameters: ["value: Number"], minimum: 1 },
	acosh: { parameters: ["value: Number"], minimum: 1 },
	atanh: { parameters: ["value: Number"], minimum: 1 },
	ln: { parameters: ["value: Number"], minimum: 1 },
	log: { parameters: ["value: Number"], minimum: 1 },
	exp: { parameters: ["value: Number"], minimum: 1 }
};

function statementsOf(document: OpenAmxDocument): StatementNode[] {
	return document.nodes.flatMap(node => node.type === "executableCodeBlock" ? node.statements : []);
}

function typeLabel(reference: TypeReferenceNode): string {
	if (reference.type === "namedType") return reference.name ?? "unknown";
	const element = reference.element ? typeLabel(reference.element) : "unknown";
	return `${element}${reference.type === "listType" ? "[]" : "?"}`;
}

function functionFor(
	name: string,
	document: OpenAmxDocument,
	analysis: EditorModuleAnalysis | undefined
): FunctionDeclarationNode | undefined {
	const local = statementsOf(document).find((statement): statement is FunctionDeclarationNode =>
		statement.type === "functionDeclaration" && statement.name === name
	);
	return local ?? analysis?.importedFunctions.get(name);
}

function functionSignature(statement: FunctionDeclarationNode): BuiltinSignature {
	return {
		parameters: statement.parameters.map(parameter => `${parameter.name}: ${typeLabel(parameter.annotation)}`),
		minimum: statement.parameters.length
	};
}

function signatureLabel(name: string, signature: BuiltinSignature, returnType?: string): string {
	return `${name}(${signature.parameters.join(", ")})${returnType ? `: ${returnType}` : ""}`;
}

function containingBlock(text: string, document: OpenAmxDocument, cursor: number): { start: number; end: number } | undefined {
	for (const node of document.nodes) {
		if (node.type !== "executableCodeBlock" || !node.source) continue;
		const source = sourceOffset(text, node.source);
		if (source === undefined) continue;
		const lineStart = text.lastIndexOf("\n", Math.max(0, source - 1)) + 1;
		const openingLineEnd = text.indexOf("\n", lineStart);
		if (openingLineEnd < 0) continue;
		const start = openingLineEnd + 1;
		const end = start + node.content.length;
		if (cursor >= start && cursor <= end) return { start, end };
	}
	return undefined;
}

function activeCall(text: string, document: OpenAmxDocument, cursor: number): { name: string; parameter: number } | undefined {
	const block = containingBlock(text, document, cursor);
	if (!block) return undefined;
	const stack: Array<{ opener: "(" | "[" | "{"; name?: string; parameter: number }> = [];
	for (let offset = block.start; offset < cursor && offset < block.end; offset++) {
		const character = text[offset]!;
		if (character === "'" || character === '"') {
			const end = findStringLiteralEnd(text, offset);
			if (end === undefined || end >= cursor) break;
			offset = end;
			continue;
		}
		if (character === "(" || character === "[" || character === "{") {
			const name = character === "("
				? text.slice(block.start, offset).match(/((?:[A-Za-z][A-Za-z0-9_]*\.)*[A-Za-z][A-Za-z0-9_]*)\s*$/)?.[1]
				: undefined;
			stack.push({ opener: character, name, parameter: 0 });
		} else if (character === ")" || character === "]" || character === "}") {
			const opener = character === ")" ? "(" : character === "]" ? "[" : "{";
			for (let index = stack.length - 1; index >= 0; index--) {
				if (stack[index]!.opener !== opener) continue;
				stack.length = index;
				break;
			}
		} else if (character === ",") {
			const current = stack.at(-1);
			if (current?.opener === "(" && current.name) current.parameter++;
		}
	}
	const call = [...stack].reverse().find(frame => frame.opener === "(" && frame.name);
	return call?.name ? { name: call.name, parameter: call.parameter } : undefined;
}

export function editorSignatureHelpFacts(
	text: string,
	document: OpenAmxDocument,
	cursor: number,
	analysis?: EditorModuleAnalysis
): EditorSignatureHelpFact | undefined {
	if (!Number.isSafeInteger(cursor) || cursor < 0 || cursor > text.length) return undefined;
	const call = activeCall(text, document, cursor);
	if (!call) return undefined;
	const native = NATIVE_API_BY_PATH.get(call.name);
	if (native) {
		const overloads = native.signatures.filter(candidate =>
			call.parameter < candidate.parameters.length
			|| candidate.parameters.at(-1)?.rest === true
		).map(signature => {
			const parameters = signature.parameters.map(parameter =>
				`${parameter.rest ? "..." : ""}${parameter.name}${parameter.optional ? "?" : ""}: ${parameter.sourceType}`
			);
			return {
				label: `${call.name}(${parameters.join(", ")})${signature.resultType ? `: ${signature.resultType}` : ""}`,
				parameters
			};
		});
		const signature = overloads[0];
		if (!signature) return undefined;
		return {
			...signature,
			activeParameter: signature.parameters.length === 0 ? 0 : Math.min(call.parameter, signature.parameters.length - 1),
			overloads
		};
	}
	const declared = functionFor(call.name, document, analysis);
	const builtin = builtinSignatures[call.name];
	const signature = declared ? functionSignature(declared) : builtin;
	if (!signature || (signature.parameters.length > 0 && call.parameter >= signature.parameters.length)) return undefined;
	const returnType = declared ? typeLabel(declared.returnType) : undefined;
	return {
		label: signatureLabel(call.name, signature, returnType),
		parameters: signature.parameters,
		activeParameter: signature.parameters.length === 0
			? 0 : Math.min(call.parameter, signature.parameters.length - 1)
	};
}