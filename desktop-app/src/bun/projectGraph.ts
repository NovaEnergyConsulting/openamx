import { createHash } from "node:crypto";
import { basename, dirname, relative, resolve, sep } from "node:path";
import { AmxError } from "../../../src/diagnostics/errors";
import type { ImportDeclarationNode, OpenAmxDocument, StatementNode } from "../../../src/ast/types";
import { analyzeEditorModules } from "../../../src/editor/moduleAnalysis";
import { parseDocumentText } from "../../../src/parser/parseDocument";
import { checkDocument, type ModuleCheckResult } from "../../../src/typechecker/checkDocument";
import { describeOutputSchemas } from "../../../src/runtime/outputData";
import { resolveDesktopInputs } from "./desktopWorkflow";
import type { ProjectFile, ProjectGraph, ProjectGraphEdge, ProjectGraphIssue, ProjectGraphNode } from "../shared/rpc";

const AMX_TEXT_LIMIT = 2_000_000;
const MAX_GRAPH_ISSUES = 100;
const MAX_GRAPH_TEXT = 1000;
const SNIPPET_CODE_POINTS = 240;

interface GraphInput {
	root: string;
	files: ProjectFile[];
	sourceOverlay: ReadonlyMap<string, string>;
	inputMappings: string[];
	isAllowedFile: (file: string) => boolean;
	readText: (file: string, limit: number) => string;
}

interface ImportEdgeCandidate {
	sourcePath: string;
	targetPath: string;
	label: string;
}

function projectPath(root: string, file: string): string {
	return relative(root, file).split(sep).join("/");
}

function fileId(path: string): string {
	return `file:${path}`;
}

function endpointId(kind: "input" | "output" | "export", path: string, identity: string): string {
	const hash = createHash("sha256").update(JSON.stringify([path, identity])).digest("hex");
	return `endpoint:${kind}:${hash}`;
}

function safeText(value: string, limit = MAX_GRAPH_TEXT): string {
	return Array.from(value).slice(0, limit).join("");
}

