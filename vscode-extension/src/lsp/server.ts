import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { TextDocument } from "vscode-languageserver-textdocument";
import { AmxError } from "../../../src/diagnostics/errors";
import type { OpenAmxDocument, StatementNode } from "../../../src/ast/types";
import { editorCodeActionFacts, editorRenameFact, isSafeRenameIdentifier } from "../../../src/editor/refactoring";
import { editorCompletionFacts, prepareEditorCompletion } from "../../../src/editor/completion";
import { editorFoldingFacts } from "../../../src/editor/folding";
import { editorHighlightFacts } from "../../../src/editor/highlighting";
import { editorInlayHintFacts } from "../../../src/editor/inlayHints";
import type { EditorIssue } from "../../../src/editor/moduleAnalysis";
import { analyzeEditorModules } from "../../../src/editor/moduleAnalysis";
import { editorSignatureHelpFacts } from "../../../src/editor/signatureHelp";
import { editorSymbolFacts } from "../../../src/editor/symbols";
import { editorWorkspaceSymbolFacts } from "../../../src/editor/workspaceSymbols";
import { formatAmx } from "../../../src/formatter/formatAmx";
import { parseDocumentText } from "../../../src/parser/parseDocument";
import { declarationNameRange, sourceOffset, sourceTokenRange } from "../../../src/editor/sourceRanges";

interface LanguageServerApi {
	createConnection(features: unknown): any;
	ProposedFeatures: { all: unknown };
	TextDocuments: new (document: typeof TextDocument) => any;
	TextDocumentSyncKind: { Incremental: number };
}

const { createConnection, ProposedFeatures, TextDocuments, TextDocumentSyncKind } =
	require("vscode-languageserver/node") as LanguageServerApi;
const connection = createConnection(ProposedFeatures.all);
const documents = new TextDocuments(TextDocument);
const workspaceRoots: string[] = [];
const diagnosticsByEntry = new Map<string, Map<string, any[]>>();

function filePath(uri: string): string | undefined {
	try { return uri.startsWith("file:") ? path.resolve(fileURLToPath(uri)) : undefined; }
	catch { return undefined; }
}

function canonicalPath(file: string): string {
	try { return fs.realpathSync(file); }
	catch { return path.resolve(file); }
}

function isWithin(root: string, candidate: string): boolean {
	const relative = path.relative(root, candidate);
	return relative === "" || (relative !== ".." && !relative.startsWith(`..${path.sep}`)
		&& !path.isAbsolute(relative));
}

function workspaceRootFor(file: string): string {
	const canonical = canonicalPath(file);
	const root = [...workspaceRoots]
		.filter(candidate => isWithin(candidate, canonical))
		.sort((left, right) => right.length - left.length)[0];
	return root ?? path.dirname(canonical);
}

function safeWorkspaceFile(root: string, candidate: string): string | undefined {
	const absolute = path.resolve(candidate);
	if (!isWithin(root, absolute)) return undefined;
	try {
		let segment = root;
		for (const part of path.relative(root, absolute).split(path.sep).filter(Boolean)) {
			segment = path.join(segment, part);
			if (fs.lstatSync(segment).isSymbolicLink()) return undefined;
		}
		const canonical = fs.realpathSync(absolute);
		return isWithin(root, canonical) && fs.statSync(canonical).isFile() ? canonical : undefined;
	} catch { return undefined; }
}

function openDocumentFor(file: string): any | undefined {
	const canonical = canonicalPath(file);
	return documents.all().find((document: any) => {
		const openFile = filePath(document.uri);
		return document.languageId === "amx" && openFile !== undefined && canonicalPath(openFile) === canonical;
	});
}

function moduleResolver(root: string) {
	return (fromFile: string, targetPath: string, importNode: any) => {
		const candidate = safeWorkspaceFile(root, targetPath);
		if (!candidate) {
			throw new AmxError({ code: "AMX5001", message: `Module '${importNode.path}' is unavailable or outside the workspace`, file: fromFile, line: importNode.pathSource?.line, column: importNode.pathSource?.column });
		}
		const open = openDocumentFor(candidate);
		return { file: candidate, text: open?.getText() ?? fs.readFileSync(candidate, "utf8") };
	};
}

