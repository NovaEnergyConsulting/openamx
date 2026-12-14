import { parseDocumentText } from "../parser/parseDocument";
import { editorSymbolFacts } from "./symbols";

export interface EditorWorkspaceSource {
	file: string;
	text: string;
}

export interface EditorWorkspaceSymbolFact {
	name: string;
	kind: string;
	detail: string;
	file: string;
	from: number;
	to: number;
}

const declarationKinds = new Set([
	"binding", "type", "enum", "function", "input", "dimension", "unit", "table", "chart", "diagram"
]);
const MAX_WORKSPACE_SYMBOLS = 500;

export function editorWorkspaceSymbolFacts(
	sources: readonly EditorWorkspaceSource[],
	query: string,
	limit = MAX_WORKSPACE_SYMBOLS
): EditorWorkspaceSymbolFact[] {
	const needle = query.trim().toLocaleLowerCase();
	const maximum = Math.max(0, Math.min(MAX_WORKSPACE_SYMBOLS, Math.floor(limit)));
	if (maximum === 0) return [];
	const uniqueSources = new Map(sources.map(source => [source.file, source.text]));
	const facts: EditorWorkspaceSymbolFact[] = [];
	const seen = new Set<string>();

	for (const [file, text] of uniqueSources) {
		let document;
		try { document = parseDocumentText(text); }
		catch { continue; }
		for (const symbol of editorSymbolFacts(text, file, document)) {
			if (!symbol.declaration || !declarationKinds.has(symbol.kind)
				|| (needle && !symbol.name.toLocaleLowerCase().includes(needle))) continue;
			const key = `${file}\0${symbol.from}\0${symbol.to}\0${symbol.name}`;
			if (seen.has(key)) continue;
			seen.add(key);
			facts.push({
				name: symbol.name,
				kind: symbol.kind,
				detail: symbol.detail,
				file,
				from: symbol.from,
				to: symbol.to
			});
			if (facts.length >= maximum) return facts;
		}
	}
	return facts;
}