function scrubAbsolutePaths(value: string): string {
	return value.replace(/(^|[\s"'=(])(?:[A-Za-z]:[\\/]|\\\\|\/)[^\r\n]*/gm, "$1[path]");
}

function snippetFrom(text: string): { title?: string; snippet?: string } {
	const heading = /^(?: {0,3})#(?!#)[ \t]+(.+?)[ \t]*#*[ \t]*$/m.exec(text);
	const title = heading ? scrubAbsolutePaths(heading[1].trim()) : undefined;
	const opening = heading
		? text.slice(heading.index + heading[0].length).split(/^(?: {0,3})(?:`{3,}|~{3,})/m, 1)[0]
		: text.split(/^(?: {0,3})(?:`{3,}|~{3,})/m, 1)[0];
	const openingText = opening.replace(/^[ \t]*#{1,6}[ \t]+.*$/gm, "").trim().replace(/\s+/g, " ");
	if (!openingText) return { title };
	const codePoints = Array.from(openingText);
	const truncated = codePoints.length > SNIPPET_CODE_POINTS;
	const snippetSource = truncated ? codePoints.slice(0, SNIPPET_CODE_POINTS).join("") : openingText;
	const snippet = `${scrubAbsolutePaths(snippetSource)}${truncated ? "..." : ""}`;
	return { title, snippet };
}

function statementsOf(document: OpenAmxDocument): StatementNode[] {
	return document.nodes.flatMap(node => node.type === "executableCodeBlock" ? node.statements : []);
}

function importsOf(document: OpenAmxDocument): ImportDeclarationNode[] {
	return statementsOf(document).filter((statement): statement is ImportDeclarationNode => statement.type === "importDeclaration");
}

function exportedNamesOf(document: OpenAmxDocument): Set<string> {
	const names = new Set<string>();
	for (const statement of statementsOf(document)) {
		switch (statement.type) {
			case "typeDeclaration":
			case "enumDeclaration":
			case "functionDeclaration":
			case "dimensionDeclaration":
			case "unitDeclaration":
			case "variableDeclaration":
				if (statement.exported) names.add(statement.name);
				break;
			case "exportNamesDeclaration":
				for (const name of statement.names) names.add(name.name);
				break;
		}
	}
	return names;
}

function issueKey(issue: ProjectGraphIssue): string {
	return `${issue.code}\0${issue.path}\0${issue.message}`;
}

export function buildProjectGraph(input: GraphInput): ProjectGraph {
	const filesByPath = new Map<string, ProjectFile>();
	const filesByAbsolutePath = new Map<string, ProjectFile>();
	const nodes: ProjectGraphNode[] = [];
	const fileNodesByPath = new Map<string, Extract<ProjectGraphNode, { kind: "file" }>>();
	const edgesById = new Map<string, ProjectGraphEdge>();
	const issues: ProjectGraphIssue[] = [];
	const issueKeys = new Set<string>();
	const textByAbsolutePath = new Map<string, string>();
	const documents = new Map<string, OpenAmxDocument>();
	const moduleChecks = new Map<string, ModuleCheckResult>();
	const importsByPath = new Map<string, ImportDeclarationNode[]>();
	const importCandidates: ImportEdgeCandidate[] = [];

	function addIssue(code: string, path: string, message: string): void {
		const issue = { code, path: safeText(path, 4096), message: safeText(message) };
		const key = issueKey(issue);
		if (issueKeys.has(key) || issues.length >= MAX_GRAPH_ISSUES) return;
		issueKeys.add(key);
		if (issues.length === MAX_GRAPH_ISSUES - 1) {
			const summary = { code: "issues-truncated", path: issue.path, message: "Additional graph issues were omitted." };
			issueKeys.add(issueKey(summary));
			issues.push(summary);
			return;
		}
		issues.push(issue);
	}

	function addRelationship(source: string, targetId: string, relationship: ProjectGraphEdge["relationship"], label: string): void {
		const boundedLabel = safeText(label, 240);
		const hash = createHash("sha256").update(JSON.stringify([source, relationship, targetId, boundedLabel])).digest("hex");
		const id = `edge:${hash}`;
		edgesById.set(id, { id, source, target: targetId, relationship, label: boundedLabel });
	}

	function addEdge(sourcePath: string, targetId: string, relationship: ProjectGraphEdge["relationship"], label: string): void {
		addRelationship(fileId(sourcePath), targetId, relationship, label);
	}

	function absolutePath(path: string): string {
		return resolve(input.root, path);
	}

	function readAmxText(file: string): string {
		const canonical = resolve(file);
		const cached = textByAbsolutePath.get(canonical);
		if (cached !== undefined) return cached;
		if (!input.isAllowedFile(canonical)) throw new Error("Project file is unavailable.");
		const overlay = input.sourceOverlay.get(canonical);
		const text = overlay ?? input.readText(canonical, AMX_TEXT_LIMIT);
		if (text.length > AMX_TEXT_LIMIT) throw new Error("AMX document exceeds its text limit.");
		textByAbsolutePath.set(canonical, text);
		return text;
	}

	function parseAmx(file: string, path: string): OpenAmxDocument | undefined {
		const cached = documents.get(file);
		if (cached) return cached;
		try {
			const document = parseDocumentText(readAmxText(file));
			documents.set(file, document);
			importsByPath.set(path, importsOf(document));
			return document;
		} catch {
			addIssue("document-parse", path, "The AMX document could not be parsed.");
			return undefined;
		}
	}

	for (const file of input.files) {
		const path = file.path.split("\\").join("/");
		const absolute = absolutePath(file.path);
		filesByPath.set(path, file);
		filesByAbsolutePath.set(absolute, file);
		const node: Extract<ProjectGraphNode, { kind: "file" }> = {
			id: fileId(path),
			kind: "file",
			path,
			fileKind: file.kind,
			title: basename(path),
		};
		nodes.push(node);
		fileNodesByPath.set(path, node);
	}

	for (const file of input.files) {
		if (file.kind !== "amx") continue;
		const path = file.path.split("\\").join("/");
		const absolute = absolutePath(file.path);
		try {
			const text = readAmxText(absolute);
			const info = snippetFrom(text);
			const node = fileNodesByPath.get(path);
			if (node) {
				if (info.title) node.title = info.title;
				if (info.snippet) node.snippet = info.snippet;
			}
		} catch {
			addIssue("document-read", path, "The AMX document could not be read within its safe text limit.");
		}
		parseAmx(absolute, path);
	}

	for (const file of input.files) {
		if (file.kind !== "amx") continue;
		const sourcePath = file.path.split("\\").join("/");
		const sourceAbsolute = absolutePath(file.path);
		const document = documents.get(sourceAbsolute);
		if (!document) continue;

		for (const importNode of importsByPath.get(sourcePath) ?? []) {
			const target = importNode.path;
			if (!(target.startsWith("./") || target.startsWith("../"))
				|| target.includes("\\") || !target.endsWith(".amx")) {
				addIssue("import-unresolved", sourcePath, "An import does not resolve to a listed project AMX file.");
				continue;
			}
			const targetAbsolute = resolve(dirname(sourceAbsolute), target);
			const targetPath = projectPath(input.root, targetAbsolute);
			const targetFile = filesByPath.get(targetPath);
			let targetDocument: OpenAmxDocument | undefined;
			try {
				if (targetFile?.kind === "amx" && input.isAllowedFile(targetAbsolute)) {
					targetDocument = parseAmx(targetAbsolute, targetPath);
				}
			} catch {
				targetDocument = undefined;
			}
			if (!targetDocument) {
				addIssue("import-unresolved", sourcePath, "An import does not resolve to a readable, valid project AMX file.");
				continue;
			}
			const targetExports = exportedNamesOf(targetDocument);
			if (importNode.names.some(name => !targetExports.has(name.name))) {
				addIssue("import-unresolved", sourcePath, "An imported name is not exported by its target module.");
				continue;
			}
			const names = importNode.names.map(name => name.name).join(", ");
			importCandidates.push({ sourcePath, targetPath, label: `Import ${names || basename(targetPath)}` });
		}
	}

	const visiting = new Set<string>();
	const visited = new Set<string>();
	const cycleEdges = new Set<ImportEdgeCandidate>();
	const adjacency = new Map<string, ImportEdgeCandidate[]>();
	for (const edge of importCandidates) {
		const outgoing = adjacency.get(edge.sourcePath) ?? [];
		outgoing.push(edge);
		adjacency.set(edge.sourcePath, outgoing);
	}
	function visitImports(path: string): void {
		if (visited.has(path)) return;
		visiting.add(path);
		for (const edge of adjacency.get(path) ?? []) {
			if (visiting.has(edge.targetPath)) {
				cycleEdges.add(edge);
				addIssue("import-cycle", edge.sourcePath, "A cyclic import edge was omitted.");
				continue;
			}
			visitImports(edge.targetPath);
		}
		visiting.delete(path);
		visited.add(path);
	}
	for (const file of input.files) if (file.kind === "amx") visitImports(file.path.split("\\").join("/"));
	for (const edge of importCandidates) {
		if (!cycleEdges.has(edge)) addEdge(edge.sourcePath, fileId(edge.targetPath), "import", edge.label);
	}

	for (const file of input.files) {
		if (file.kind !== "amx") continue;
		const path = file.path.split("\\").join("/");
		const absolute = absolutePath(file.path);
		const document = documents.get(absolute);
		if (!document) continue;

		for (const name of exportedNamesOf(document)) {
			const targetId = endpointId("export", path, name);
			nodes.push({ id: targetId, kind: "endpoint", endpointKind: "export", label: safeText(`Export ${name}`, 240) });
			addEdge(path, targetId, "export", `Export ${name}`);
		}

		try {
			let checkResult = moduleChecks.get(absolute);
			if (!checkResult) {
				const resolver = (_fromFile: string, targetPath: string) => {
					const targetAbsolute = resolve(targetPath);
					const targetPathInProject = projectPath(input.root, targetAbsolute);
					const targetFile = filesByPath.get(targetPathInProject);
					if (!targetFile || targetFile.kind !== "amx" || !input.isAllowedFile(targetAbsolute)) {
						throw new Error("Module is not a listed project AMX file.");
					}
					return { file: targetAbsolute, text: readAmxText(targetAbsolute) };
				};
				const analysis = analyzeEditorModules(readAmxText(absolute), absolute, resolver, input.root);
				for (const record of analysis.modules?.values() ?? []) {
					moduleChecks.set(resolve(record.file), record.checkResult);
				}
				checkResult = moduleChecks.get(absolute) ?? checkDocument(document, absolute);
				moduleChecks.set(absolute, checkResult);
			}
			for (const output of describeOutputSchemas(checkResult.exportedBindings, checkResult.exportedTypes)) {
				const targetId = endpointId("output", path, output.name);
				nodes.push({ id: targetId, kind: "endpoint", endpointKind: "output", label: safeText(`Output ${output.name}`, 240) });
				addEdge(path, targetId, "data-output", `Output ${output.name}`);
			}
		} catch (error) {
			const message = error instanceof Error ? error.message : "";
			const issuePath = error instanceof AmxError && error.file
				? filesByAbsolutePath.has(resolve(error.file)) ? projectPath(input.root, resolve(error.file)) : path
				: path;
			if (/exceeds the 101-module analysis limit/.test(message)) {
				addIssue("module-limit", path, "AMX module analysis exceeded the 101-module limit.");
			} else if (error instanceof AmxError && error.code === "AMX5003") {
				addIssue("import-cycle", issuePath, "A cyclic import was detected during module analysis.");
			} else if (error instanceof AmxError && error.code === "AMX5001") {
				addIssue("import-unresolved", issuePath, "A module import could not be resolved safely.");
			}
		}

		try {
			const resolved = resolveDesktopInputs(input.root, readAmxText(absolute), input.inputMappings);
			if (resolved.configuration.diagnostics.length) {
				addIssue("input-configuration", path, "One or more input mappings could not be resolved safely.");
			}
			const sourceByName = new Map(resolved.configuration.inputs.map(item => [item.name, item.source]));
			const pathByName = new Map(resolved.mappings.map(mapping => {
				const separator = mapping.indexOf("=");
				return [mapping.slice(0, separator), mapping.slice(separator + 1)] as const;
			}));
			for (const [name, source] of sourceByName) {
				const mappedPath = pathByName.get(name);
				const targetAbsolute = mappedPath ? resolve(mappedPath) : undefined;
				const targetPath = targetAbsolute ? projectPath(input.root, targetAbsolute) : "";
				const targetFile = filesByPath.get(targetPath);
				if (source === "project" && targetFile && (targetFile.kind === "csv" || targetFile.kind === "json")
					&& input.isAllowedFile(targetAbsolute!)) {
					addEdge(targetPath, fileId(path), "data-input", `Input ${name}`);
					continue;
				}
				const sourceId = endpointId("input", path, `${source}:${name}`);
				nodes.push({ id: sourceId, kind: "endpoint", endpointKind: "input", label: safeText(`Input ${name}`, 240) });
				addRelationship(sourceId, fileId(path), "data-input", `Input ${name}`);
			}
		} catch {
			addIssue("input-configuration", path, "Input mappings could not be inspected safely.");
		}
	}

	const uniqueNodes = new Map(nodes.map(node => [node.id, node]));
	return {
		nodes: [...uniqueNodes.values()].sort((left, right) => left.id < right.id ? -1 : left.id > right.id ? 1 : 0),
		edges: [...edgesById.values()].sort((left, right) => left.id < right.id ? -1 : left.id > right.id ? 1 : 0),
		issues: issues.sort((left, right) => {
			const leftKey = issueKey(left);
			const rightKey = issueKey(right);
			return leftKey < rightKey ? -1 : leftKey > rightKey ? 1 : 0;
		})
	};
}