function analyzeText(text: string, uri: string) {
	const entryFile = filePath(uri);
	const root = entryFile ? workspaceRootFor(entryFile) : undefined;
	return analyzeEditorModules(text, entryFile, root ? moduleResolver(root) : undefined, root);
}

function targetUri(issueFile: string | undefined, document: any): string {
	if (!issueFile) return document.uri;
	return pathToFileURL(path.resolve(issueFile)).toString();
}

function issueDiagnostic(issue: EditorIssue, uri: string): any {
	const open = documents.get(uri);
	let text = open?.getText();
	if (text === undefined) {
		const file = filePath(uri);
		try { text = file ? fs.readFileSync(file, "utf8") : ""; }
		catch { text = ""; }
	}
	const lines = text.split(/\r?\n/);
	const line = Math.max(0, (issue.line ?? 1) - 1);
	const lineText = lines[line] ?? "";
	const character = Math.max(0, Math.min((issue.column ?? 1) - 1, lineText.length));
	return {
		range: { start: { line, character }, end: { line, character: Math.min(lineText.length, character + 1) } },
		severity: 1,
		code: issue.code,
		source: "OpenAMX",
		message: issue.message
	};
}

function publishDiagnostics(entryUri: string, targets: Map<string, any[]>): void {
	const previous = diagnosticsByEntry.get(entryUri);
	diagnosticsByEntry.set(entryUri, targets);
	const changed = new Set([...(previous?.keys() ?? []), ...targets.keys()]);
	for (const uri of changed) {
		const merged = new Map<string, any>();
		for (const byTarget of diagnosticsByEntry.values()) {
			for (const diagnostic of byTarget.get(uri) ?? []) {
				const key = JSON.stringify([diagnostic.code, diagnostic.message, diagnostic.range]);
				if (!merged.has(key)) merged.set(key, diagnostic);
			}
		}
		const open = documents.get(uri);
		connection.sendDiagnostics({ uri, diagnostics: [...merged.values()], version: open?.version });
	}
}

function clearDiagnostics(entryUri: string): void {
	const previous = diagnosticsByEntry.get(entryUri);
	if (!previous) return;
	diagnosticsByEntry.delete(entryUri);
	for (const uri of previous.keys()) {
		const merged = new Map<string, any>();
		for (const byTarget of diagnosticsByEntry.values()) {
			for (const diagnostic of byTarget.get(uri) ?? []) {
				const key = JSON.stringify([diagnostic.code, diagnostic.message, diagnostic.range]);
				if (!merged.has(key)) merged.set(key, diagnostic);
			}
		}
		const open = documents.get(uri);
		connection.sendDiagnostics({ uri, diagnostics: [...merged.values()], version: open?.version });
	}
}

function validateDocument(document: any): void {
	if (document.languageId !== "amx") return;
	const targets = new Map<string, any[]>();
	try {
		analyzeText(document.getText(), document.uri);
	} catch (error) {
		const issues: EditorIssue[] = error instanceof AmxError && error.diagnostics?.length
			? error.diagnostics : [{
				file: error instanceof AmxError ? error.file : undefined,
				line: error instanceof AmxError ? error.line : undefined,
				column: error instanceof AmxError ? error.column : undefined,
				code: error instanceof AmxError ? error.code : "AMX3001",
				message: error instanceof Error ? error.message : String(error)
			}];
		for (const issue of issues) {
			const uri = targetUri(issue.file, document);
			const items = targets.get(uri) ?? [];
			items.push(issueDiagnostic(issue, uri));
			targets.set(uri, items);
		}
	}
	publishDiagnostics(document.uri, targets);
}

function refreshDiagnostics(): void {
	for (const document of documents.all()) {
		if (document.languageId === "amx") validateDocument(document);
	}
}

function completionKind(kind: string): number {
	if (kind === "function") return 3;
	if (kind === "field") return 5;
	if (kind === "class") return 7;
	if (kind === "variable") return 6;
	if (kind === "reference") return 18;
	return 14;
}

