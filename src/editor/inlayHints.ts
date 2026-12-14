import type { OpenAmxDocument, StatementNode } from "../ast/types";
import type { CheckedType } from "../typechecker/checkDocument";
import type { EditorModuleAnalysis } from "./moduleAnalysis";
import { declarationNameRange } from "./sourceRanges";

export interface EditorInlayHintFact {
	from: number;
	to: number;
	label: string;
}

function statementsOf(document: OpenAmxDocument): StatementNode[] {
	return document.nodes.flatMap(node => node.type === "executableCodeBlock" ? node.statements : []);
}

function typeLabel(type: CheckedType): string {
	if (type.kind === "named") return type.name;
	if (type.kind === "measurement") return "measurement";
	if (type.kind === "null") return "null";
	return `${typeLabel(type.element)}${type.kind === "list" ? "[]" : "?"}`;
}

export function editorInlayHintFacts(
	text: string,
	document: OpenAmxDocument,
	analysis: EditorModuleAnalysis | undefined
): EditorInlayHintFact[] {
	if (!analysis?.bindingTypes) return [];
	const facts: EditorInlayHintFact[] = [];
	for (const statement of statementsOf(document)) {
		if (statement.type !== "variableDeclaration" || statement.annotation) continue;
		const inferred = analysis.bindingTypes.get(statement.name);
		const range = declarationNameRange(text, statement);
		if (!inferred || !range) continue;
		facts.push({ from: range.to, to: range.to, label: `: ${typeLabel(inferred)}` });
	}
	return facts;
}