const semanticTokenTypes = ["keyword", "function", "variable", "property", "type", "string", "number", "enumMember"];
const MAX_WORKSPACE_SYMBOL_FILE_CHARS = 2_000_000;
const MAX_WORKSPACE_SYMBOL_FILE_BYTES = 8_000_000;
const MAX_WORKSPACE_SYMBOL_TOTAL_BYTES = 64_000_000;
const builtinFunctionNames = new Set([
	"now", "createDateTime", "dateDiff", "addToDateTime", "subtractFromDateTime",
	"sum", "min", "max", "mean", "round", "abs", "conjugate", "arg", "sqrt", "pow",
	"len", "trim", "left", "right", "format", "sin", "cos", "tan", "asin", "acos", "atan",
	"sinh", "cosh", "tanh", "asinh", "acosh", "atanh", "ln", "log", "exp"
]);

function parseForEditor(document: any): OpenAmxDocument | undefined {
	try { return parseDocumentText(document.getText()); }
	catch { return undefined; }
}

function semanticTokenData(document: any): number[] {
	const text = document.getText();
	const parsed = parseForEditor(document);
	if (!parsed) return [];
	let analysis;
	try { analysis = analyzeText(text, document.uri); }
	catch { analysis = undefined; }
	const functions = new Set(builtinFunctionNames);
	for (const statement of statementsOf(parsed)) {
		if (statement.type === "functionDeclaration") functions.add(statement.name);
	}
	for (const name of analysis?.importedFunctions.keys() ?? []) functions.add(name);
	const kinds = new Map(semanticTokenTypes.map((name, index) => [name, index]));
	const tokens = editorHighlightFacts(text, parsed).flatMap(fact => {
		const start = document.positionAt(fact.from);
		const end = document.positionAt(fact.to);
		if (start.line !== end.line || end.character <= start.character) return [];
		let type = "variable";
		if (fact.kind === "keyword") type = "keyword";
		else if (fact.kind === "declaration") type = "variable";
		else if (fact.kind === "reference") type = functions.has(text.slice(fact.from, fact.to)) ? "function" : "variable";
		else if (fact.kind === "field") type = "property";
		else if (fact.kind === "type") type = "type";
		else if (fact.kind === "literal") type = text[fact.from] === '"' || text[fact.from] === "'" ? "string" : "number";
		return [{ line: start.line, character: start.character, length: end.character - start.character, type: kinds.get(type)! }];
	}).sort((left, right) => left.line - right.line || left.character - right.character);
	const data: number[] = [];
	let previousLine = 0;
	let previousCharacter = 0;
	const lastEndByLine = new Map<number, number>();
	for (const token of tokens) {
		if (token.character < (lastEndByLine.get(token.line) ?? 0)) continue;
		const deltaLine = token.line - previousLine;
		data.push(deltaLine, deltaLine === 0 ? token.character - previousCharacter : token.character, token.length, token.type, 0);
		previousLine = token.line;
		previousCharacter = token.character;
		lastEndByLine.set(token.line, token.character + token.length);
	}
	return data;
}

function signatureHelp(document: any, position: any): any {
	const text = document.getText();
	const cursor = document.offsetAt(position);
	const prepared = prepareEditorCompletion(text, cursor);
	if (!prepared) return null;
	let analysis;
	try { analysis = analyzeText(prepared.text, document.uri); }
	catch { analysis = undefined; }
	const fact = editorSignatureHelpFacts(text, prepared.document, cursor, analysis);
	if (!fact) return null;
	const signatures = (fact.overloads?.length ? fact.overloads : [fact])
		.map(signature => ({ label: signature.label, parameters: signature.parameters.map(label => ({ label })) }));
	return {
		signatures,
		activeSignature: 0,
		activeParameter: fact.activeParameter
	};
}

function inlayHints(document: any, range: any): any[] {
	const text = document.getText();
	let analysis;
	try { analysis = analyzeText(text, document.uri); }
	catch { return []; }
	return editorInlayHintFacts(text, analysis.document, analysis)
		.filter(fact => {
			const position = document.positionAt(fact.from);
			return (!range?.start || position.line > range.start.line || (position.line === range.start.line && position.character >= range.start.character))
				&& (!range?.end || position.line < range.end.line || (position.line === range.end.line && position.character <= range.end.character));
		})
		.slice(0, 2_000)
		.map(fact => ({ position: document.positionAt(fact.from), label: fact.label, kind: 1, paddingLeft: true }));
}

function foldingRanges(document: any): any[] {
	const text = document.getText();
	const parsed = parseForEditor(document);
	if (!parsed) return [];
	return editorFoldingFacts(text, parsed).slice(0, 1_000).flatMap(fact => {
		const start = document.positionAt(fact.from);
		const end = document.positionAt(fact.to);
		return end.line > start.line ? [{ startLine: start.line, endLine: end.line, kind: "region" }] : [];
	});
}

async function workspaceSymbols(query: string, token: any): Promise<any[]> {
	if (query.length > 256 || workspaceRoots.length === 0) return [];
	const sources = new Map<string, string>();
	const facts: ReturnType<typeof editorWorkspaceSymbolFacts> = [];
	const seenFiles = new Set<string>();
	const maximumFiles = 2_000;
	const maximumDirectories = 5_000;
	let visitedDirectories = 0;
	let totalBytes = 0;
	let byteLimitReached = false;
	for (const root of workspaceRoots) {
		const pending = [root];
		while (pending.length && sources.size < maximumFiles && visitedDirectories < maximumDirectories && !byteLimitReached) {
			if (token?.isCancellationRequested) return [];
			const directory = pending.pop()!;
			visitedDirectories++;
			let entries: any[];
			try { entries = await fs.promises.readdir(directory, { withFileTypes: true }); }
			catch { continue; }
			entries.sort((left, right) => left.name.localeCompare(right.name));
			for (let index = 0; index < entries.length; index++) {
				if (token?.isCancellationRequested) return [];
				const entry = entries[index]!;
				if (entry.name.startsWith(".") || ["node_modules", "build", "dist", "out", "artifacts", "generated"].includes(entry.name)
					|| entry.isSymbolicLink()) continue;
				const candidate = path.join(directory, entry.name);
				if (entry.isDirectory()) pending.push(candidate);
				else if (entry.isFile() && path.extname(entry.name).toLowerCase() === ".amx") {
					const canonical = safeWorkspaceFile(root, candidate);
					if (!canonical || seenFiles.has(canonical)) continue;
					seenFiles.add(canonical);
					const open = openDocumentFor(canonical);
					try {
						if (!open && fs.statSync(canonical).size > MAX_WORKSPACE_SYMBOL_FILE_BYTES) continue;
						const text = open?.getText() ?? await fs.promises.readFile(canonical, "utf8");
						const bytes = Buffer.byteLength(text, "utf8");
						if (text.length > MAX_WORKSPACE_SYMBOL_FILE_CHARS || bytes > MAX_WORKSPACE_SYMBOL_FILE_BYTES) continue;
						if (totalBytes + bytes > MAX_WORKSPACE_SYMBOL_TOTAL_BYTES) {
							byteLimitReached = true;
						break;
						}
						totalBytes += bytes;
						sources.set(canonical, text);
				} catch { sources.delete(canonical); }
					if (sources.size >= maximumFiles) break;
				}
				if (index % 32 === 31) await new Promise<void>(resolve => setImmediate(resolve));
			}
		}
	}
	if (token?.isCancellationRequested) return [];
	const sourceEntries = [...sources];
	for (let index = 0; index < sourceEntries.length && facts.length < 500; index++) {
		if (token?.isCancellationRequested) return [];
		const [file, text] = sourceEntries[index]!;
		facts.push(...editorWorkspaceSymbolFacts([{ file, text }], query, 500 - facts.length));
		if (index % 32 === 31) await new Promise<void>(resolve => setImmediate(resolve));
	}
	if (token?.isCancellationRequested) return [];
	return facts.map(symbol => {
		const document = openDocumentFor(symbol.file)
			?? TextDocument.create(pathToFileURL(symbol.file).toString(), "amx", 0, sources.get(symbol.file) ?? "");
		const root = workspaceRootFor(symbol.file);
		const kinds: Record<string, number> = { type: 23, enum: 10, function: 12, binding: 13, input: 13, diagram: 19, chart: 19, table: 19, dimension: 13, unit: 13 };
		return {
			name: symbol.name,
			kind: kinds[symbol.kind] ?? 13,
			containerName: path.relative(root, symbol.file),
			location: { uri: document.uri, range: rangeAt(document, symbol.from, symbol.to) }
		};
	});
}

function updateWorkspaceRoots(event: any): void {
	for (const folder of event.removed ?? []) {
		const removed = filePath(folder.uri);
		if (removed) {
			const canonical = canonicalPath(removed);
			const index = workspaceRoots.indexOf(canonical);
			if (index >= 0) workspaceRoots.splice(index, 1);
		}
	}
	for (const folder of event.added ?? []) {
		const added = filePath(folder.uri);
		if (added) {
			const canonical = canonicalPath(added);
			if (!workspaceRoots.includes(canonical)) workspaceRoots.push(canonical);
		}
	}
	refreshDiagnostics();
}

function formattingEdits(document: any): any[] {
	const text = document.getText();
	let parsed;
	try { parsed = parseDocumentText(text); }
	catch { return []; }
	const edits: any[] = [];
	for (const node of parsed.nodes) {
		if (node.type !== "executableCodeBlock" || !node.source) continue;
		const opening = sourceOffset(text, node.source);
		if (opening === undefined) continue;
		const lineStart = text.lastIndexOf("\n", Math.max(0, opening - 1)) + 1;
		const openingLineEnd = text.indexOf("\n", lineStart);
		if (openingLineEnd < 0) continue;
		const from = openingLineEnd + 1;
		const to = from + node.content.length;
		const newline = text.includes("\r\n") ? "\r\n" : "\n";
		const formatted = formatAmx(node.content).replace(/\n/g, newline);
		if (formatted !== node.content) edits.push({ range: { start: document.positionAt(from), end: document.positionAt(to) }, newText: formatted });
	}
	return edits;
}

function statementsOf(document: OpenAmxDocument): StatementNode[] {
	return document.nodes.flatMap(node => node.type === "executableCodeBlock" ? node.statements : []);
}

function rangeAt(document: any, from: number, to: number): any {
	return { start: document.positionAt(from), end: document.positionAt(to) };
}

function symbolKind(type: StatementNode["type"]): number {
	if (type === "typeDeclaration") return 23;
	if (type === "enumDeclaration") return 10;
	if (type === "functionDeclaration") return 12;
	if (type === "tableDeclaration" || type === "chartDeclaration" || type === "diagramDeclaration") return 19;
	return 13;
}

function documentSymbols(document: any): any[] {
	const text = document.getText();
	let parsed: OpenAmxDocument;
	try { parsed = parseDocumentText(text); }
	catch { return []; }
	const result: any[] = [];
	for (const statement of statementsOf(parsed)) {
		if (!("name" in statement) || statement.type === "showStatement"
			|| statement.type === "assignmentStatement" || statement.type === "compoundAssignmentStatement") continue;
		const selection = declarationNameRange(text, statement);
		if (!selection) continue;
		const children: any[] = [];
		if (statement.type === "typeDeclaration") {
			for (const field of statement.fields) {
				const range = sourceTokenRange(text, field.source, field.name);
				if (range) children.push({ name: field.name, kind: 8, range: rangeAt(document, range.from, range.to), selectionRange: rangeAt(document, range.from, range.to) });
			}
		} else if (statement.type === "enumDeclaration") {
			for (const member of statement.members) {
				const range = sourceTokenRange(text, member.nameSource, member.name);
				if (range) children.push({ name: member.name, kind: 22, range: rangeAt(document, range.from, range.to), selectionRange: rangeAt(document, range.from, range.to) });
			}
		} else if (statement.type === "diagramDeclaration") {
			for (const time of statement.times) {
				const range = sourceTokenRange(text, time.nameSource, time.name);
				if (range) children.push({ name: time.name, detail: "diagram-local time", kind: 13, range: rangeAt(document, range.from, range.to), selectionRange: rangeAt(document, range.from, range.to) });
			}
			for (const element of statement.content) {
				if (element.type !== "diagramElement") continue;
				const range = sourceTokenRange(text, element.nameSource, element.name);
				if (range) children.push({ name: element.name, detail: element.primitive, kind: 19, range: rangeAt(document, range.from, range.to), selectionRange: rangeAt(document, range.from, range.to) });
			}
		}
		const end = children.reduce((current, child) => Math.max(current, document.offsetAt(child.range.end)), selection.to);
		result.push({
			name: statement.name,
			kind: symbolKind(statement.type),
			range: rangeAt(document, selection.from, end),
			selectionRange: rangeAt(document, selection.from, selection.to),
			children
		});
	}
	return result;
}

function symbolSnapshot(document: any) {
	const text = document.getText();
	let parsed: OpenAmxDocument;
	try { parsed = parseDocumentText(text); }
	catch { return undefined; }
	let analysis;
	try { analysis = analyzeText(text, document.uri); }
	catch { analysis = undefined; }
	const file = filePath(document.uri);
	const entry = file ? canonicalPath(file) : document.uri;
	const moduleSources = new Map<string, string>();
	const sourceDocuments = new Map<string, any>();
	for (const moduleFile of analysis?.modules?.keys() ?? []) {
		const open = openDocumentFor(moduleFile);
		let source = open?.getText();
		if (source === undefined) {
			try { source = fs.readFileSync(moduleFile, "utf8"); }
			catch { continue; }
		}
		moduleSources.set(moduleFile, source);
		sourceDocuments.set(moduleFile, open ?? TextDocument.create(pathToFileURL(moduleFile).toString(), "amx", 0, source));
	}
	moduleSources.set(entry, text);
	sourceDocuments.set(entry, document);
	return { entry, parsed, analysis, facts: editorSymbolFacts(text, entry, parsed, analysis, moduleSources), sourceDocuments };
}

function selectedSymbol(snapshot: NonNullable<ReturnType<typeof symbolSnapshot>>, document: any, position: any) {
	const offset = document.offsetAt(position);
	return snapshot.facts.find(fact => fact.file === snapshot.entry && fact.from <= offset && offset < fact.to);
}

function locationFor(snapshot: NonNullable<ReturnType<typeof symbolSnapshot>>, file: string, from: number, to: number): any | undefined {
	const document = snapshot.sourceDocuments.get(file);
	return document ? { uri: document.uri, range: rangeAt(document, from, to) } : undefined;
}

connection.onHover((params: any, token: any) => {
	if (token?.isCancellationRequested) return null;
	const document = documents.get(params.textDocument.uri);
	if (!document || document.languageId !== "amx") return null;
	const snapshot = symbolSnapshot(document);
	if (!snapshot) return null;
	const found = selectedSymbol(snapshot, document, params.position);
	if (!found) return null;
	const origin = found.origin ? `\nImported from ${path.basename(found.origin)}` : "";
	return { contents: { kind: "markdown", value: `${found.detail}${origin}` }, range: rangeAt(document, found.from, found.to) };
});

connection.onDefinition((params: any, token: any) => {
	if (token?.isCancellationRequested) return null;
	const document = documents.get(params.textDocument.uri);
	if (!document || document.languageId !== "amx") return null;
	const snapshot = symbolSnapshot(document);
	if (!snapshot) return null;
	const found = selectedSymbol(snapshot, document, params.position);
	return found ? locationFor(snapshot, found.target.file, found.target.from, found.target.to) ?? null : null;
});

connection.onReferences((params: any, token: any) => {
	if (token?.isCancellationRequested) return [];
	const document = documents.get(params.textDocument.uri);
	if (!document || document.languageId !== "amx") return [];
	const snapshot = symbolSnapshot(document);
	if (!snapshot) return [];
	const found = selectedSymbol(snapshot, document, params.position);
	if (!found) return [];
	return snapshot.facts.filter(fact => fact.target.file === found.target.file
		&& fact.target.from === found.target.from && fact.target.to === found.target.to
		&& (params.context.includeDeclaration || !fact.declaration))
		.map(fact => locationFor(snapshot, fact.file, fact.from, fact.to)).filter(Boolean);
});

connection.onDocumentSymbol((params: any, token: any) => {
	if (token?.isCancellationRequested) return [];
	const document = documents.get(params.textDocument.uri);
	return document?.languageId === "amx" ? documentSymbols(document) : [];
});

connection.onCodeAction((params: any, token: any) => {
	if (token?.isCancellationRequested) return [];
	const document = documents.get(params.textDocument.uri);
	if (!document || document.languageId !== "amx") return [];
	const text = document.getText();
	let parsed: OpenAmxDocument;
	try { parsed = parseDocumentText(text); }
	catch { return []; }
	const diagnostics = (params.context.diagnostics ?? []).map((diagnostic: any) => ({
		code: String(diagnostic.code ?? ""),
		message: diagnostic.message,
		from: document.offsetAt(diagnostic.range.start),
		to: document.offsetAt(diagnostic.range.end)
	}));
	return editorCodeActionFacts(text, parsed, diagnostics).flatMap(fact => {
		const diagnostic = (params.context.diagnostics ?? []).find((item: any) =>
			String(item.code ?? "") === fact.code && item.message === `Unknown or not-yet-declared visualization '${fact.expected}'`);
		if (!diagnostic) return [];
		return [{
			title: fact.title,
			kind: "quickfix",
			diagnostics: [diagnostic],
			isPreferred: false,
			edit: { documentChanges: [{
				textDocument: { uri: document.uri, version: document.version },
				edits: [{ range: rangeAt(document, fact.from, fact.to), newText: fact.replacement }]
			}] }
		}];
	});
});

connection.onRequest("textDocument/prepareRename", (params: any, token: any) => {
	if (token?.isCancellationRequested) return null;
	const document = documents.get(params.textDocument.uri);
	if (!document || document.languageId !== "amx") return null;
	const snapshot = symbolSnapshot(document);
	const found = snapshot && selectedSymbol(snapshot, document, params.position);
	return found ? { range: rangeAt(document, found.from, found.to), placeholder: document.getText(rangeAt(document, found.from, found.to)) } : null;
});

connection.onRenameRequest((params: any, token: any) => {
	if (token?.isCancellationRequested || !isSafeRenameIdentifier(params.newName)) return null;
	const document = documents.get(params.textDocument.uri);
	if (!document || document.languageId !== "amx") return null;
	const snapshot = symbolSnapshot(document);
	if (!snapshot) return null;
	const offset = document.offsetAt(params.position);
	const plan = editorRenameFact(snapshot.facts, snapshot.entry, offset);
	if (!plan || plan.name === params.newName) return plan ? { documentChanges: [] } : null;
	if (snapshot.facts.some(fact => fact.declaration && fact.name === params.newName
		&& (fact.target.file !== plan.target.file || fact.target.from !== plan.target.from || fact.target.to !== plan.target.to))) return null;
	const editsByFile = new Map<string, Array<{ from: number; to: number }>>();
	for (const edit of plan.edits) editsByFile.set(edit.file, [...(editsByFile.get(edit.file) ?? []), edit]);
	const documentChanges: any[] = [];
	for (const [file, edits] of editsByFile) {
		const source = snapshot.sourceDocuments.get(file);
		if (!source) return null;
		const textEdits = edits.map(edit => ({
			range: rangeAt(source, edit.from, edit.to),
			newText: params.newName
		}));
		if (textEdits.some((edit, index) => source.getText(edit.range) !== plan.name)) return null;
		documentChanges.push({ textDocument: { uri: source.uri, version: source.version ?? null }, edits: textEdits });
	}
	return { documentChanges };
});

connection.onInitialize((params: any) => {
	workspaceRoots.splice(0, workspaceRoots.length);
	for (const folder of params.workspaceFolders ?? []) {
		const file = filePath(folder.uri);
		if (file) workspaceRoots.push(canonicalPath(file));
	}
	if (workspaceRoots.length === 0 && params.rootUri) {
		const root = filePath(params.rootUri);
		if (root) workspaceRoots.push(canonicalPath(root));
	}
	return {
		capabilities: {
			textDocumentSync: { openClose: true, change: TextDocumentSyncKind.Incremental },
			completionProvider: { triggerCharacters: ["."] },
			documentFormattingProvider: true,
			codeActionProvider: { codeActionKinds: ["quickfix"] },
			hoverProvider: true,
			definitionProvider: true,
			documentSymbolProvider: true,
			referencesProvider: true,
			renameProvider: { prepareProvider: true },
			signatureHelpProvider: { triggerCharacters: ["(", ","], retriggerCharacters: [","] },
			semanticTokensProvider: { legend: { tokenTypes: semanticTokenTypes, tokenModifiers: [] }, full: true },
			inlayHintProvider: true,
			workspaceSymbolProvider: true,
			foldingRangeProvider: true,
			workspace: { workspaceFolders: { supported: true, changeNotifications: true } }
		}
	};
});

documents.onDidOpen(() => refreshDiagnostics());
documents.onDidChangeContent(() => refreshDiagnostics());
documents.onDidClose(({ document }: { document: any }) => {
	clearDiagnostics(document.uri);
	refreshDiagnostics();
});
connection.onDidChangeWatchedFiles(() => refreshDiagnostics());
connection.onNotification("workspace/didChangeWorkspaceFolders", (params: any) => updateWorkspaceRoots(params.event));

connection.onRequest("textDocument/signatureHelp", (params: any, token: any) => {
	if (token?.isCancellationRequested) return null;
	const document = documents.get(params.textDocument.uri);
	return document?.languageId === "amx" ? signatureHelp(document, params.position) : null;
});

connection.onRequest("textDocument/semanticTokens/full", (params: any, token: any) => {
	if (token?.isCancellationRequested) return { data: [] };
	const document = documents.get(params.textDocument.uri);
	return { data: document?.languageId === "amx" ? semanticTokenData(document) : [] };
});

connection.onRequest("textDocument/inlayHint", (params: any, token: any) => {
	if (token?.isCancellationRequested) return [];
	const document = documents.get(params.textDocument.uri);
	return document?.languageId === "amx" ? inlayHints(document, params.range) : [];
});

connection.onRequest("textDocument/foldingRange", (params: any, token: any) => {
	if (token?.isCancellationRequested) return [];
	const document = documents.get(params.textDocument.uri);
	return document?.languageId === "amx" ? foldingRanges(document) : [];
});

connection.onRequest("workspace/symbol", (params: any, token: any) => {
	if (token?.isCancellationRequested || typeof params.query !== "string") return [];
	return workspaceSymbols(params.query, token);
});

connection.onCompletion((params: any, token: any) => {
	if (token?.isCancellationRequested) return null;
	const document = documents.get(params.textDocument.uri);
	if (!document || document.languageId !== "amx") return null;
	const text = document.getText();
	const cursor = document.offsetAt(params.position);
	const prepared = prepareEditorCompletion(text, cursor);
	if (!prepared) return null;
	let analysis;
	try { analysis = analyzeText(prepared.text, document.uri); }
	catch { analysis = undefined; }
	if (token?.isCancellationRequested) return null;
	return {
		isIncomplete: false,
		items: editorCompletionFacts(prepared.text, cursor, prepared.document, analysis, text)
			.slice(0, 200)
			.map(item => ({ label: item.label, kind: completionKind(item.kind) }))
	};
});

connection.onDocumentFormatting((params: any, token: any) => {
	if (token?.isCancellationRequested) return [];
	const document = documents.get(params.textDocument.uri);
	return document?.languageId === "amx" ? formattingEdits(document) : [];
});

documents.listen(connection);
connection.listen();