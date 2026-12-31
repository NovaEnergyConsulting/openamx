import { createHash, randomUUID } from "node:crypto";
import { closeSync, cpSync, existsSync, fchmodSync, fsyncSync, lstatSync, mkdirSync, openSync, readFileSync, readlinkSync, readSync, readdirSync, realpathSync, renameSync, rmSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { AmxError, type AmxDiagnostic } from "../../../src/diagnostics/errors";
import { parseDocumentText } from "../../../src/parser/parseDocument";
import { analyzeEditorModules } from "../../../src/editor/moduleAnalysis";
import { editorCompletionFacts, prepareEditorCompletion } from "../../../src/editor/completion";
import { editorHighlightFacts } from "../../../src/editor/highlighting";
import { editorFoldingFacts } from "../../../src/editor/folding";
import { editorInlayHintFacts } from "../../../src/editor/inlayHints";
import { editorSignatureHelpFacts } from "../../../src/editor/signatureHelp";
import { editorSymbolFacts } from "../../../src/editor/symbols";
import { editorWorkspaceSymbolFacts } from "../../../src/editor/workspaceSymbols";
import { editorCodeActionFacts, editorRenameFact, isSafeRenameIdentifier } from "../../../src/editor/refactoring";
import { sourceOffset } from "../../../src/editor/sourceRanges";
import { formatAmxDocument } from "../../../src/formatter/formatAmx";
import { loadEntryModule } from "../../../src/runtime/moduleLoader";
import { renderPreparedHtml } from "../../../src/renderer/renderHtml";
import { preparePdfReport, serializePdfReport } from "../../../src/renderer/reportPdf";
import { preparePdfDestination, writePdfAtomically } from "../../../src/runtime/pdfDestination";
import { prepareDocxReport, serializeDocxReport } from "../../../src/renderer/reportDocx";
import { prepareDocxDestination, writeDocxAtomically } from "../../../src/runtime/docxDestination";
import { prepareReport } from "../../../src/renderer/reportPreparation";
import { effectiveReportAccent, validateReportSettings } from "../../../src/renderer/reportPreparation";
import { hasSymlink, isContained } from "../../../src/renderer/reportPaths";
import { parseFrontMatter } from "../../../src/parser/parseFrontMatter";
import { readConfiguration, readConfigurationRevision, readConfigurationSnapshot, updateConfiguration, validateProjectGraphState } from "./configuration";
import { updateReportFrontmatter } from "./desktopSettings";
import { buildProjectGraph } from "./projectGraph";
	import { resolveDesktopInputs, validateDesktopDestination, validateDesktopMappings, writeDesktopData, writeDesktopHtml } from "./desktopWorkflow";
import { inspectTranspiledGraphWrite, TranspileOutputError, writeTranspiledGraph } from "../../../src/transpiler/outputWriter";
import { desktopWorkerUrl } from "./workerEntrypoint";
import { createPingResponse, type ActiveDocumentRequestIdentity, type DesktopGraphPreview, type DesktopJobIdentity, type DesktopJobOperation, type DesktopJobResult, type DesktopJobSnapshot, type DesktopOutputPathState, type DesktopRPCClient, type DesktopRPCError, type DesktopRPCResponse, type DocumentKind, type OpenDocument, type ProjectCreationIntent, type ProjectFile, type ProjectFileKind, type ProjectGraph, type ProjectGraphState, type RecoveryItem, type RunSummary, type TextAnalysis, type TextDiagnostic, type WorkbenchState, type RecentProject, type ReportSettingKey, type ReportSettingsSnapshot, type ReportSettingsValues, type TransitionAction } from "../shared/rpc";
import type { PreviewNavigationTarget } from "../../../src/renderer/renderHtml";
import { isBoundedTypeScriptGraphResult, type WorkerJobMessage, type WorkerJobRequest, type WorkerJobResult } from "./jobProtocol";
import { materializeDesktopGuide, readDesktopAmxSkillResource } from "./guideResources";

const MAX_TEXT = 2_000_000;
const MAX_WORKSPACE_SYMBOL_FILE_BYTES = 8_000_000;
const MAX_WORKSPACE_SYMBOL_TOTAL_BYTES = 64_000_000;
const MAX_DATA_TEXT = 20_000_000;
const MAX_HTML = 8_000_000;
const MAX_FILES = 5000;
const MAX_FOLDERS = 5000;
const MAX_PROJECT_ITEM_BATCH = 100;
const MAX_PROJECT_ITEM_ENTRIES = 10_000;
const MAX_PROJECT_IMPORT_SCAN_ENTRIES = 10_000;
const IGNORED = new Set(["node_modules", "build", "dist", "artifacts", "generated", "out"]);
const REPORT_SETTING_KEYS: ReportSettingKey[] = ["organization", "logo", "logoAlt", "stylesheet", "accent", "author", "status", "classification", "footer", "sourceVisible", "imageWidth"];
const PREVIEW_LOCAL_EXTENSIONS = new Set([".pdf", ".png", ".jpg", ".jpeg", ".txt", ".csv", ".json"]);

interface ProjectItemSnapshotEntry {
	path: string;
	type: "file" | "folder" | "symlink";
	dev: number;
	ino: number;
	mode: number;
	size: number;
	mtimeMs: number;
	digest?: string;
	linkTarget?: string;
}

interface ProjectItemBudget { entries: number; }

class ProjectItemOperationFailure extends Error {
	constructor(readonly code: string, message: string) { super(message); }
}

function normalizedProjectItemPath(path: string, allowRoot = false): string {
	if (typeof path !== "string" || path.length > 1024 || path.includes("\\") || path.startsWith("/") || /[\u0000-\u001f\u007f]/u.test(path))
		throw new Error("Project-item paths must be bounded, normalized relative paths.");
	if (allowRoot && path === "") return "";
	const parts = path.split("/");
	if (parts.some(part => !part || part === "." || part === ".." || part.startsWith(".") || part.includes(":") || IGNORED.has(part)))
		throw new Error("Project-item path contains an unsupported segment.");
	return path;
}

function fileDigest(path: string): string {
	const descriptor = openSync(path, "r");
	try {
		const digest = createHash("sha256");
		const chunk = Buffer.allocUnsafe(64 * 1024);
		let position = 0;
		while (true) {
			const length = readSync(descriptor, chunk, 0, chunk.length, position);
			if (!length) break;
			digest.update(chunk.subarray(0, length));
			position += length;
		}
		return digest.digest("hex");
	} finally { closeSync(descriptor); }
}

function pathEntryExists(path: string): boolean {
	try { lstatSync(path); return true; }
	catch (error) {
		if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
		throw error;
	}
}

function collectProjectItemSnapshot(path: string, budget: ProjectItemBudget): ProjectItemSnapshotEntry[] {
	const entries: ProjectItemSnapshotEntry[] = [];
	function visit(candidate: string): void {
		const metadata = lstatSync(candidate);
		budget.entries++;
		if (budget.entries > MAX_PROJECT_ITEM_ENTRIES) throw new Error(`Project-item operation exceeds the ${MAX_PROJECT_ITEM_ENTRIES}-entry limit.`);
		const entry: ProjectItemSnapshotEntry = {
			path: candidate,
			type: metadata.isSymbolicLink() ? "symlink" : metadata.isDirectory() ? "folder" : metadata.isFile() ? "file" : "folder",
			dev: Number(metadata.dev), ino: Number(metadata.ino), mode: metadata.mode & 0o777,
			size: metadata.size, mtimeMs: metadata.mtimeMs
		};
		if (!metadata.isSymbolicLink() && !metadata.isDirectory() && !metadata.isFile()) throw new Error(`Unsupported filesystem entry: ${candidate}`);
		if (metadata.isSymbolicLink()) entry.linkTarget = readlinkSync(candidate);
		if (metadata.isFile()) entry.digest = fileDigest(candidate);
		entries.push(entry);
		if (metadata.isDirectory()) {
			for (const child of readdirSync(candidate)) visit(join(candidate, child));
		}
	}
	visit(path);
	return entries;
}

function projectItemSnapshotMatches(entries: readonly ProjectItemSnapshotEntry[]): boolean {
	for (const expected of entries) {
		try {
			const current = lstatSync(expected.path);
			if (Number(current.dev) !== expected.dev || Number(current.ino) !== expected.ino || (current.mode & 0o777) !== expected.mode
				|| current.size !== expected.size || current.mtimeMs !== expected.mtimeMs) return false;
			if (expected.type === "symlink") {
				if (!current.isSymbolicLink() || readlinkSync(expected.path) !== expected.linkTarget) return false;
			} else if (expected.type === "folder") {
				if (!current.isDirectory()) return false;
			} else if (!current.isFile() || fileDigest(expected.path) !== expected.digest) return false;
		} catch { return false; }
	}
	return true;
}

function hash(text: string): string {
	return createHash("sha256").update(text).digest("hex");
}

function destinationSnapshot(path: string): DestinationSnapshot {
	try {
		const metadata = lstatSync(path);
		if (metadata.isSymbolicLink() || !metadata.isFile()) throw new Error("Export destination must be a regular file, not a symlink.");
		const file = openSync(path, "r");
		try {
			const digest = createHash("sha256");
			const chunk = Buffer.allocUnsafe(64 * 1024);
			let position = 0;
			while (true) {
				const bytes = readSync(file, chunk, 0, chunk.length, position);
				if (bytes === 0) break;
				digest.update(chunk.subarray(0, bytes));
				position += bytes;
			}
			return { exists: true, hash: digest.digest("hex") };
		} finally { closeSync(file); }
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === "ENOENT") return { exists: false };
		throw error;
	}
}

function sameDestinationSnapshot(left: DestinationSnapshot, right: DestinationSnapshot): boolean {
	return left.exists === right.exists && left.hash === right.hash;
}

function errorResult<T>(error: DesktopRPCError): DesktopRPCResponse<T> {
	return { ok: false, error };
}

function diagnostic(error: unknown, file?: string): AmxDiagnostic {
	if (error instanceof AmxError) {
		return { code: error.code, message: error.message, file: error.file ?? file, line: error.line, column: error.column };
	}
	const message = error instanceof Error ? error.message : String(error);
	const location = message.match(/\bat (\d+):(\d+)/);
	return { code: "AMX3001", message, file, line: location ? Number(location[1]) : undefined, column: location ? Number(location[2]) : undefined };
}

function diagnostics(error: unknown, file?: string, privatePaths: string[] = []): TextDiagnostic[] {
	const errors = error instanceof AmxError && error.diagnostics?.length ? error.diagnostics : [diagnostic(error, file)];
	return errors.slice(0, 100).map(item => {
		let message = item.message;
		for (const privatePath of [...privatePaths].sort((left, right) => right.length - left.length)) {
			message = message.replaceAll(privatePath, "[local input]");
		}
		return {
			code: item.code.slice(0, 32), message: message.slice(0, 1000), file: item.file?.slice(0, 1000),
			line: item.line, column: item.column, inputName: item.inputName?.slice(0, 100),
			dataPath: item.dataPath?.slice(0, 500), dataLine: item.dataLine, dataColumn: item.dataColumn
		};
	});
}

function within(root: string, candidate: string): string | undefined {
	const canonicalRoot = realpathSync(root);
	const absolute = resolve(root, candidate);
	if (!existsSync(absolute)) return undefined;
	const canonical = realpathSync(absolute);
	const relation = relative(canonicalRoot, canonical);
	return relation === "" || (!relation.startsWith("..") && !relation.startsWith("/")) ? canonical : undefined;
}

function documentKind(file: string): ProjectFileKind | undefined {
	const extension = extname(file);
	if (extension === ".amx") return "amx";
	if (extension === ".csv") return "csv";
	if (extension === ".json") return "json";
	if (extension === ".css") return "css";
	if (extension === ".html") return "html-output";
	if (extension === ".pdf") return "pdf-output";
	if (extension === ".docx") return "docx-output";
	return undefined;
}

function documentTextLimit(file: string): number {
	return extname(file) === ".csv" || extname(file) === ".json" ? MAX_DATA_TEXT : MAX_TEXT;
}

function validProjectFile(file: string): boolean {
	return documentKind(file) !== undefined && lstatSync(file).isFile();
}

function allowedFile(root: string, file: string): boolean {
	const parts = relative(root, file).split(sep);
	if (!parts.length || parts.some(part => !part || part.startsWith(".") || IGNORED.has(part))) return false;
	let candidate = root;
	for (const part of parts) {
		candidate = join(candidate, part);
		if (lstatSync(candidate).isSymbolicLink()) return false;
	}
	return validProjectFile(file);
}

function allowedDirectory(root: string, directory: string): boolean {
	const target = resolve(directory);
	const path = relative(root, target);
	if (path.startsWith("..") || path.startsWith(sep)) return false;
	let candidate = root;
	for (const part of path ? path.split(sep) : []) {
		if (!part || part.startsWith(".") || IGNORED.has(part)) return false;
		candidate = join(candidate, part);
		if (!existsSync(candidate)) return false;
		const entry = lstatSync(candidate);
		if (entry.isSymbolicLink() || !entry.isDirectory()) return false;
	}
	return statSync(candidate).isDirectory() && realpathSync(candidate) === candidate;
}

function amxImportPaths(text: string): string[] {
	const paths: string[] = [];
	for (const node of parseDocumentText(text).nodes) {
		if (node.type !== "executableCodeBlock") continue;
		for (const statement of node.statements) {
			if (statement.type === "importDeclaration") paths.push(statement.path);
		}
	}
	return paths;
}

export function resolvePreviewNavigationTarget(
	target: PreviewNavigationTarget,
	projectRoot: string,
	documentPath: string
): { kind: "external"; href: string } | { kind: "local"; path: string } | { kind: "amx"; path: string } {
	if (target.kind === "external") {
		if (typeof target.href !== "string" || target.href.length > 8192) throw new Error("Preview link target is invalid.");
		const url = new URL(target.href);
		if ((url.protocol !== "http:" && url.protocol !== "https:") || url.username || url.password) {
			throw new Error("Only credential-free HTTP and HTTPS preview links can be opened.");
		}
		return { kind: "external", href: url.href };
	}
	if ((target.kind !== "local" && target.kind !== "amx") || typeof target.path !== "string" || !target.path || target.path.length > 4096) {
		throw new Error("Preview local-file target is invalid.");
	}
	// Shared narrative preparation has already decoded the relative URI path.
	const path = target.path;
	if (path.startsWith("/") || path.includes("\\") || /^[A-Za-z]:/.test(path) || /[\u0000-\u001f\u007f]/u.test(path)) {
		throw new Error("Preview local-file target must be relative to its source document.");
	}
	const root = realpathSync(projectRoot);
	const sourceDirectory = realpathSync(dirname(resolve(documentPath)));
	if (sourceDirectory !== root && !isContained(root, sourceDirectory)) throw new Error("Preview source document is outside the project root.");
	const segments = path.split("/");
	if (segments.some(segment => segment === "" || segment === ".")) throw new Error("Preview local-file path contains an invalid segment.");
	const candidate = resolve(sourceDirectory, ...segments);
	if (!isContained(root, candidate) || hasSymlink(root, candidate) || !existsSync(candidate) || !lstatSync(candidate).isFile()) {
		throw new Error("Preview local-file target is missing, linked, non-regular, or outside the project.");
	}
	const canonical = realpathSync(candidate);
	if (target.kind === "amx") {
		if (extname(canonical) !== ".amx" || !allowedFile(root, canonical)) {
			throw new Error("Preview AMX target is hidden, unsupported, or outside the project.");
		}
		return { kind: "amx", path: canonical };
	}
	if (!isContained(root, canonical) || !PREVIEW_LOCAL_EXTENSIONS.has(extname(canonical).toLowerCase())) {
		throw new Error("Preview local-file target is outside the project or has an unsupported file type.");
	}
	return { kind: "local", path: canonical };
}

function isPreviewTargetMap(value: unknown): value is Readonly<Record<string, PreviewNavigationTarget>> {
	if (!value || typeof value !== "object" || Array.isArray(value)) return false;
	return Object.entries(value).every(([targetId, target]) => {
		if (!/^[a-f0-9]{32}$/.test(targetId) || !target || typeof target !== "object" || Array.isArray(target)) return false;
		const item = target as Record<string, unknown>;
		const fields = Object.keys(item).sort().join(",");
		if (item.kind === "external") {
			if (fields !== "href,kind" || typeof item.href !== "string" || item.href.length > 8192) return false;
			try {
				const url = new URL(item.href);
				return (url.protocol === "http:" || url.protocol === "https:") && !url.username && !url.password;
			} catch { return false; }
		}
		if ((item.kind !== "local" && item.kind !== "amx") || fields !== "kind,path" || typeof item.path !== "string"
			|| !item.path || item.path.length > 4096 || item.path.startsWith("/")
			|| item.path.includes("\\") || /^[A-Za-z]:/.test(item.path)
			|| /[\u0000-\u001f\u007f]/u.test(item.path)) return false;
		return true;
	});
}

function projectError(message: string): DesktopRPCError {
	return { code: "DESKTOP_PROJECT", message };
}

function summarizeBindings(loaded: Awaited<ReturnType<typeof loadEntryModule>>): RunSummary {
	const inputNames = new Set<string>();
	for (const node of loaded.doc.nodes) {
		if (node.type === "executableCodeBlock") {
			for (const statement of node.statements) {
				if (statement.type === "inputDeclaration") inputNames.add(statement.name);
			}
		}
	}
	const values: RunSummary["values"] = [];
	for (const [name, value] of Object.entries(loaded.env.toObject())) {
		if (inputNames.has(name) || values.length >= 100) continue;
		if (value === null || typeof value === "boolean" || typeof value === "number") values.push({ name, value });
		else if (typeof value === "string") values.push({ name, value: value.slice(0, 500) });
		else if (Array.isArray(value)) values.push({ name, value: `[${value.length} items]` });
		else if (typeof value === "object") values.push({ name, value: "Record" });
	}
	return { values };
}

interface MappedInputBinding {
	inputName: string;
	dataFormat: "json" | "csv";
	ownerPath: string;
}

interface ExternalInputIdentity {
	publicUri: string;
	label: string;
	inputName: string;
	dataFormat: "json" | "csv";
}

interface SessionDocument extends OpenDocument {
	path: string;
	externalIdentity?: ExternalInputIdentity;
	mappedInput?: MappedInputBinding;
}

interface RecoverySnapshot {
	root: string;
	active?: string;
	documents: Array<{ path: string; text: string; diskHash: string; revision: number }>;
}

type ExportExtension = ".html" | ".pdf" | ".docx" | ".json" | ".csv";

interface DestinationSnapshot {
	exists: boolean;
	hash?: string;
}

interface ExportSelection {
	id: string;
	path: string;
	extension: ExportExtension;
	identity: ActiveDocumentRequestIdentity;
	snapshot: DestinationSnapshot;
}

interface GraphDestinationSnapshot {
	path: string;
	device: number;
	inode: number;
}

interface GraphExportSelection {
	id: string;
	directory: string;
	snapshot: GraphDestinationSnapshot;
	identity: ActiveDocumentRequestIdentity;
}

interface RegisteredGraphOutput {
	directory: string;
	snapshot: GraphDestinationSnapshot;
	entryRelativePath: string;
	projectRoot: string;
}

interface ActiveJob extends DesktopJobSnapshot {
	worker?: Worker;
	documentPath: string;
	diagnosticPath: string;
	projectRoot: string;
	inputPaths: string[];
	privatePaths: string[];
	sourcePaths: string[];
	sourceRevisions: Array<{ path: string; revision?: number; diskHash?: string; present: boolean }>;
	destination?: string;
	destinationSelected?: boolean;
	destinationSelectionId?: string;
	destinationSnapshot?: DestinationSnapshot;
	previewTargets?: Map<string, PreviewNavigationTarget>;
	previewToken?: string;
	graphDestination?: string;
	graphDestinationSnapshot?: GraphDestinationSnapshot;
	graphDestinationSelectionId?: string;
	graphPreview?: DesktopGraphPreview;
	outputPathStates?: DesktopOutputPathState[];
	workerResultReceived: boolean;
}

export interface DesktopService extends DesktopRPCClient {
	setProjectRoot(root: string, action?: TransitionAction): void;
}

export interface DesktopPicker {
	choose(options: { directory: boolean; extension?: string; fileName?: string; root?: string }): Promise<string | undefined>;
	confirmTransition?(operation: "project" | "quit"): Promise<TransitionAction>;
	confirmOverwrite?(fileName: string): boolean | Promise<boolean>;
	confirmGraphOverwrite?(directory: string, outputPaths: readonly string[]): boolean | Promise<boolean>;
	confirmPreviewNavigation?(target: { kind: "external"; href: string } | { kind: "local"; path: string }): boolean | Promise<boolean>;
	openExternal?(url: string): boolean | Promise<boolean>;
	openPath?(path: string): boolean | Promise<boolean>;
	revealPath?(path: string): boolean | Promise<boolean>;
}

function graphDestinationSnapshot(directory: string): GraphDestinationSnapshot {
	if (typeof directory !== "string" || !directory || directory.length > 4096) throw new Error("Graph output directory is invalid.");
	const absolute = resolve(directory);
	const metadata = lstatSync(absolute);
	if (metadata.isSymbolicLink() || !metadata.isDirectory()) throw new Error("Graph output must be an existing regular directory, not a symlink.");
	const canonical = realpathSync(absolute);
	if (canonical !== absolute) throw new Error("Graph output directory must use its canonical path.");
	const directoryStat = statSync(canonical);
	return { path: canonical, device: Number(directoryStat.dev), inode: Number(directoryStat.ino) };
}

function sameGraphDestination(left: GraphDestinationSnapshot, right: GraphDestinationSnapshot): boolean {
	return left.path === right.path && left.device === right.device && left.inode === right.inode;
}

export function createDesktopService(
	initialRoot?: string,
	picker?: DesktopPicker,
	sessionFile?: string,
	workerFactory: (url: string) => Worker = url => new Worker(url),
	guideResourceDirectory?: string,
	graphWriter: typeof writeTranspiledGraph = writeTranspiledGraph
): DesktopService {
	let projectRoot = initialRoot && realpathSync(initialRoot);
	let current: SessionDocument | undefined;
	const tabs = new Map<string, SessionDocument>();
	const externalTabs = new Map<string, SessionDocument>();
	const editSequences = new Map<string, number>();
	let generation = 0;
	let inputSettingsRevision = 0;
	let inputSettingsKey = JSON.stringify({ inputMappings: [], validation: "aggregate" });
	let activeInputMappings: string[] = [];
	let activeValidation: "aggregate" | "fail-fast" = "aggregate";
	let autosaveEnabled = true;
	let autosaveDelayMs = 500;
	const autosaveTimers = new Map<string, ReturnType<typeof setTimeout>>();
	let nextJobId = 0;
	let latestJobId = 0;
	let latestPreviewJobId: number | undefined;
	const jobs = new Map<number, ActiveJob>();
	const exportSelections = new Map<string, ExportSelection>();
	const graphExportSelections = new Map<string, GraphExportSelection>();
	const exportedOutputs = new Map<string, { path: string; root: string; fileName: string; graph?: RegisteredGraphOutput }>();
	let recents: RecentProject[] = [];
	const recoveryFile = sessionFile ? `${sessionFile}.recovery.json` : undefined;
	let recovery: RecoverySnapshot | undefined;
	try {
		const stored: unknown = sessionFile && existsSync(sessionFile) ? JSON.parse(readFileSync(sessionFile, "utf8")) : [];
		if (Array.isArray(stored)) recents = stored.slice(0, 10).filter((item): item is RecentProject =>
			typeof item?.root === "string" && item.root.length < 4096 && existsSync(item.root) &&
			realpathSync(item.root) === item.root && statSync(item.root).isDirectory()
		).map(item => {
			function safePath(path: unknown) {
				if (typeof path !== "string" || path.length > 4096) return undefined;
				try { return allowedFile(item.root, resolve(item.root, path)) ? relative(item.root, resolve(item.root, path)) : undefined; }
				catch { return undefined; }
			}
			return { root: item.root, active: safePath(item.active),
				explorerWidth: typeof item.explorerWidth === "number" && item.explorerWidth >= 160 && item.explorerWidth <= 400 ? item.explorerWidth : undefined,
				previewWidth: typeof item.previewWidth === "number" && item.previewWidth >= 25 && item.previewWidth <= 65 ? item.previewWidth : undefined,
				explorerCollapsed: typeof item.explorerCollapsed === "boolean" ? item.explorerCollapsed : undefined };
		});
	} catch { recents = []; }
	try {
		const stored: unknown = recoveryFile && existsSync(recoveryFile) ? JSON.parse(readFileSync(recoveryFile, "utf8")) : undefined;
		if (stored && typeof stored === "object" && typeof (stored as { root?: unknown }).root === "string" && Array.isArray((stored as { documents?: unknown }).documents)) {
			const candidate = (stored as { root: string }).root;
			if (existsSync(candidate) && !lstatSync(candidate).isSymbolicLink() && realpathSync(candidate) === candidate && statSync(candidate).isDirectory()) {
				const documents = (stored as RecoverySnapshot).documents.slice(0, 10).filter(item =>
					typeof item?.path === "string" && typeof item.text === "string" && item.text.length <= documentTextLimit(item.path) &&
					typeof item.diskHash === "string" && typeof item.revision === "number" && allowedFile(candidate, resolve(candidate, item.path))
				);
				if (documents.length) recovery = { root: candidate, active: typeof (stored as RecoverySnapshot).active === "string" ? (stored as RecoverySnapshot).active : undefined, documents };
			}
		}
	} catch { recovery = undefined; }

	function persist() {
		if (!sessionFile) return;
		mkdirSync(dirname(sessionFile), { recursive: true, mode: 0o700 });
		writeFileSync(sessionFile, JSON.stringify(recents), { encoding: "utf8", mode: 0o600 });
	}

	function persistRecovery() {
		if (!recoveryFile) return;
		const documents = projectRoot ? [...tabs.values()].filter(tab => tab.dirty && ["amx", "csv", "json", "css"].includes(tab.kind) && allowedFile(projectRoot!, tab.path)).slice(0, 10).map(tab => ({
			path: relative(projectRoot!, tab.path), text: tab.text, diskHash: tab.diskHash, revision: tab.revision
		})) : [];
		if (!projectRoot || !documents.length || documents.reduce((total, item) => total + item.text.length, 0) > 5_000_000) {
			recovery = undefined;
			try { if (existsSync(recoveryFile)) unlinkSync(recoveryFile); } catch {}
			return;
		}
		recovery = { root: projectRoot, active: current ? relative(projectRoot, current.path) : undefined, documents };
		let temporary: string | undefined;
		try {
			mkdirSync(dirname(recoveryFile), { recursive: true, mode: 0o700 });
			temporary = `${recoveryFile}.${randomUUID()}.tmp`;
			const handle = openSync(temporary, "wx", 0o600);
			try { writeFileSync(handle, JSON.stringify(recovery), "utf8"); fsyncSync(handle); }
			finally { closeSync(handle); }
			renameSync(temporary, recoveryFile);
			temporary = undefined;
		} catch { /* Recovery failure must not prevent editing or saving. */ }
		finally { if (temporary) { try { unlinkSync(temporary); } catch {} } }
	}

	function record() {
		if (!projectRoot || !sessionFile) return;
		const prior = recents.find(item => item.root === projectRoot);
		let active: string | undefined;
		if (current && !current.externalIdentity) {
			try { if (allowedFile(projectRoot, current.path)) active = relative(projectRoot, current.path); } catch { active = undefined; }
		}
		recents = [{ root: projectRoot,
			active,
			explorerWidth: prior?.explorerWidth, previewWidth: prior?.previewWidth,
			explorerCollapsed: prior?.explorerCollapsed }, ...recents.filter(item => item.root !== projectRoot)].slice(0, 10);
		persist();
	}

	function publicPath(document: SessionDocument): string {
		return document.externalIdentity?.publicUri ?? document.path;
	}

	function publicDocument(document: SessionDocument): OpenDocument {
		if (!document.externalIdentity) return document;
		return {
			path: document.externalIdentity.publicUri,
			kind: "external-data",
			text: document.text,
			diskHash: document.diskHash,
			dirty: document.dirty,
			conflict: document.conflict,
			revision: document.revision,
			external: true,
			label: document.externalIdentity.label,
			inputName: document.externalIdentity.inputName,
			dataFormat: document.externalIdentity.dataFormat
		};
	}

	function allDocuments(): SessionDocument[] {
		return [...tabs.values(), ...externalTabs.values()];
	}

	function findDocument(path: string): SessionDocument | undefined {
		return tabs.get(path) ?? externalTabs.get(path) ?? [...externalTabs.values()].find(document => document.path === path);
	}

	function state(): WorkbenchState {
		return {
			tabs: allDocuments().map(document => ({
				path: publicPath(document), kind: document.kind, dirty: document.dirty, conflict: document.conflict, revision: document.revision,
				...(document.externalIdentity ? { label: document.externalIdentity.label } : {})
			})),
			active: current ? publicPath(current) : undefined,
			generation,
			inputSettingsRevision,
			requestIdentity: current ? {
				canonicalActiveUri: current.externalIdentity ? current.externalIdentity.publicUri : pathToFileURL(current.path).href,
				projectGeneration: generation,
				documentRevision: current.revision,
				inputSettingsRevision
			} : undefined
		};
	}

	function requireActive(documentOverride?: SessionDocument): { document: SessionDocument; sourceOverlay: ReadonlyMap<string, string>; sourceRevisions: ActiveJob["sourceRevisions"] } {
		const document = documentOverride ?? requireCurrent();
		const sourceOverlay = new Map<string, string>();
		const sourceRevisions: ActiveJob["sourceRevisions"] = [];
		const visited = new Set<string>();
		function collectOpenModules(file: string, text: string) {
			if (visited.has(file)) return;
			visited.add(file);
			const openTab = tabs.get(file);
			if (openTab) sourceOverlay.set(file, openTab.text);
			const diskText = readFileSync(file, "utf8");
			sourceRevisions.push({ path: file, revision: openTab?.revision, diskHash: hash(diskText), present: true });
			let parsed;
			try { parsed = parseDocumentText(text); }
			catch { return; }
			for (const node of parsed.nodes) {
				if (node.type !== "executableCodeBlock") continue;
				for (const statement of node.statements) {
					if (statement.type !== "importDeclaration") continue;
					const dependency = within(requireRoot(), resolve(dirname(file), statement.path));
					if (!dependency) continue;
					const tab = tabs.get(dependency);
					if (!visited.has(dependency)) collectOpenModules(dependency, tab?.text ?? readFileSync(dependency, "utf8"));
				}
			}
		}
		collectOpenModules(document.path, document.text);
		for (const tab of tabs.values()) {
			if (tab.kind !== "css") continue;
			sourceOverlay.set(tab.path, tab.text);
			sourceRevisions.push({ path: tab.path, revision: tab.revision, diskHash: hash(readFileSync(tab.path, "utf8")), present: true });
		}
		return { document, sourceOverlay, sourceRevisions };
	}

	function identityMatchesCurrent(identity: ActiveDocumentRequestIdentity): boolean {
		const currentIdentity = state().requestIdentity;
		return !!currentIdentity
			&& identity.canonicalActiveUri === currentIdentity.canonicalActiveUri
			&& identity.projectGeneration === currentIdentity.projectGeneration
			&& identity.documentRevision === currentIdentity.documentRevision
			&& identity.inputSettingsRevision === currentIdentity.inputSettingsRevision;
	}

	function sameRequestIdentity(left: ActiveDocumentRequestIdentity, right: ActiveDocumentRequestIdentity): boolean {
		return left.canonicalActiveUri === right.canonicalActiveUri
			&& left.projectGeneration === right.projectGeneration
			&& left.documentRevision === right.documentRevision
			&& left.inputSettingsRevision === right.inputSettingsRevision;
	}

	function jobIsCurrent(job: ActiveJob): boolean {
		if (!identityMatchesCurrent(job.identity)) return false;
		return job.sourceRevisions.every(source => {
			const sourceDocument = source.revision === undefined ? undefined : findDocument(source.path);
			if (source.revision !== undefined && sourceDocument?.revision !== source.revision) return false;
			if (!source.present) return !existsSync(source.path);
			const expectedDiskHash = (sourceDocument?.kind === "amx" || sourceDocument?.kind === "css") && !sourceDocument.dirty ? sourceDocument.diskHash : source.diskHash;
			if (expectedDiskHash === undefined) return existsSync(source.path);
			try { return hash(readFileSync(source.path, "utf8")) === expectedDiskHash; }
			catch { return false; }
		});
	}

	function snapshotJob(job: ActiveJob): DesktopJobSnapshot {
		return {
			identity: job.identity,
			operation: job.operation,
			status: job.status,
			cleanupPending: !!job.worker,
			stage: job.stage,
			result: job.result,
			graphPreview: job.graphPreview,
			outputPathStates: job.outputPathStates,
			diagnostics: job.diagnostics.slice(0, 100)
		};
	}

	function clearPreviewTargets(job: ActiveJob): void {
		job.previewTargets = undefined;
		job.previewToken = undefined;
		if (latestPreviewJobId === job.identity.jobId) latestPreviewJobId = undefined;
	}

	function clearAllPreviewTargets(): void {
		for (const job of jobs.values()) clearPreviewTargets(job);
		latestPreviewJobId = undefined;
	}

	function terminateJob(job: ActiveJob, status: "cancelled" | "superseded"): void {
		if (job.status !== "running") return;
		job.status = status;
		job.stage = undefined;
		job.result = undefined;
		clearPreviewTargets(job);
		if (job.worker) void job.worker.terminate();
	}

	function invalidateStaleJobs(): void {
		for (const job of jobs.values()) {
			if (job.status === "running" && !jobIsCurrent(job)) terminateJob(job, "superseded");
			else if (job.previewTargets && !jobIsCurrent(job)) clearPreviewTargets(job);
		}
	}

	function failJob(job: ActiveJob, error: unknown): void {
		if (job.status !== "running" && job.status !== "committing") return;
		job.status = "failed";
		job.stage = undefined;
		clearPreviewTargets(job);
		if (error instanceof TranspileOutputError) {
			job.outputPathStates = error.pathStates.map(item => ({
				outputPath: item.outputPath,
				state: item.state,
				...(item.detail ? { detail: error.retainedStagePath ? item.detail.replaceAll(error.retainedStagePath, "[staging]") : item.detail } : {})
			}));
			const message = error.retainedStagePath ? error.message.replaceAll(error.retainedStagePath, "[staging]") : error.message;
			job.diagnostics = diagnostics(new AmxError({ code: error.code, message }), job.diagnosticPath, job.privatePaths);
		} else {
			job.diagnostics = diagnostics(error, job.diagnosticPath, job.privatePaths);
		}
	}

	async function commitJobExport(job: ActiveJob, result: Extract<WorkerJobResult, { kind: "export" }>): Promise<void> {
		if (!job.destination) throw new Error("Export job has no validated destination request.");
		if (job.identity.jobId !== latestJobId || !jobIsCurrent(job)) {
			terminateJob(job, "superseded");
			return;
		}
		refreshConflicts();
		if (tabs.get(job.documentPath)?.conflict || job.sourcePaths.some(file => tabs.get(file)?.conflict)) {
			throw new Error("Resolve active document or dependency disk conflicts before export.");
		}
		job.stage = "preparing-output";
		const conflicts = [job.documentPath, ...job.inputPaths];
		const beforeCommit = () => {
			if (job.status !== "running") throw new Error("Export was cancelled before atomic replacement.");
			if (job.identity.jobId !== latestJobId || !jobIsCurrent(job)) throw new Error("Export job became stale before its atomic commit.");
			if (job.destinationSelected && job.destination && job.destinationSnapshot && !sameDestinationSnapshot(destinationSnapshot(job.destination), job.destinationSnapshot))
				throw new Error("Export destination changed after overwrite confirmation; no output was written.");
			refreshConflicts();
			if (tabs.get(job.documentPath)?.conflict || job.sourcePaths.some(file => tabs.get(file)?.conflict)) {
				throw new Error("Resolve active document or dependency disk conflicts before export.");
			}
			job.status = "committing";
			job.stage = "committing";
		};
		if (result.format === "html") {
			const validated = validateDesktopDestination(job.projectRoot, job.destination, ".html", conflicts, job.destinationSelected);
			const path = await writeDesktopHtml(job.projectRoot, validated.path, job.documentPath, job.inputPaths, result.data, beforeCommit, job.destinationSelected);
			recordExportResult(job, path, result.bytes);
		} else if (result.format === "pdf") {
			const validated = validateDesktopDestination(job.projectRoot, job.destination, ".pdf", conflicts, job.destinationSelected);
			const destination = await preparePdfDestination(validated.path, job.documentPath, job.inputPaths.map(path => `input=${path}`));
			await writePdfAtomically(destination, new Uint8Array(result.data), beforeCommit);
			recordExportResult(job, destination.path, result.bytes);
		} else if (result.format === "docx") {
			const validated = validateDesktopDestination(job.projectRoot, job.destination, ".docx", conflicts, job.destinationSelected);
			const destination = await prepareDocxDestination(validated.path, job.documentPath, job.inputPaths.map(path => `input=${path}`));
			await writeDocxAtomically(destination, new Uint8Array(result.data), beforeCommit);
			recordExportResult(job, destination.path, result.bytes);
		} else if (result.format === "json" || result.format === "csv") {
			const extension = `.${result.format}` as ".json" | ".csv";
			const path = await writeDesktopData(job.projectRoot, job.destination, extension, conflicts, result.data, beforeCommit, job.destinationSelected);
			recordExportResult(job, path, result.bytes, result.name);
		} else {
			throw new Error("Unsupported export format.");
		}
		job.status = "succeeded";
		job.stage = undefined;
	}

	async function commitGraphExport(
		job: ActiveJob,
		graph: Extract<WorkerJobResult, { kind: "typescript-graph" }>['graph'],
		bytes: number
	): Promise<void> {
		if (!job.graphDestination || !job.graphDestinationSnapshot || !job.graphDestinationSelectionId)
			throw new Error("TypeScript graph job has no validated output directory.");
		const graphDestination = job.graphDestination;
		const selectedSnapshot = job.graphDestinationSnapshot;
		const ensureCurrent = (): boolean => {
			if (job.status !== "running") return false;
			if (job.identity.jobId !== latestJobId || !jobIsCurrent(job)) {
				if (job.status === "running") terminateJob(job, "superseded");
				else failJob(job, new Error("TypeScript export became stale before publication; no output was written."));
				return false;
			}
			refreshConflicts();
			if (tabs.get(job.documentPath)?.conflict || job.sourcePaths.some(file => tabs.get(file)?.conflict))
				throw new Error("Resolve active document or dependency disk conflicts before TypeScript export.");
			if (!sameGraphDestination(graphDestinationSnapshot(graphDestination), selectedSnapshot))
				throw new Error("Graph output directory changed after selection; no output was written.");
			return true;
		};

		if (!ensureCurrent()) return;
		job.stage = "preparing-output";
		const plan = inspectTranspiledGraphWrite(graph, job.graphDestination);
		const overwritePaths = plan.targets.filter(target => target.exists).map(target => target.outputPath);
		const entry = graph.modules.find(module => module.moduleId === graph.entryModuleId);
		if (!entry) throw new Error("The prepared TypeScript graph has no entry module.");
		job.graphPreview = {
			outputDirectoryName: basename(job.graphDestination),
			entryOutputPath: entry.outputPath,
			modulePaths: plan.targets.map(target => target.outputPath),
			moduleCount: graph.modules.length,
			bytes,
			overwritePaths
		};

		if (overwritePaths.length) {
			job.stage = "confirming-overwrite";
			const approved = await picker?.confirmGraphOverwrite?.(job.graphDestination, overwritePaths) ?? false;
			if (job.status !== "running") return;
			if (!approved) {
				terminateJob(job, "cancelled");
				return;
			}
		}
		if (!ensureCurrent()) return;

		job.stage = "committing";
		await new Promise(resolveDelay => setTimeout(resolveDelay, 75));
		if (!ensureCurrent()) return;
		job.status = "committing";
		try {
			const written = graphWriter(graph, job.graphDestination, {
				overwrite: overwritePaths.length > 0,
				expectedPlan: plan
			});
			if (written.outputPaths.length !== graph.modules.length) throw new Error("The graph writer did not publish every generated module.");
			const outputId = job.graphDestinationSelectionId;
			exportedOutputs.set(outputId, {
				path: written.entryPath,
				root: job.projectRoot,
				fileName: basename(written.entryPath),
				graph: {
					directory: job.graphDestination,
					snapshot: job.graphDestinationSnapshot,
					entryRelativePath: entry.outputPath,
					projectRoot: job.projectRoot
				}
			});
			while (exportedOutputs.size > 50) exportedOutputs.delete(exportedOutputs.keys().next().value!);
			job.result = {
				kind: "typescript-graph",
				outputId,
				outputDirectoryName: basename(job.graphDestination),
				entryFileName: basename(written.entryPath),
				moduleCount: graph.modules.length,
				bytes
			};
			job.status = "succeeded";
			job.stage = undefined;
		} catch (error) {
			if (error instanceof TranspileOutputError) {
				job.outputPathStates = error.pathStates.map(item => ({
					outputPath: item.outputPath,
					state: item.state,
					...(item.detail ? { detail: item.detail } : {})
				}));
			}
			throw error;
		}
	}

	function recordExportResult(job: ActiveJob, path: string, bytes: number, name?: string): void {
		if (job.destinationSelectionId) {
			const fileName = basename(path);
			exportedOutputs.set(job.destinationSelectionId, { path, root: job.projectRoot, fileName });
			while (exportedOutputs.size > 50) exportedOutputs.delete(exportedOutputs.keys().next().value!);
			job.result = { kind: "export", outputId: job.destinationSelectionId, fileName, bytes, ...(name ? { name } : {}) };
		} else {
			job.result = { kind: "export", path, bytes, ...(name ? { name } : {}) };
		}
	}

	function handleWorkerMessage(job: ActiveJob, message: WorkerJobMessage): void {
		if (message.jobId !== job.identity.jobId || job.status !== "running") return;
		if (message.kind === "complete" || message.kind === "failed") job.workerResultReceived = true;
		if (message.kind === "progress") {
			if (latestJobId !== job.identity.jobId || !jobIsCurrent(job)) terminateJob(job, "superseded");
			else job.stage = message.stage;
			return;
		}
		if (latestJobId !== job.identity.jobId || !jobIsCurrent(job)) {
			terminateJob(job, "superseded");
			return;
		}
		if (message.kind === "failed") {
			const first = message.diagnostics[0] ?? { code: "DESKTOP_JOB", message: "Worker operation failed." };
			failJob(job, new AmxError(first, message.diagnostics));
			return;
		}
		if (message.result.kind === "run") {
			job.result = { kind: "run", summary: message.result.summary };
			job.diagnostics = message.result.diagnostics;
			job.status = "succeeded";
			job.stage = undefined;
			return;
		}
		if (message.result.kind === "preview") {
			if (!/^[a-f0-9]{64}$/.test(message.result.previewToken) || !isPreviewTargetMap(message.result.targets)) {
				failJob(job, new Error("Preview worker returned an invalid navigation target map."));
				return;
			}
			job.previewToken = message.result.previewToken;
			job.previewTargets = new Map(Object.entries(message.result.targets));
			latestPreviewJobId = job.identity.jobId;
			job.result = { kind: "preview", html: message.result.html, previewToken: message.result.previewToken };
			job.diagnostics = message.result.diagnostics;
			job.status = "succeeded";
			job.stage = undefined;
			return;
		}
		if (message.result.kind === "data-validation") {
			job.result = {
				kind: "data-validation", valid: message.result.valid, schema: message.result.schema,
				outputs: message.result.outputs,
				...(message.result.outputsTruncated ? { outputsTruncated: true } : {})
			};
			job.diagnostics = message.result.diagnostics;
			job.status = "succeeded";
			job.stage = undefined;
			return;
		}
		if (message.result.kind === "output-discovery") {
			job.result = {
				kind: "output-discovery", outputs: message.result.outputs,
				...(message.result.outputsTruncated ? { outputsTruncated: true } : {})
			};
			job.status = "succeeded";
			job.stage = undefined;
			return;
		}
		if (message.result.kind === "typescript-graph") {
			if (!isBoundedTypeScriptGraphResult(message.result)) {
				failJob(job, new Error("Worker returned a malformed or oversized TypeScript graph result."));
				return;
			}
			job.stage = "preparing-output";
			void commitGraphExport(job, message.result.graph, message.result.bytes).catch(error => failJob(job, error));
			return;
		}
		job.stage = "prepared";
		void commitJobExport(job, message.result).catch(error => failJob(job, error));
	}

	function beginJob(
		operation: DesktopJobOperation,
		identity: ActiveDocumentRequestIdentity,
		destination?: string,
		inputInspection?: { name: string; format: "json" | "csv"; text: string },
		dataOutput?: { name: string; format: "json" | "csv" },
		destinationSelection?: ExportSelection,
		graphSelection?: GraphExportSelection
	): DesktopRPCResponse<{ job: DesktopJobSnapshot }> {
		let worker: Worker | undefined;
		try {
			const activeDocument = requireCurrent();
			let entryDocument = activeDocument;
			let sourceOverlay: ReadonlyMap<string, string>;
			let moduleRevisions: ActiveJob["sourceRevisions"];
			let jobInputInspection = inputInspection;
			if (operation === "validate-data" && ["csv", "json", "external-data"].includes(activeDocument.kind)) {
				const binding = activeDocument.mappedInput;
				if (!binding) throw new Error("Open this data document from a declared AMX input before schema validation.");
				const owner = tabs.get(binding.ownerPath);
				if (!owner || owner.kind !== "amx") throw new Error("The owning AMX document is no longer open.");
				entryDocument = owner;
				const ownerGraph = requireActive(owner);
				sourceOverlay = ownerGraph.sourceOverlay;
				moduleRevisions = ownerGraph.sourceRevisions;
				const expectedInspection = { name: binding.inputName, format: binding.dataFormat, text: activeDocument.text };
				if (inputInspection && (inputInspection.name !== expectedInspection.name || inputInspection.format !== expectedInspection.format || inputInspection.text !== expectedInspection.text))
					throw new Error("Data validation must use the current mapped document buffer and declared input.");
				jobInputInspection = expectedInspection;
			} else {
				if (!activeDocument.path.endsWith(".amx")) throw new Error("Run, preview, and report export require an active .amx document.");
				const activeGraph = requireActive(activeDocument);
				sourceOverlay = activeGraph.sourceOverlay;
				moduleRevisions = activeGraph.sourceRevisions;
			}
			const document = activeDocument;
			if (!identityMatchesCurrent(identity)) return errorResult({ code: "DESKTOP_STALE", message: "The active document or settings changed before the job started." });
			if (!["run", "preview", "html", "pdf", "docx", "export-data", "discover-outputs", "validate-data", "transpile"].includes(operation)) throw new Error("Unsupported desktop job operation.");
			if (operation === "transpile") {
				if (!graphSelection || destinationSelection || inputInspection || dataOutput) throw new Error("TypeScript graph jobs require only a graph destination selection.");
				if (!sameRequestIdentity(identity, graphSelection.identity) || !identityMatchesCurrent(identity)) throw new Error("The active document changed after graph destination selection.");
				if (!sameGraphDestination(graphDestinationSnapshot(graphSelection.directory), graphSelection.snapshot)) throw new Error("Graph output directory changed after selection.");
			} else if (graphSelection) {
				throw new Error("A graph destination is valid only for a TypeScript graph job.");
			}
			if (operation === "preview") clearAllPreviewTargets();
			if (operation === "validate-data") {
				if (!jobInputInspection || !/^[A-Za-z][A-Za-z0-9_]{0,99}$/.test(jobInputInspection.name)
					|| (jobInputInspection.format !== "json" && jobInputInspection.format !== "csv")
					|| typeof jobInputInspection.text !== "string" || jobInputInspection.text.length > 20_000_000)
					throw new Error("In-memory data inspection exceeds its request bounds or has an invalid input.");
			} else if (jobInputInspection) throw new Error("Input inspection is valid only for a validate-data job.");
			if (operation === "export-data") {
				if (!dataOutput || !/^[A-Za-z][A-Za-z0-9_]{0,99}$/.test(dataOutput.name) || (dataOutput.format !== "json" && dataOutput.format !== "csv"))
					throw new Error("Named data export selection is invalid.");
			} else if (dataOutput) throw new Error("Named data export selection is valid only for export-data jobs.");
			const extension = operation === "html" ? ".html" : operation === "pdf" ? ".pdf" : operation === "docx" ? ".docx"
				: operation === "export-data" ? `.${dataOutput!.format}` as ".json" | ".csv" : undefined;
			if (extension && (!destination || extname(destination) !== extension)) throw new Error(`A ${extension} destination is required.`);
			for (const job of jobs.values()) if (job.status === "running") terminateJob(job, "superseded");
			const resolved = operation === "discover-outputs" || operation === "transpile"
				? { mappings: [], privatePaths: [], configuration: { inputs: [], diagnostics: [] } }
				: resolveDesktopInputs(requireRoot(), entryDocument.text, activeInputMappings, activeValidation);
			const sourceRevisions = [...moduleRevisions];
			for (const mapping of resolved.mappings) {
				const inputPath = mapping.slice(mapping.indexOf("=") + 1);
				if (sourceRevisions.some(source => source.path === inputPath)) continue;
				const present = existsSync(inputPath);
				let diskHash: string | undefined;
				if (present) { try { diskHash = hash(readFileSync(inputPath, "utf8")); } catch {} }
				sourceRevisions.push({ path: inputPath, revision: findDocument(inputPath)?.revision, diskHash, present });
			}
			const jobId = ++nextJobId;
			latestJobId = jobId;
			const job: ActiveJob = {
				identity: { ...identity, jobId }, operation, status: "running", cleanupPending: false, stage: "starting", diagnostics: [],
				documentPath: document.path, diagnosticPath: publicPath(document), projectRoot: requireRoot(), inputPaths: resolved.mappings.map(mapping => mapping.slice(mapping.indexOf("=") + 1)),
				privatePaths: resolved.privatePaths, sourcePaths: sourceRevisions.map(source => source.path), sourceRevisions, destination, workerResultReceived: false,
				destinationSelected: !!destinationSelection, destinationSelectionId: destinationSelection?.id, destinationSnapshot: destinationSelection?.snapshot,
				graphDestination: graphSelection?.directory, graphDestinationSnapshot: graphSelection?.snapshot,
				graphDestinationSelectionId: graphSelection?.id
			};
			jobs.set(jobId, job);
			if (resolved.configuration.diagnostics.length) {
				job.status = "failed";
				job.stage = undefined;
				job.diagnostics = resolved.configuration.diagnostics;
				return { ok: true, job: snapshotJob(job) };
			}
			if (extension) job.destination = validateDesktopDestination(job.projectRoot, destination!, extension, [job.documentPath, ...job.inputPaths], !!destinationSelection).path;
			worker = workerFactory(desktopWorkerUrl(import.meta.url));
			job.worker = worker;
			worker.addEventListener("message", event => handleWorkerMessage(job, event.data as WorkerJobMessage));
			worker.addEventListener("error", event => {
				if (!job.workerResultReceived) failJob(job, new Error(event.message || "Worker failed."));
			});
			worker.addEventListener("close", () => {
				if (job.status === "running" && !job.workerResultReceived) failJob(job, new Error("Worker exited before returning a result."));
				job.worker = undefined;
			});
			const request: WorkerJobRequest = {
				kind: "start", jobId, operation, entryPath: entryDocument.path, entryText: entryDocument.text,
				projectRoot: job.projectRoot, sourceOverlay: [...sourceOverlay],
				inputMappings: resolved.mappings, validation: activeValidation,
				...(operation === "pdf" ? { pdfDestinationPath: job.destination } : {}),
				...(operation === "docx" ? { docxDestinationPath: job.destination } : {}),
				...(operation === "html" ? { htmlDestinationPath: job.destination } : {}),
				...(operation === "validate-data" ? { inputInspection: jobInputInspection } : {}),
				...(operation === "export-data" ? { dataOutput } : {})
			};
			worker.postMessage(request);
			return { ok: true, job: snapshotJob(job) };
		} catch (error) {
			worker?.terminate();
			return errorResult({ code: error instanceof AmxError ? error.code : "DESKTOP_JOB", message: error instanceof Error ? error.message.slice(0, 1000) : "Unable to start worker job." });
		}
	}

	async function runManagedJob(operation: DesktopJobOperation, inputMappings: string[], validation: "aggregate" | "fail-fast"): Promise<DesktopRPCResponse<{ job: DesktopJobSnapshot }>> {
		const priorMappings = activeInputMappings;
		const priorValidation = activeValidation;
		const priorSettingsKey = inputSettingsKey;
		const configured = await service.request.setInputSettings({ inputMappings, validation });
		if (!configured.ok) return errorResult(configured.error);
		const temporaryRevision = configured.state.inputSettingsRevision;
		const restoreSettings = async () => {
			if (inputSettingsRevision === temporaryRevision && inputSettingsKey !== priorSettingsKey) {
				await service.request.setInputSettings({ inputMappings: priorMappings, validation: priorValidation });
			}
		};
		const identity = configured.state.requestIdentity;
		if (!identity) {
			await restoreSettings();
			return errorResult(projectError("Open an active AMX document before starting a job."));
		}
		const started = beginJob(operation, identity);
		if (!started.ok) {
			await restoreSettings();
			return started;
		}
		const jobId = started.job.identity.jobId;
		for (let attempt = 0; attempt < 2000; attempt++) {
			const job = jobs.get(jobId);
			if (!job) return errorResult(projectError("Job is no longer available."));
			if (!["running", "committing"].includes(job.status)) {
				const result = { ok: true as const, job: snapshotJob(job) };
				await restoreSettings();
				return result;
			}
			await new Promise(resolve => setTimeout(resolve, 10));
		}
		const job = jobs.get(jobId);
		if (job?.status === "running") terminateJob(job, "cancelled");
		const result = job ? { ok: true as const, job: snapshotJob(job) } : errorResult<{ job: DesktopJobSnapshot }>(projectError("Job is no longer available."));
		await restoreSettings();
		return result;
	}

	function requireRoot(): string {
		if (!projectRoot) throw new Error("Open a project before using project files.");
		return projectRoot;
	}

	function requireCurrent(): SessionDocument {
		if (!current) throw new Error("Open a project document first.");
		return current;
	}

	function readEntry(file: string): SessionDocument {
		const kind = documentKind(file);
		if (!kind) throw new Error("Unsupported project file kind.");
		const text = readFileSync(file, "utf8");
		const limit = documentTextLimit(file);
		if (text.length > limit) throw new Error(`Document exceeds the ${limit}-character limit.`);
		return { path: file, kind, text, diskHash: hash(text), dirty: false, conflict: false, revision: 0 };
	}

	function saveTab(document: SessionDocument): DesktopRPCResponse<{ document: OpenDocument }> {
		let temporary: string | undefined;
		try {
			const external = !!document.externalIdentity;
			if ((!external && (!allowedFile(requireRoot(), document.path) || !["amx", "csv", "json", "css"].includes(document.kind)))
				|| (external && (!lstatSync(document.path).isFile() || lstatSync(document.path).isSymbolicLink() || realpathSync(document.path) !== document.path)))
				throw new Error(external ? "The external input is no longer a regular local file." : "File is not an editable project document.");
			const diskText = readFileSync(document.path, "utf8");
			if (hash(diskText) !== document.diskHash) {
				document.conflict = true;
				return errorResult({ code: "DESKTOP_CONFLICT", message: "The file changed on disk; reload or explicitly resolve the conflict before saving." });
			}
			temporary = join(dirname(document.path), `.${basename(document.path)}.${randomUUID()}.tmp`);
			const handle = openSync(temporary, "wx", 0o600);
			try {
				fchmodSync(handle, statSync(document.path).mode & 0o777);
				writeFileSync(handle, document.text, "utf8");
				fsyncSync(handle);
			} finally { closeSync(handle); }
			const targetStillValid = external
				? lstatSync(document.path).isFile() && !lstatSync(document.path).isSymbolicLink() && realpathSync(document.path) === document.path
				: allowedFile(requireRoot(), document.path);
			if (!targetStillValid || hash(readFileSync(document.path, "utf8")) !== document.diskHash) {
				document.conflict = true;
				return errorResult({ code: "DESKTOP_CONFLICT", message: "The file changed during save; no changes were written." });
			}
			renameSync(temporary, document.path);
			temporary = undefined;
			document.diskHash = hash(document.text);
			document.dirty = false;
			document.conflict = false;
			persistRecovery();
			return { ok: true, document: publicDocument(document) };
		} catch (error) {
			return errorResult(projectError(document.externalIdentity ? "Unable to save the external input. Check its location and resolve any disk conflict." : error instanceof Error ? error.message : String(error)));
		}
		finally { if (temporary) { try { unlinkSync(temporary); } catch {} } }
	}

	function refreshConflicts() {
		for (const tab of allDocuments()) {
			try {
				const valid = tab.externalIdentity
					? lstatSync(tab.path).isFile() && !lstatSync(tab.path).isSymbolicLink() && realpathSync(tab.path) === tab.path
					: allowedFile(requireRoot(), tab.path);
				if (!valid || hash(readFileSync(tab.path, "utf8")) !== tab.diskHash) tab.conflict = true;
			} catch { tab.conflict = true; }
		}
	}

	function cancelAutosave(path?: string) {
		if (path) {
			const timer = autosaveTimers.get(path);
			if (timer) clearTimeout(timer);
			autosaveTimers.delete(path);
			return;
		}
		for (const timer of autosaveTimers.values()) clearTimeout(timer);
		autosaveTimers.clear();
	}

	function scheduleAutosave(document: SessionDocument) {
		const key = publicPath(document);
		cancelAutosave(key);
		if (!autosaveEnabled || !document.dirty || document.conflict) return;
		autosaveTimers.set(key, setTimeout(() => {
			autosaveTimers.delete(key);
			if (findDocument(key) === document && document.dirty && !document.conflict) void saveTab(document);
		}, autosaveDelayMs));
	}

	function trashRoot(root = requireRoot()): string {
		return join(root, ".openamx", "trash");
	}

	function ensureTrashRoot(root: string): string {
		const internal = join(root, ".openamx");
		if (existsSync(internal)) {
			const entry = lstatSync(internal);
			if (entry.isSymbolicLink() || !entry.isDirectory()) throw new Error("Project metadata directory is invalid.");
		} else mkdirSync(internal, { mode: 0o700 });
		const trash = trashRoot(root);
		if (existsSync(trash)) {
			const entry = lstatSync(trash);
			if (entry.isSymbolicLink() || !entry.isDirectory()) throw new Error("Trash directory is invalid.");
		} else mkdirSync(trash, { mode: 0o700 });
		return trash;
	}

	function trashItem(id: string) {
		if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Invalid trash item.");
		const directory = join(trashRoot(), id);
		const metadataPath = join(directory, "metadata.json");
		const payloadPath = join(directory, "payload");
		if (!existsSync(metadataPath) || !existsSync(payloadPath) || lstatSync(directory).isSymbolicLink() || lstatSync(metadataPath).isSymbolicLink() || lstatSync(payloadPath).isSymbolicLink())
			throw new Error("Trash item is unavailable.");
		const metadataContents = readFileSync(metadataPath, "utf8");
		const metadata: unknown = JSON.parse(metadataContents);
		if (!metadata || typeof metadata !== "object" || typeof (metadata as { path?: unknown }).path !== "string") throw new Error("Trash metadata is invalid.");
		const path = (metadata as { path: string }).path;
		const rawItemType = (metadata as { itemType?: unknown }).itemType;
		const itemType = rawItemType === undefined ? "file" : rawItemType;
		const kind = itemType === "folder" ? "folder" : documentKind(path);
		if ((itemType !== "file" && itemType !== "folder") || !kind) throw new Error("Trash metadata item type is invalid.");
		const parts = path.split(/[\\/]/);
		if (!path || path.length > 1024 || path.startsWith("/") || path.startsWith("\\") || /^[A-Za-z]:/.test(path)
			|| /[\u0000-\u001f\u007f]/u.test(path) || parts.some(part => !part || part === "." || part === ".." || part.startsWith(".") || part.includes(":") || IGNORED.has(part)))
			throw new Error("Trash metadata path is invalid.");
		return { id, path, kind, itemType, directory, metadataPath, metadataContents, payloadPath };
	}

	function createTarget(root: string, path: string): string {
		if (typeof path !== "string" || !path || path.length > 1024 || path.includes("\\") || path.startsWith("/")) throw new Error("Project path must be a bounded relative path.");
		const parts = path.split("/");
		if (parts.some(part => !part || part === "." || part === ".." || part.startsWith(".") || IGNORED.has(part))) throw new Error("Project path contains an unsupported segment.");
		const target = resolve(root, path);
		if (relative(root, target).startsWith("..") || existsSync(target)) throw new Error("Project destination is unavailable.");
		const parent = dirname(target);
		const canonicalParent = within(root, parent);
		if (!canonicalParent || !allowedDirectory(root, parent) || !statSync(canonicalParent).isDirectory()) throw new Error("Project destination parent must be an existing contained directory.");
		return target;
	}

	function writeNewFile(path: string, text: string): void {
		let temporary: string | undefined;
		try {
			temporary = join(dirname(path), `.${basename(path)}.${randomUUID()}.tmp`);
			const handle = openSync(temporary, "wx", 0o600);
			try {
				writeFileSync(handle, text, "utf8");
				fsyncSync(handle);
			} finally { closeSync(handle); }
			renameSync(temporary, path);
			temporary = undefined;
		} finally { if (temporary) { try { unlinkSync(temporary); } catch {} } }
	}

	function prepareTransition(action: TransitionAction): DesktopRPCResponse<{ ready: boolean; state: WorkbenchState }> {
		refreshConflicts();
		if (action === "cancel") return { ok: true, ready: false, state: state() };
		if (action !== "save-all" && action !== "discard-all") return errorResult(projectError("Invalid project transition."));
		if (action === "save-all") {
			for (const tab of allDocuments()) {
				if (tab.conflict) return errorResult({ code: "DESKTOP_CONFLICT", message: tab.externalIdentity ? "Resolve the external input disk conflict before saving all tabs." : { code: "DESKTOP_CONFLICT", message: `Resolve the disk conflict in ${relative(requireRoot(), tab.path)} before saving all tabs.` }.message });
			}
			for (const tab of allDocuments()) {
				if (!tab.dirty && !tab.conflict) continue;
				const saved = saveTab(tab);
				if (!saved.ok) return errorResult(saved.error);
			}
		}
		return { ok: true, ready: true, state: state() };
	}

	function inputConfiguration() {
		const { document } = requireActive();
		const resolved = resolveDesktopInputs(requireRoot(), document.text, activeInputMappings, activeValidation);
		return {
			...resolved.configuration,
			revisions: {
				local: readConfigurationRevision(requireRoot(), "local"),
				project: readConfigurationRevision(requireRoot(), "project")
			}
		};
	}

	async function reportSettingsSnapshot(): Promise<ReportSettingsSnapshot> {
		const { document } = requireActive();
		const root = requireRoot();
		const config = readConfiguration(root, "project");
		const project = config.report && typeof config.report === "object" && !Array.isArray(config.report) ? config.report as ReportSettingsValues : {};
		const frontmatter = parseFrontMatter(document.text);
		if (frontmatter.error) throw new Error("Current document has invalid YAML frontmatter.");
		const rawDocument = frontmatter.metadata.report;
		if (rawDocument !== undefined && (!rawDocument || typeof rawDocument !== "object" || Array.isArray(rawDocument))) throw new Error("Current document report frontmatter must be a mapping.");
		const current = (rawDocument ?? {}) as ReportSettingsValues;
		const effective = { ...project, ...current };
		if (effective.sourceVisible === undefined) effective.sourceVisible = true;
		if (effective.accent === undefined) effective.accent = "#146C94";
		const diagnostics: TextDiagnostic[] = [];
		let accentFallback = false;
		try {
			await validateReportSettings(project as Record<string, unknown>, root);
			if (current.logo !== undefined && current.logo !== null && !current.logoAlt) throw new Error("A current-document logo override requires its own logoAlt value.");
			await validateReportSettings(effective as Record<string, unknown>, root, document.path);
			const configuredAccent = typeof effective.accent === "string" ? effective.accent : "#146C94";
			const resolvedAccent = effectiveReportAccent(configuredAccent);
			accentFallback = resolvedAccent !== configuredAccent;
			effective.accent = resolvedAccent;
		} catch (error) {
			diagnostics.push({ code: "AMX6001", message: error instanceof Error ? error.message.slice(0, 1000) : "Report settings are invalid." });
		}
		return {
			project: { ...project }, document: { ...current }, effective,
			projectRevision: readConfigurationRevision(root, "project"), documentRevision: document.revision, accentFallback, diagnostics
		};
	}

	function applyReportChanges(target: Record<string, unknown>, values: ReportSettingsValues): void {
		if (!values || typeof values !== "object" || Array.isArray(values) || Object.keys(values).some(key => !REPORT_SETTING_KEYS.includes(key as ReportSettingKey))) {
			throw new Error("Report settings contain an unsupported field.");
		}
		for (const [key, value] of Object.entries(values)) {
			if (value === null) delete target[key];
			else target[key] = value;
		}
	}

	function markSettingsChanged(): WorkbenchState {
		inputSettingsRevision++;
		invalidateStaleJobs();
		return state();
	}

	async function validateProjectConfiguration(root: string, config: Record<string, unknown>): Promise<void> {
		const inputs = config.inputs as Record<string, string>;
		const diagnostics = validateDesktopMappings(root, inputs, true);
		if (diagnostics.length) throw new Error(diagnostics[0]!.message);
		const report = config.report && typeof config.report === "object" && !Array.isArray(config.report) ? config.report as Record<string, unknown> : {};
		await validateReportSettings(report, root);
	}

	function validateLocalConfiguration(root: string, config: Record<string, unknown>): void {
		const diagnostics = validateDesktopMappings(root, config.inputs as Record<string, string>, false);
		if (diagnostics.length) throw new Error(diagnostics[0]!.message);
	}

	function requireDeclaredInput(name: string): void {
		if (!/^[A-Za-z][A-Za-z0-9_]{0,99}$/.test(name)) throw new Error("Invalid logical input name.");
		const currentConfiguration = resolveDesktopInputs(requireRoot(), requireActive().document.text, activeInputMappings).configuration;
		if (!currentConfiguration.inputs.some(input => input.name === name)) throw new Error("That logical input is not declared by the active document.");
	}

	function validatedPickedFile(path: string, extensions: string[]): string {
		if (!path || path.length > 4096 || path.includes("\0") || path.includes("://") || path.startsWith("\\\\") || path.startsWith("//")) throw new Error("Selected file is not a supported local file.");
		if (!extensions.includes(extname(path))) throw new Error("Selected file has an unsupported extension.");
		if (lstatSync(path).isSymbolicLink() || !statSync(path).isFile()) throw new Error("Selected file must be a regular file, not a symlink.");
		return realpathSync(path);
	}

	function containedRelativeFile(root: string, path: string): string {
		const candidate = resolve(root, path);
		const relativePath = relative(root, candidate);
		if (!relativePath || relativePath.startsWith("..") || relativePath.startsWith(sep) || relativePath.split(sep).some(part => part.startsWith("."))) throw new Error("Selected file must be a visible file inside the project.");
		let current = root;
		for (const part of relativePath.split(sep)) {
			current = join(current, part);
			if (lstatSync(current).isSymbolicLink()) throw new Error("Selected project file must not use symlinks.");
		}
		if (!statSync(candidate).isFile() || realpathSync(candidate) !== candidate) throw new Error("Selected project file is unavailable.");
		return relativePath.split(sep).join("/");
	}

	function projectItemForPath(root: string, path: string): { path: string; absolutePath: string; itemType: "file" | "folder" } {
		const normalized = normalizedProjectItemPath(path);
		const absolutePath = resolve(root, ...normalized.split("/"));
		if (!allowedDirectory(root, dirname(absolutePath))) throw new Error("Project-item parent must be a visible contained folder.");
		const metadata = lstatSync(absolutePath);
		if (metadata.isSymbolicLink()) throw new Error("A symlink cannot be selected as a project item.");
		if (metadata.isDirectory() && allowedDirectory(root, absolutePath)) return { path: normalized, absolutePath, itemType: "folder" };
		if (metadata.isFile() && documentKind(absolutePath) && allowedFile(root, absolutePath)) return { path: normalized, absolutePath, itemType: "file" };
		throw new Error("Only visible project files and folders can be operated on.");
	}

	function pathIsWithinItem(itemPath: string, candidate: string): boolean {
		const relativePath = relative(itemPath, candidate);
		return relativePath === "" || (relativePath !== ".." && !relativePath.startsWith(`..${sep}`) && !relativePath.startsWith(sep));
	}

	function normalizeProjectItemPaths(paths: string[]): string[] {
		if (!Array.isArray(paths) || paths.length < 1 || paths.length > MAX_PROJECT_ITEM_BATCH)
			throw new Error(`A batch must contain between 1 and ${MAX_PROJECT_ITEM_BATCH} project items.`);
		const unique = [...new Set(paths.map(path => normalizedProjectItemPath(path)))];
		return unique.filter(path => !unique.some(parent => path !== parent && path.startsWith(`${parent}/`)));
	}

	function containedRegularAmxPath(root: string, candidate: string): boolean {
		const path = relative(root, candidate);
		if (!path || path === ".." || path.startsWith(`..${sep}`) || path.startsWith(sep)) return false;
		let current = root;
		const parts = path.split(sep);
		for (let index = 0; index < parts.length; index++) {
			current = join(current, parts[index]!);
			try {
				const metadata = lstatSync(current);
				if (metadata.isSymbolicLink()) return false;
				if (index < parts.length - 1 && !metadata.isDirectory()) return false;
				if (index === parts.length - 1 && (!metadata.isFile() || extname(current) !== ".amx")) return false;
			} catch { return false; }
		}
		return true;
	}

	function projectAmxFiles(root: string, excludedDirectories: readonly string[] = []): string[] {
		const files: string[] = [];
		let scanned = 0;
		const isExcluded = (candidate: string) => excludedDirectories.some(directory => {
			const relativePath = relative(directory, candidate);
			return relativePath === "" || (relativePath !== ".." && !relativePath.startsWith(`..${sep}`) && !relativePath.startsWith(sep));
		});
		function visit(directory: string, projectRoot = false): void {
			for (const entry of readdirSync(directory, { withFileTypes: true })) {
				if (projectRoot && (entry.name === ".openamx" || entry.name === ".git" || IGNORED.has(entry.name))) continue;
				const candidate = join(directory, entry.name);
				if (isExcluded(candidate)) continue;
				scanned++;
				if (scanned > MAX_PROJECT_IMPORT_SCAN_ENTRIES)
					throw new Error(`AMX import preflight exceeds the ${MAX_PROJECT_IMPORT_SCAN_ENTRIES}-entry project scan limit.`);
				if (entry.isSymbolicLink()) continue;
				if (entry.isDirectory()) visit(candidate);
				else if (entry.isFile() && extname(entry.name) === ".amx") files.push(candidate);
			}
		}
		visit(root, true);
		return files;
	}

	function rewriteProjectAmxText(
		root: string,
		text: string,
		importer: string,
		nextImporter: string,
		targetPaths: ReadonlyMap<string, string>,
		requireEveryTarget: boolean
	): string {
		const parsed = parseDocumentText(text);
		const replacements: Array<{ offset: number; oldPath: string; newPath: string }> = [];
		const offsetAt = (line: number, column: number) => {
			if (!Number.isSafeInteger(line) || line < 1 || !Number.isSafeInteger(column) || column < 1) throw new Error("An import has no usable source location.");
			let offset = 0;
			for (let currentLine = 1; currentLine < line; currentLine++) {
				const newline = text.indexOf("\n", offset);
				if (newline < 0) throw new Error("An import source location is outside its document.");
				offset = newline + 1;
			}
			return offset + column - 1;
		};
		const relativeImport = (target: string) => {
			const projectPath = relative(root, target);
			if (!projectPath || projectPath === ".." || projectPath.startsWith(`..${sep}`) || projectPath.startsWith(sep))
				throw new Error("The operation would require an AMX import outside the active project.");
			let value = relative(dirname(nextImporter), target).split(sep).join("/");
			if (!value.startsWith(".")) value = `./${value}`;
			if (!value.endsWith(".amx") || /["\0\r\n]/.test(value)) throw new Error("The operation would require an unsupported AMX import path.");
			return value;
		};
		for (const node of parsed.nodes) {
			if (node.type !== "executableCodeBlock") continue;
			for (const statement of node.statements) {
				if (statement.type !== "importDeclaration") continue;
				const candidate = resolve(dirname(importer), statement.path);
				const relativeTarget = relative(root, candidate);
				const isContained = relativeTarget !== ".." && !relativeTarget.startsWith(`..${sep}`) && !relativeTarget.startsWith(sep);
				if (!isContained || !pathEntryExists(candidate)) {
					if (requireEveryTarget) throw new Error(`Cannot safely preserve AMX import '${statement.path}'.`);
					continue;
				}
				const canonical = realpathSync(candidate);
				const mappedTarget = targetPaths.get(canonical);
				if (!mappedTarget && !requireEveryTarget) continue;
				if (!containedRegularAmxPath(root, candidate) || canonical !== candidate)
					throw new Error(`Cannot safely rewrite AMX import '${statement.path}' through a symlink or unsupported target.`);
				const newPath = relativeImport(mappedTarget ?? candidate);
				if (newPath !== statement.path) {
					if (!statement.pathSource) throw new Error("Cannot safely rewrite an import without a source location.");
					replacements.push({
						offset: offsetAt(statement.pathSource.line, statement.pathSource.column),
						oldPath: statement.path,
						newPath
					});
				}
			}
		}
		replacements.sort((left, right) => right.offset - left.offset);
		let updated = text;
		for (const replacement of replacements) {
			if (updated.slice(replacement.offset, replacement.offset + replacement.oldPath.length) !== replacement.oldPath)
				throw new Error("An AMX import changed during operation preflight.");
			updated = updated.slice(0, replacement.offset) + replacement.newPath + updated.slice(replacement.offset + replacement.oldPath.length);
		}
		return updated;
	}

	type ProjectItemTransferPlan = {
		sourcePath: string;
		sourceRelativePath: string;
		targetPath: string;
		targetRelativePath: string;
		itemType: "file" | "folder";
	};

	function makeProjectItemTransferPlans(paths: string[], destinationFolder: string): ProjectItemTransferPlan[] {
		const root = requireRoot();
		const normalizedDestination = normalizedProjectItemPath(destinationFolder, true);
		const targetFolder = normalizedDestination ? resolve(root, ...normalizedDestination.split("/")) : root;
		if (!allowedDirectory(root, targetFolder)) throw new Error("Destination must be an existing visible project folder.");
		return normalizeProjectItemPaths(paths).map(path => {
			const item = projectItemForPath(root, path);
			if (item.itemType === "folder" && pathIsWithinItem(item.absolutePath, targetFolder))
				throw new Error("A folder cannot be copied or moved into itself or one of its descendants.");
			const targetPath = join(targetFolder, basename(item.absolutePath));
			const targetRelativePath = relative(root, targetPath).split(sep).join("/");
			if (!targetRelativePath || targetRelativePath === ".." || targetRelativePath.startsWith("../"))
				throw new Error("Destination must remain inside the active project.");
			return { sourcePath: item.absolutePath, sourceRelativePath: item.path, targetPath, targetRelativePath, itemType: item.itemType };
		});
	}

	async function transferProjectItems(
		mode: "copy" | "move",
		plans: ProjectItemTransferPlan[]
	): Promise<DesktopRPCResponse<{ state: WorkbenchState; warnings?: string[] }>> {
		const root = requireRoot();
		let stageRoot: string | undefined;
		const temporaryImportFiles: string[] = [];
		const sourceBackups: Array<{ sourcePath: string; backupPath: string }> = [];
		const installedTargets: Array<{ targetPath: string; stagedPath: string }> = [];
		const importerBackups: Array<{ path: string; backupPath: string; temporaryPath: string; installed: boolean }> = [];
		const warnings: string[] = [];
		let commitStarted = false;
		try {
			if (!plans.length || plans.length > MAX_PROJECT_ITEM_BATCH) throw new Error(`A batch must contain between 1 and ${MAX_PROJECT_ITEM_BATCH} project items.`);
			const targets = new Set<string>();
			for (const plan of plans) {
				const targetKey = process.platform === "win32" ? plan.targetPath.toLowerCase() : plan.targetPath;
				if (targets.has(targetKey)) throw new ProjectItemOperationFailure("DESKTOP_ITEM_COLLISION", `More than one selected item has the destination name '${basename(plan.targetPath)}'.`);
				targets.add(targetKey);
				if (pathEntryExists(plan.targetPath)) throw new ProjectItemOperationFailure("DESKTOP_ITEM_COLLISION", `Destination already exists: ${plan.targetRelativePath}.`);
			}

			refreshConflicts();
			const budget = { entries: 0 };
			const snapshots = new Map<string, ProjectItemSnapshotEntry[]>();
			const sourceEntries: Array<{ plan: ProjectItemTransferPlan; entry: ProjectItemSnapshotEntry; stagedPath: string }> = [];
			for (const plan of plans) {
				const current = projectItemForPath(root, plan.sourceRelativePath);
				if (current.absolutePath !== plan.sourcePath || current.itemType !== plan.itemType)
					throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `Project item changed during preflight: ${plan.sourceRelativePath}.`);
				const entries = collectProjectItemSnapshot(plan.sourcePath, budget);
				snapshots.set(plan.sourcePath, entries);
				for (const entry of entries) {
					if (entry.type === "file") {
						const tab = tabs.get(entry.path);
						if (tab?.conflict) throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `Resolve the disk conflict in ${relative(root, entry.path)} before this operation.`);
						if (tab?.dirty) throw new Error(`Save or resolve ${relative(root, entry.path)} before this operation.`);
					}
					sourceEntries.push({ plan, entry, stagedPath: "" });
				}
			}

			const targetPaths = new Map<string, string>();
			const selectedAmxPaths = new Set<string>();
			for (const { plan, entry } of sourceEntries) {
				if (entry.type !== "file" || extname(entry.path) !== ".amx") continue;
				selectedAmxPaths.add(entry.path);
				targetPaths.set(entry.path, mode === "move" ? join(plan.targetPath, relative(plan.sourcePath, entry.path)) : entry.path);
			}

			const rewrittenSources = new Map<string, string>();
			for (const { plan, entry } of sourceEntries) {
				if (entry.type !== "file" || extname(entry.path) !== ".amx") continue;
				const bytes = readFileSync(entry.path);
				if (createHash("sha256").update(bytes).digest("hex") !== entry.digest)
					throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `An AMX file changed during preflight: ${relative(root, entry.path)}.`);
				const text = bytes.toString("utf8");
				if (text.length > MAX_TEXT) throw new Error(`AMX document exceeds the ${MAX_TEXT}-character operation limit.`);
				const targetImporter = join(plan.targetPath, relative(plan.sourcePath, entry.path));
				rewrittenSources.set(entry.path, rewriteProjectAmxText(root, text, entry.path, targetImporter, targetPaths, true));
			}

			const rewrittenImporters = new Map<string, { text: string; snapshot: ProjectItemSnapshotEntry[]; mode: number; tab?: SessionDocument; temporaryPath?: string }>();
			const importScanSnapshots = new Map<string, ProjectItemSnapshotEntry[]>();
			if (mode === "move" && selectedAmxPaths.size) {
				const importers = projectAmxFiles(root);
				for (const importer of importers) {
					const importerSnapshot = collectProjectItemSnapshot(importer, { entries: 0 });
					importScanSnapshots.set(importer, importerSnapshot);
					if (selectedAmxPaths.has(importer)) continue;
					const bytes = readFileSync(importer);
					const diskText = bytes.toString("utf8");
					if (diskText.length > MAX_TEXT) throw new Error(`AMX document exceeds the ${MAX_TEXT}-character operation limit: ${relative(root, importer)}.`);
					const tab = tabs.get(importer);
					const text = tab?.text ?? diskText;
					const updated = rewriteProjectAmxText(root, text, importer, importer, targetPaths, false);
					if (updated === text) continue;
					if (tab?.conflict) throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `Resolve the disk conflict in ${relative(root, importer)} before moving imported modules.`);
					if (tab?.dirty) throw new Error(`Save or resolve ${relative(root, importer)} before moving imported modules.`);
					if (tab && hash(diskText) !== tab.diskHash)
						throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `An importing AMX file changed on disk: ${relative(root, importer)}.`);
					const snapshot = collectProjectItemSnapshot(importer, { entries: 0 });
					if (snapshot.length !== 1 || snapshot[0]!.digest !== createHash("sha256").update(bytes).digest("hex"))
						throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `An importing AMX file changed during preflight: ${relative(root, importer)}.`);
					rewrittenImporters.set(importer, { text: updated, snapshot: importerSnapshot, mode: statSync(importer).mode & 0o777, tab });
				}
			}

			const destinationFolder = dirname(plans[0]!.targetPath);
			if (!allowedDirectory(root, destinationFolder)) throw new Error("Destination folder changed during preflight.");
			for (const plan of plans) {
				const parent = dirname(plan.targetPath);
				if (parent !== destinationFolder || pathEntryExists(plan.targetPath))
					throw new ProjectItemOperationFailure("DESKTOP_ITEM_COLLISION", `Destination is unavailable: ${plan.targetRelativePath}.`);
			}

			stageRoot = join(destinationFolder, `.openamx-item-stage-${randomUUID()}`);
			mkdirSync(stageRoot, { mode: 0o700 });
			for (const plan of plans) {
				const stagedPath = join(stageRoot, basename(plan.targetPath));
				cpSync(plan.sourcePath, stagedPath, { recursive: true, dereference: false, verbatimSymlinks: true, force: false, errorOnExist: true, preserveTimestamps: true });
				for (const { plan: sourcePlan, entry } of sourceEntries) {
					if (sourcePlan !== plan || entry.type !== "file") continue;
					const rewritten = rewrittenSources.get(entry.path);
					if (rewritten === undefined) continue;
					const stagedFile = join(stagedPath, relative(plan.sourcePath, entry.path));
					writeFileSync(stagedFile, rewritten, "utf8");
				}
			}
			for (const [path, update] of rewrittenImporters) {
				const temporaryPath = join(dirname(path), `.${basename(path)}.${randomUUID()}.tmp`);
				writeFileSync(temporaryPath, update.text, { encoding: "utf8", mode: update.mode, flag: "wx" });
				temporaryImportFiles.push(temporaryPath);
				update.temporaryPath = temporaryPath;
			}

			for (const [sourcePath, entries] of snapshots) {
				if (!projectItemSnapshotMatches(entries))
					throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `A selected project item changed during staging: ${relative(root, sourcePath)}.`);
			}
			for (const [path, update] of rewrittenImporters) {
				if (!projectItemSnapshotMatches(update.snapshot) || (update.tab && hash(readFileSync(path, "utf8")) !== update.tab.diskHash))
					throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `An importing AMX file changed during staging: ${relative(root, path)}.`);
			}
			if (importScanSnapshots.size) {
				const currentImporters = projectAmxFiles(root, stageRoot ? [stageRoot] : []);
				if (currentImporters.length !== importScanSnapshots.size || currentImporters.some(path => !importScanSnapshots.has(path)))
					throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", "The AMX project inventory changed during operation preflight; no files were changed.");
				for (const [path, snapshot] of importScanSnapshots) {
					if (!projectItemSnapshotMatches(snapshot))
						throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `An AMX file changed during operation preflight: ${relative(root, path)}.`);
				}
			}
			if (!allowedDirectory(root, destinationFolder)) throw new Error("Destination folder changed during staging.");
			for (const plan of plans) {
				if (pathEntryExists(plan.targetPath)) throw new ProjectItemOperationFailure("DESKTOP_ITEM_COLLISION", `Destination already exists: ${plan.targetRelativePath}.`);
			}

			commitStarted = true;
			if (mode === "move") {
				for (const plan of plans) {
					if (!projectItemSnapshotMatches(snapshots.get(plan.sourcePath)!))
						throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `A selected project item changed before commit: ${plan.sourceRelativePath}.`);
					const backupPath = join(dirname(plan.sourcePath), `.${basename(plan.sourcePath)}.${randomUUID()}.openamx-backup`);
					renameSync(plan.sourcePath, backupPath);
					sourceBackups.push({ sourcePath: plan.sourcePath, backupPath });
				}
			}
			for (const plan of plans) {
				if (pathEntryExists(plan.targetPath)) throw new ProjectItemOperationFailure("DESKTOP_ITEM_COLLISION", `Destination already exists: ${plan.targetRelativePath}.`);
				const stagedPath = join(stageRoot, basename(plan.targetPath));
				renameSync(stagedPath, plan.targetPath);
				installedTargets.push({ targetPath: plan.targetPath, stagedPath });
			}
			for (const [path, update] of rewrittenImporters) {
				if (!projectItemSnapshotMatches(update.snapshot))
					throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `An importing AMX file changed before commit: ${relative(root, path)}.`);
				const backupPath = join(dirname(path), `.${basename(path)}.${randomUUID()}.openamx-backup`);
				const item = { path, backupPath, temporaryPath: update.temporaryPath!, installed: false };
				renameSync(path, backupPath);
				importerBackups.push(item);
				renameSync(item.temporaryPath, path);
				item.installed = true;
			}

			if (mode === "move") {
				const movingTabs = [...tabs.values()].filter(tab => plans.some(plan => pathIsWithinItem(plan.sourcePath, tab.path)));
				for (const tab of movingTabs) {
					const oldPath = tab.path;
					const plan = plans.find(candidate => pathIsWithinItem(candidate.sourcePath, oldPath))!;
					const newPath = join(plan.targetPath, relative(plan.sourcePath, oldPath));
					cancelAutosave(oldPath);
					tabs.delete(oldPath);
					const updatedText = rewrittenSources.get(oldPath);
					if (updatedText !== undefined) {
						tab.text = updatedText;
						tab.diskHash = hash(updatedText);
						tab.dirty = false;
						tab.conflict = false;
						tab.revision++;
					}
					const sequence = editSequences.get(oldPath);
					if (sequence !== undefined) { editSequences.delete(oldPath); editSequences.set(newPath, sequence); }
					tab.path = newPath;
					tabs.set(newPath, tab);
				}
				for (const [path, update] of rewrittenImporters) {
					if (update.tab) {
						update.tab.text = update.text;
						update.tab.diskHash = hash(update.text);
						update.tab.dirty = false;
						update.tab.conflict = false;
						update.tab.revision++;
					}
				}
			}

			generation++;
			invalidateStaleJobs();
			record();
			persistRecovery();
			for (const { backupPath } of sourceBackups) {
				try { rmSync(backupPath, { recursive: true, force: false }); }
				catch { warnings.push(`Operation completed, but the temporary backup '${relative(root, backupPath)}' could not be removed.`); }
			}
			for (const item of importerBackups) {
				try { unlinkSync(item.backupPath); }
				catch { warnings.push(`Operation completed, but the temporary backup '${relative(root, item.backupPath)}' could not be removed.`); }
			}
			try { rmSync(stageRoot, { recursive: true, force: true }); stageRoot = undefined; }
			catch { warnings.push("Operation completed, but its temporary staging directory could not be removed."); }
			return { ok: true, state: state(), ...(warnings.length ? { warnings } : {}) };
		} catch (error) {
			const rollbackErrors: string[] = [];
			if (commitStarted) {
				for (const item of [...importerBackups].reverse()) {
					try {
						if (item.installed && existsSync(item.path)) unlinkSync(item.path);
						if (existsSync(item.backupPath)) renameSync(item.backupPath, item.path);
					} catch { rollbackErrors.push(relative(root, item.path)); }
				}
				for (const item of [...installedTargets].reverse()) {
					try { if (existsSync(item.targetPath)) renameSync(item.targetPath, item.stagedPath); }
					catch { rollbackErrors.push(relative(root, item.targetPath)); }
				}
				for (const item of [...sourceBackups].reverse()) {
					try { if (existsSync(item.backupPath)) renameSync(item.backupPath, item.sourcePath); }
					catch { rollbackErrors.push(relative(root, item.sourcePath)); }
				}
			}
			for (const path of temporaryImportFiles) {
				try { if (existsSync(path)) unlinkSync(path); }
				catch { rollbackErrors.push(relative(root, path)); }
			}
			if (stageRoot && existsSync(stageRoot)) {
				try { rmSync(stageRoot, { recursive: true, force: false }); }
				catch { rollbackErrors.push(relative(root, stageRoot)); }
			}
			if (rollbackErrors.length)
				return errorResult({ code: "DESKTOP_ROLLBACK_FAILED", message: `Project-item operation failed; rollback or temporary-file cleanup needs attention for: ${rollbackErrors.join(", ")}.` });
			if (error instanceof ProjectItemOperationFailure) return errorResult({ code: error.code, message: error.message });
			return errorResult(projectError(error instanceof Error ? error.message : String(error)));
		}
	}

	async function trashProjectItems(
		paths: string[],
		confirmOutboundImports: boolean
	): Promise<DesktopRPCResponse<{ state: WorkbenchState }>> {
		const root = requireRoot();
		const createdTrashEntries: Array<{ sourcePath: string; trashDirectory: string; payloadPath: string; moved: boolean }> = [];
		try {
			const normalized = normalizeProjectItemPaths(paths);
			refreshConflicts();
			const budget = { entries: 0 };
			const snapshots = new Map<string, ProjectItemSnapshotEntry[]>();
			const sourceItems = normalized.map(path => {
				const item = projectItemForPath(root, path);
				const entries = collectProjectItemSnapshot(item.absolutePath, budget);
				snapshots.set(item.absolutePath, entries);
				for (const entry of entries) {
					if (entry.type !== "file") continue;
					const tab = tabs.get(entry.path);
					if (tab?.conflict) throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `Resolve the disk conflict in ${relative(root, entry.path)} before moving it to Trash.`);
					if (tab?.dirty) throw new Error(`Save or resolve ${relative(root, entry.path)} before moving it to Trash.`);
				}
				return { ...item, entries };
			});
			const sourceAmxFiles = new Set<string>();
			for (const item of sourceItems) for (const entry of item.entries) {
				if (entry.type === "file" && extname(entry.path) === ".amx") sourceAmxFiles.add(entry.path);
			}

			const importScanSnapshots = new Map<string, ProjectItemSnapshotEntry[]>();
			const importers = sourceAmxFiles.size ? projectAmxFiles(root) : [];
			for (const importer of importers) {
				const snapshot = collectProjectItemSnapshot(importer, { entries: 0 });
				importScanSnapshots.set(importer, snapshot);
			}

			const importedBy: string[] = [];
			const outbound = new Set<string>();
			for (const importer of importers) {
				const bytes = readFileSync(importer);
				const diskText = bytes.toString("utf8");
				if (diskText.length > MAX_TEXT) throw new Error(`AMX document exceeds the ${MAX_TEXT}-character operation limit: ${relative(root, importer)}.`);
				const tab = tabs.get(importer);
				const text = tab?.text ?? diskText;
				for (const node of parseDocumentText(text).nodes) {
					if (node.type !== "executableCodeBlock") continue;
					for (const statement of node.statements) {
						if (statement.type !== "importDeclaration") continue;
						const candidate = resolve(dirname(importer), statement.path);
						const insideSelected = sourceItems.some(item => pathIsWithinItem(item.absolutePath, candidate));
						const targetIsAmx = sourceAmxFiles.has(candidate) || (pathEntryExists(candidate) && realpathSync(candidate) !== candidate && sourceAmxFiles.has(realpathSync(candidate)));
						if (sourceAmxFiles.has(candidate) || targetIsAmx) {
							if (!pathIsWithinItem(sourceItems.find(item => pathIsWithinItem(item.absolutePath, candidate))?.absolutePath ?? candidate, importer))
								importedBy.push(relative(root, importer));
						} else if (sourceAmxFiles.has(importer) && !insideSelected) outbound.add(statement.path);
					}
				}
			}
			if (importedBy.length) {
				const uniqueImporters = [...new Set(importedBy)].sort();
				return errorResult({
					code: "DESKTOP_IMPORT_DEPENDENCY",
					message: `Cannot move selected project items to Trash because they are imported by: ${uniqueImporters.join(", ")}.`
				});
			}
			if (outbound.size && confirmOutboundImports !== true)
				return errorResult({
					code: "DESKTOP_CONFIRMATION_REQUIRED",
					message: `Selected project items import ${[...outbound].sort().join(", ")}. Move them to Trash anyway? This may affect dependent documents.`
				});

			if (sourceAmxFiles.size) {
				const currentImporters = projectAmxFiles(root);
				if (currentImporters.length !== importScanSnapshots.size || currentImporters.some(path => !importScanSnapshots.has(path)))
					throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", "The AMX project inventory changed during Trash preflight; no files were changed.");
				for (const [path, snapshot] of importScanSnapshots) {
					if (!projectItemSnapshotMatches(snapshot))
						throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `An AMX file changed during Trash preflight: ${relative(root, path)}.`);
				}
			}
			for (const [path, snapshot] of snapshots) {
				if (!projectItemSnapshotMatches(snapshot))
					throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `A selected project item changed during Trash preflight: ${relative(root, path)}.`);
			}

			const trash = ensureTrashRoot(root);
			for (const item of sourceItems) {
				const id = randomUUID();
				const trashDirectory = join(trash, id);
				mkdirSync(trashDirectory, { mode: 0o700 });
				const entry = { sourcePath: item.absolutePath, trashDirectory, payloadPath: join(trashDirectory, "payload"), moved: false };
				createdTrashEntries.push(entry);
				const metadata = {
					path: item.path,
					deletedAt: Date.now(),
					itemType: item.itemType,
					kind: item.itemType === "folder" ? "folder" : documentKind(item.absolutePath)
				};
				writeFileSync(join(trashDirectory, "metadata.json"), JSON.stringify(metadata), { encoding: "utf8", mode: 0o600, flag: "wx" });
			}

			for (const item of sourceItems) {
				if (!projectItemSnapshotMatches(snapshots.get(item.absolutePath)!))
					throw new ProjectItemOperationFailure("DESKTOP_CONFLICT", `A selected project item changed before Trash commit: ${item.path}.`);
			}
			for (const entry of createdTrashEntries) {
				renameSync(entry.sourcePath, entry.payloadPath);
				entry.moved = true;
			}

			for (const tab of [...tabs.values()]) {
				const item = sourceItems.find(source => pathIsWithinItem(source.absolutePath, tab.path));
				if (!item) continue;
				cancelAutosave(tab.path);
				tabs.delete(tab.path);
				editSequences.delete(tab.path);
				if (current === tab) current = undefined;
			}
			if (!current) current = tabs.values().next().value;
			generation++;
			invalidateStaleJobs();
			record();
			persistRecovery();
			return { ok: true, state: state() };
		} catch (error) {
			const rollbackErrors: string[] = [];
			for (const entry of [...createdTrashEntries].reverse()) {
				let canRemoveTrashEntry = !entry.moved;
				try {
					if (entry.moved && pathEntryExists(entry.payloadPath)) {
						renameSync(entry.payloadPath, entry.sourcePath);
						canRemoveTrashEntry = true;
					} else if (entry.moved) rollbackErrors.push(relative(root, entry.sourcePath));
				} catch { rollbackErrors.push(relative(root, entry.sourcePath)); }
				if (canRemoveTrashEntry) {
					try { if (pathEntryExists(entry.trashDirectory)) rmSync(entry.trashDirectory, { recursive: true, force: false }); }
					catch { rollbackErrors.push(relative(root, entry.trashDirectory)); }
				}
			}
			if (rollbackErrors.length)
				return errorResult({ code: "DESKTOP_ROLLBACK_FAILED", message: `Trash operation failed; rollback needs attention for: ${rollbackErrors.join(", ")}.` });
			if (error instanceof ProjectItemOperationFailure) return errorResult({ code: error.code, message: error.message });
			return errorResult(projectError(error instanceof Error ? error.message : String(error)));
		}
	}

	const service = {
		setProjectRoot(root: string, action?: TransitionAction) {
			const canonical = realpathSync(resolve(root));
			if (!statSync(canonical).isDirectory()) throw new Error("Project root must be a directory.");
			if (projectRoot !== canonical && allDocuments().some(tab => tab.dirty || tab.conflict)) {
				if (!action) throw new Error("Save or discard unsaved tabs before switching projects.");
				const prepared = prepareTransition(action);
				if (!prepared.ok) throw new Error(prepared.error.message);
				if (!prepared.ready) throw new Error("Project change cancelled.");
			}
			if (projectRoot !== canonical) { cancelAutosave(); tabs.clear(); externalTabs.clear(); editSequences.clear(); current = undefined; generation++; invalidateStaleJobs(); persistRecovery(); }
			projectRoot = canonical;
		},
		request: {
			async ping({ nonce }: { nonce: string }) {
				return createPingResponse(nonce, process.versions.bun ?? "unknown");
			},
			async pickProject() {
				try {
					const started = generation;
					const path = await picker?.choose({ directory: true });
					if (!path) return { ok: true, cancelled: true };
					if (started !== generation) return { ok: true, cancelled: true };
					if (lstatSync(path).isSymbolicLink() || !statSync(path).isDirectory()) throw new Error("Project selection must be a real directory.");
					const candidate = realpathSync(path);
					const recent = recents.find(item => item.root === candidate);
					const switching = projectRoot !== candidate;
					const action = projectRoot !== candidate && allDocuments().some(tab => tab.dirty || tab.conflict)
						? await picker?.confirmTransition?.("project") ?? "cancel" : undefined;
					if (started !== generation || action === "cancel") return { ok: true, cancelled: true };
					service.setProjectRoot(candidate, action);
					if (switching && recent) {
						if (recent.active) await service.request.openDocument({ path: recent.active });
					}
					record();
					return { ok: true, cancelled: false, root: candidate };
				} catch (error) { return errorResult<{ cancelled: boolean; root?: string }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async pickDocument() {
				try {
					const started = generation;
					const root = requireRoot();
					const path = await picker?.choose({ directory: false, extension: ".amx", root });
					if (!path) return { ok: true, cancelled: true };
					if (started !== generation || root !== requireRoot()) return { ok: true, cancelled: true };
					const result = await service.request.openDocument({ path });
					return result.ok ? { ok: true, cancelled: false, document: result.document } : errorResult<{ cancelled: boolean; document?: OpenDocument }>(result.error);
				} catch (error) { return errorResult<{ cancelled: boolean; document?: OpenDocument }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async pickDestination({ extension, fileName }: { extension: ExportExtension; fileName: string }) {
				try {
					if (![".html", ".pdf", ".docx", ".json", ".csv"].includes(extension)) throw new Error("Invalid destination type.");
				if (typeof fileName !== "string" || fileName.length > 200 || !fileName || fileName.startsWith(".")
					|| /[\\/\0\r\n<>:"|?*]/.test(fileName) || extname(fileName) !== extension || basename(fileName) !== fileName)
					throw new Error("Export filename must be a visible filename with the selected extension.");
					const started = generation;
					const { document } = requireActive();
					if (document.kind !== "amx") throw new Error("Export requires an active AMX document.");
					const identity = state().requestIdentity;
					if (!identity) throw new Error("Export requires a current active-document identity.");
					const path = await picker?.choose({ directory: true, extension, fileName, root: requireRoot() });
					if (!path) return { ok: true, cancelled: true };
					if (started !== generation || !tabs.has(document.path) || !identityMatchesCurrent(identity)) return { ok: true, cancelled: true };
					const validated = validateDesktopDestination(requireRoot(), path, extension, [document.path], true);
					const id = randomUUID();
					const snapshot = destinationSnapshot(validated.path);
					if (snapshot.exists && !await picker?.confirmOverwrite?.(basename(validated.path))) return { ok: true, cancelled: true };
					exportSelections.set(id, { id, path: validated.path, extension, identity, snapshot });
					while (exportSelections.size > 20) exportSelections.delete(exportSelections.keys().next().value!);
					return { ok: true, cancelled: false, selectionId: id, fileName };
				} catch (error) { return errorResult<{ cancelled: boolean; selectionId?: string; fileName?: string }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async pickGraphDestination(params: Record<string, never> = {}) {
				try {
					if (!params || typeof params !== "object" || Array.isArray(params) || Object.keys(params).length !== 0)
						throw new Error("Graph destination request is malformed.");
					const started = generation;
					const { document } = requireActive();
					if (document.kind !== "amx") throw new Error("TypeScript graph export requires an active AMX document.");
					const identity = state().requestIdentity;
					if (!identity) throw new Error("Graph export requires a current active-document identity.");
					const selected = await picker?.choose({ directory: true, root: dirname(requireRoot()) });
					if (!selected) return { ok: true, cancelled: true };
					if (started !== generation || !tabs.has(document.path) || !identityMatchesCurrent(identity)) return { ok: true, cancelled: true };
					const snapshot = graphDestinationSnapshot(selected);
					if (within(requireRoot(), snapshot.path)) throw new Error("TypeScript graph output must be outside the AMX project root.");
					const id = randomUUID();
					graphExportSelections.set(id, { id, directory: snapshot.path, snapshot, identity });
					while (graphExportSelections.size > 20) graphExportSelections.delete(graphExportSelections.keys().next().value!);
					return { ok: true, cancelled: false, selectionId: id, directoryName: basename(snapshot.path) };
				} catch (error) {
					return errorResult<{ cancelled: boolean; selectionId?: string; directoryName?: string }>(projectError(error instanceof Error ? error.message : String(error)));
				}
			},
			async openExportedOutput({ outputId, action }: { outputId: string; action: "open" | "reveal" }) {
				const output = exportedOutputs.get(outputId);
				if (!output || (action !== "open" && action !== "reveal")) return errorResult<Record<string, never>>(projectError("Exported output is no longer available."));
				try {
					if (output.graph) {
						if (projectRoot !== output.graph.projectRoot || !sameGraphDestination(graphDestinationSnapshot(output.graph.directory), output.graph.snapshot)
							|| !within(output.graph.directory, output.path) || lstatSync(output.path).isSymbolicLink() || !statSync(output.path).isFile()) {
							throw new Error("Registered TypeScript output identity is stale.");
						}
					}
					const opened = action === "open"
						? await picker?.openPath?.(output.path)
						: await picker?.revealPath?.(output.graph?.directory ?? output.path);
					if (opened === false || opened === undefined) throw new Error("Native Open or Reveal is unavailable on this host.");
					return { ok: true };
				} catch {
					return errorResult<Record<string, never>>(projectError(`Unable to ${action} the exported file.`));
				}
			},
			async getRecents() { return { ok: true, projects: recents }; },
			async clearSession() {
				recents = [];
				persist();
				return { ok: true, projects: recents };
			},
			async getRecovery() {
				const items: RecoveryItem[] = recovery?.documents.map(item => ({ path: item.path, kind: documentKind(item.path) as RecoveryItem["kind"] })).filter((item): item is RecoveryItem => !!item.kind) ?? [];
				return { ok: true, available: !!recovery && !!items.length, root: recovery?.root, items };
			},
			async resolveRecovery({ action }: { action: "restore" | "discard" }) {
				try {
					if (action !== "restore" && action !== "discard") throw new Error("Invalid recovery action.");
					if (!recovery) return { ok: true, state: state() };
					if (action === "discard") {
						recovery = undefined;
						if (recoveryFile && existsSync(recoveryFile)) unlinkSync(recoveryFile);
						return { ok: true, state: state() };
					}
					if (allDocuments().some(tab => tab.dirty || tab.conflict)) throw new Error("Resolve current unsaved tabs before restoring recovery.");
					const snapshot = recovery;
					service.setProjectRoot(snapshot.root, "discard-all");
					for (const item of snapshot.documents) {
						const path = within(snapshot.root, item.path);
						if (!path || !allowedFile(snapshot.root, path) || !["amx", "csv", "json", "css"].includes(documentKind(path) ?? "")) continue;
						const document = readEntry(path);
						document.text = item.text;
						document.dirty = hash(document.text) !== document.diskHash;
						document.revision = Math.max(1, item.revision + 1);
						tabs.set(path, document);
					}
					const active = snapshot.active && within(snapshot.root, snapshot.active);
					current = active ? tabs.get(active) : tabs.values().next().value;
					persistRecovery();
					record();
					return { ok: true, root: projectRoot, state: state() };
				} catch (error) { return errorResult<{ root?: string; state: WorkbenchState }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async restoreProject({ root }: { root: string }) {
				const saved = recents.find(item => item.root === root);
				if (!saved) return errorResult<{ root: string; state: WorkbenchState }>(projectError("Project is not in recent history."));
				try {
					if (lstatSync(root).isSymbolicLink() || realpathSync(root) !== root || !statSync(root).isDirectory()) throw new Error("Recent project is no longer a real directory.");
					const started = generation;
					const action = projectRoot !== root && allDocuments().some(tab => tab.dirty || tab.conflict)
						? await picker?.confirmTransition?.("project") ?? "cancel" : undefined;
					if (started !== generation || action === "cancel") return errorResult<{ root: string; state: WorkbenchState }>({ code: "DESKTOP_CANCELLED", message: "Project change cancelled." });
					if (projectRoot === root && allDocuments().some(tab => tab.dirty || tab.conflict)) throw new Error("Project is already open with unsaved tabs.");
					service.setProjectRoot(root, action);
				} catch (error) { return errorResult<{ root: string; state: WorkbenchState }>(projectError(error instanceof Error ? error.message : String(error))); }
				if (saved.active) await service.request.openDocument({ path: saved.active });
				record();
				return { ok: true, root, state: state() };
			},
			async setPanelSizes({ explorerWidth, previewWidth, explorerCollapsed }: { explorerWidth: number; previewWidth: number; explorerCollapsed?: boolean }) {
				if (!Number.isFinite(explorerWidth) || explorerWidth < 160 || explorerWidth > 400 || !Number.isFinite(previewWidth) || previewWidth < 25 || previewWidth > 65
					|| (explorerCollapsed !== undefined && typeof explorerCollapsed !== "boolean"))
					return errorResult<{ state: WorkbenchState }>(projectError("Panel sizes are out of bounds."));
				const recent = recents.find(item => item.root === projectRoot);
				if (recent) {
					recent.explorerWidth = explorerWidth;
					recent.previewWidth = previewWidth;
					if (explorerCollapsed !== undefined) recent.explorerCollapsed = explorerCollapsed;
					persist();
				}
				return { ok: true, state: state() };
			},
			async openProject({ path }: { path: string }) {
				try {
					const candidate = realpathSync(resolve(path));
					service.setProjectRoot(statSync(candidate).isDirectory() ? candidate : join(candidate, ".."));
					record();
					return { ok: true, root: projectRoot! };
				} catch (error) {
					return errorResult<string>(projectError(error instanceof Error ? error.message : String(error)));
				}
			},
			async createProject({ path, action, intent = "standard" }: { path: string; action?: TransitionAction; intent?: ProjectCreationIntent }) {
				let projectConfig: string | undefined;
				let report: string | undefined;
				let projectDirectory: string | undefined;
				try {
					if (intent !== "standard" && intent !== "guide") throw new Error("Unsupported project creation intent.");
					const candidate = resolve(path);
					if (!existsSync(candidate) || lstatSync(candidate).isSymbolicLink()) throw new Error("Project creation requires an existing real empty directory.");
					projectDirectory = realpathSync(candidate);
					if (!statSync(projectDirectory).isDirectory() || readdirSync(projectDirectory).length) throw new Error("Project creation requires an empty directory.");
					if (projectRoot !== projectDirectory && allDocuments().some(tab => tab.dirty || tab.conflict)) {
						if (!action) throw new Error("Save or discard unsaved tabs before creating a project.");
						const prepared = prepareTransition(action);
						if (!prepared.ok) throw new Error(prepared.error.message);
						if (!prepared.ready) throw new Error("Project creation cancelled.");
					}
					if (intent === "guide") {
						if (!guideResourceDirectory) throw new Error("The bundled OpenAMX guide resource is unavailable.");
						const guide = materializeDesktopGuide(guideResourceDirectory, projectDirectory);
						service.setProjectRoot(projectDirectory, action);
						const document: SessionDocument = {
							path: guide.indexPath, kind: "amx", text: guide.indexText, diskHash: hash(guide.indexText),
							dirty: false, conflict: false, revision: 0
						};
						current = document;
						tabs.set(document.path, document);
						record();
						return { ok: true, root: projectDirectory, document, state: state() };
					}
					if (!guideResourceDirectory) throw new Error("The bundled AMX authoring skill is unavailable.");
					const skillContents = readDesktopAmxSkillResource(guideResourceDirectory);
					const internalDirectory = join(projectDirectory, ".openamx");
					projectConfig = join(internalDirectory, "project.json");
					report = join(projectDirectory, "report.amx");
					const skillDirectory = join(internalDirectory, "skills", "amx");
					const skill = join(skillDirectory, "SKILL.md");
					const configTemporary = join(projectDirectory, `.project.${randomUUID()}.tmp`);
					const reportTemporary = join(projectDirectory, `.report.${randomUUID()}.tmp`);
					const skillTemporary = join(skillDirectory, `.SKILL.${randomUUID()}.tmp`);
					try {
						mkdirSync(skillDirectory, { recursive: true, mode: 0o700 });
						writeFileSync(configTemporary, '{"version":1,"inputs":{}}\n', { encoding: "utf8", mode: 0o600, flag: "wx" });
						writeFileSync(reportTemporary, '# New Report\n\n```amx\nexport let title: String = "New Report"\n```\n', { encoding: "utf8", mode: 0o600, flag: "wx" });
						writeFileSync(skillTemporary, skillContents, { mode: 0o600, flag: "wx" });
						renameSync(configTemporary, projectConfig);
						renameSync(skillTemporary, skill);
						renameSync(reportTemporary, report);
					} catch (error) {
						for (const file of [configTemporary, reportTemporary, skillTemporary, projectConfig, report, skill]) {
							try { if (existsSync(file)) unlinkSync(file); } catch {}
						}
						for (const directory of [skillDirectory, join(internalDirectory, "skills"), internalDirectory]) {
							try { if (existsSync(directory) && readdirSync(directory).length === 0) rmSync(directory); } catch {}
						}
						throw error;
					}
					service.setProjectRoot(projectDirectory, action);
					const document = readEntry(report);
					current = document;
					tabs.set(report, document);
					record();
					return { ok: true, root: projectDirectory, document, state: state() };
				} catch (error) {
					return errorResult<{ root: string; document: OpenDocument; state: WorkbenchState }>(projectError(error instanceof Error ? error.message : String(error)));
				}
			},
			async pickCreateProject({ intent = "standard" }: { intent?: ProjectCreationIntent } = {}) {
				try {
					const started = generation;
					const path = await picker?.choose({ directory: true });
					if (!path || started !== generation) return { ok: true, cancelled: true };
					const action = allDocuments().some(tab => tab.dirty || tab.conflict)
						? await picker?.confirmTransition?.("project") ?? "cancel" : undefined;
					if (started !== generation || action === "cancel") return { ok: true, cancelled: true };
					const created = await service.request.createProject({ path, action, intent });
					return created.ok
						? { ok: true, cancelled: false, root: created.root }
						: errorResult<{ cancelled: boolean; root?: string }>(created.error);
				} catch (error) { return errorResult<{ cancelled: boolean; root?: string }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async openDocument({ path }: { path: string }) {
				try {
					const file = within(requireRoot(), path);
					const kind = file && documentKind(file);
					if (!file || !kind || !allowedFile(requireRoot(), resolve(requireRoot(), path))) return errorResult<{ document: OpenDocument }>(projectError("Only visible, contained supported project files can be opened."));
					if (!["amx", "csv", "json", "css"].includes(kind)) return errorResult<{ document: OpenDocument }>(projectError("Generated reports are read-only and open through their system application."));
					current = tabs.get(file) ?? readEntry(file);
					tabs.set(file, current);
					refreshConflicts();
					invalidateStaleJobs();
					record();
					return { ok: true, document: current };
				} catch (error) {
					return errorResult<{ document: OpenDocument }>(projectError(error instanceof Error ? error.message : String(error)));
				}
			},
			async selectTab({ path }: { path: string }) {
				const tab = findDocument(path);
				if (!tab) return errorResult<{ document: OpenDocument }>(projectError("Tab is not open."));
				current = tab;
				refreshConflicts();
				invalidateStaleJobs();
				record();
				return { ok: true, document: publicDocument(tab) };
			},
			async getWorkbench() { refreshConflicts(); return { ok: true, state: state() }; },
			async getProjectContext() { refreshConflicts(); return { ok: true, root: projectRoot, state: state() }; },
			async setInputSettings({ inputMappings, validation }: { inputMappings: string[]; validation: "aggregate" | "fail-fast" }) {
				if (!Array.isArray(inputMappings) || inputMappings.length > 100 || inputMappings.some(mapping => typeof mapping !== "string" || mapping.length > 8192))
					return errorResult<{ state: WorkbenchState }>(projectError("Input settings exceed their request bounds."));
				if (validation !== "aggregate" && validation !== "fail-fast")
					return errorResult<{ state: WorkbenchState }>({ code: "AMX4001", message: "Validation mode must be 'aggregate' or 'fail-fast'." });
				const normalizedMappings = [...inputMappings];
				const key = JSON.stringify({ inputMappings: normalizedMappings, validation });
				if (key !== inputSettingsKey) {
					inputSettingsKey = key;
					activeInputMappings = normalizedMappings;
					activeValidation = validation;
					inputSettingsRevision++;
					invalidateStaleJobs();
				}
				return { ok: true, state: state() };
			},
			async pickInputMapping({ name, expectedRevision }: { name: string; expectedRevision: string }) {
				try {
					requireDeclaredInput(name);
					const active = requireActive().document;
					const startedGeneration = generation;
					const startedRevision = active.revision;
					const root = requireRoot();
					const path = await picker?.choose({ directory: false, root });
					if (!path) return { ok: true, configuration: inputConfiguration(), state: state() };
					if (generation !== startedGeneration || current !== active || active.revision !== startedRevision) return errorResult<{ configuration: ReturnType<typeof inputConfiguration>; state: WorkbenchState }>({ code: "DESKTOP_STALE", message: "The active document changed while choosing an input." });
					const selected = validatedPickedFile(path, [".json", ".csv"]);
					const localConfig = readConfiguration(root, "local");
					const localInputs = { ...(localConfig.inputs as Record<string, string>), [name]: selected };
					validateLocalConfiguration(root, { ...localConfig, inputs: localInputs });
					const revision = updateConfiguration(root, "local", expectedRevision, config => {
						config.inputs = localInputs;
					});
					void revision;
					const nextState = markSettingsChanged();
					return { ok: true, configuration: inputConfiguration(), state: nextState };
				} catch (error) {
					return errorResult<{ configuration: ReturnType<typeof inputConfiguration>; state: WorkbenchState }>({ code: "DESKTOP_CONFIG", message: error instanceof Error ? error.message.slice(0, 1000) : "Unable to save the input mapping." });
				}
			},
			async clearInputMapping({ name, scope, expectedRevision }: { name: string; scope: "session" | "local" | "project"; expectedRevision?: string }) {
				try {
					requireDeclaredInput(name);
					if (scope === "session") {
						const next = activeInputMappings.filter(mapping => mapping.slice(0, mapping.indexOf("=")) !== name);
						const changed = next.length !== activeInputMappings.length;
						const configured = await service.request.setInputSettings({ inputMappings: next, validation: activeValidation });
						if (!configured.ok) return errorResult<{ configuration: ReturnType<typeof inputConfiguration>; state: WorkbenchState }>(configured.error);
						return { ok: true, configuration: inputConfiguration(), state: configured.state };
					}
					if (!expectedRevision) throw new Error("Reload the input settings before clearing this mapping.");
					const root = requireRoot();
					const currentConfig = readConfiguration(root, scope);
					if (!Object.hasOwn(currentConfig.inputs as object, name)) return { ok: true, configuration: inputConfiguration(), state: state() };
					const inputs = { ...(currentConfig.inputs as Record<string, string>) };
					delete inputs[name];
					if (scope === "project") await validateProjectConfiguration(root, { ...currentConfig, inputs });
					else validateLocalConfiguration(root, { ...currentConfig, inputs });
					updateConfiguration(root, scope, expectedRevision, config => { config.inputs = inputs; });
					const nextState = markSettingsChanged();
					return { ok: true, configuration: inputConfiguration(), state: nextState };
				} catch (error) {
					return errorResult<{ configuration: ReturnType<typeof inputConfiguration>; state: WorkbenchState }>({ code: "DESKTOP_CONFIG", message: error instanceof Error ? error.message.slice(0, 1000) : "Unable to clear the input mapping." });
				}
			},
			async promoteInputMapping({ name, expectedLocalRevision, expectedProjectRevision }: { name: string; expectedLocalRevision: string; expectedProjectRevision: string }) {
				try {
					requireDeclaredInput(name);
					const root = requireRoot();
					if (readConfigurationRevision(root, "local") !== expectedLocalRevision) throw new Error("Local input settings changed; reload before promoting.");
					const local = readConfiguration(root, "local");
					const value = (local.inputs as Record<string, unknown>)[name];
					if (typeof value !== "string") throw new Error("Choose a local input mapping before promoting it.");
					const selected = resolve(root, value);
					const mapped = containedRelativeFile(root, selected);
					if (![".json", ".csv"].includes(extname(mapped))) throw new Error("Only contained JSON and CSV files can be promoted.");
					const projectConfig = readConfiguration(root, "project");
					const projectInputs = { ...(projectConfig.inputs as Record<string, string>), [name]: mapped };
					await validateProjectConfiguration(root, { ...projectConfig, inputs: projectInputs });
					updateConfiguration(root, "project", expectedProjectRevision, config => {
						config.inputs = projectInputs;
					});
					return { ok: true, configuration: inputConfiguration(), state: markSettingsChanged() };
				} catch (error) {
					return errorResult<{ configuration: ReturnType<typeof inputConfiguration>; state: WorkbenchState }>({ code: "DESKTOP_CONFIG", message: error instanceof Error ? error.message.slice(0, 1000) : "Unable to promote the input mapping." });
				}
			},
			async openMappedInput({ name }: { name: string }) {
				try {
					requireDeclaredInput(name);
					const root = requireRoot();
					const { document, sourceOverlay } = requireActive();
					const resolved = resolveDesktopInputs(root, document.text, activeInputMappings, activeValidation);
					const mapping = resolved.mappings.find(value => value.slice(0, value.indexOf("=")) === name);
					if (!mapping) throw new Error("Choose a mapping before opening this input.");
					const mappedPath = mapping.slice(mapping.indexOf("=") + 1);
					const dataFormat = extname(mappedPath).slice(1);
					if (dataFormat !== "csv" && dataFormat !== "json") throw new Error("Mapped input format is unsupported.");
					const binding: MappedInputBinding = { inputName: name, dataFormat, ownerPath: document.path };
					const contained = within(root, mappedPath);
					if (contained) {
						const opened = await service.request.openDocument({ path: contained });
						if (!opened.ok) return errorResult<{ document: OpenDocument; inputName?: string }>(opened.error);
						const session = tabs.get(realpathSync(contained));
						if (session) session.mappedInput = binding;
						return { ok: true, document: opened.document, inputName: name };
					}
					const candidate = resolve(mappedPath);
					if (lstatSync(candidate).isSymbolicLink() || !statSync(candidate).isFile() || realpathSync(candidate) !== candidate)
						throw new Error("Mapped external input must be a regular local file without symlinked path segments.");
					let external = [...externalTabs.values()].find(tab => tab.path === candidate && tab.externalIdentity?.inputName === name);
					if (!external) {
						external = readEntry(candidate);
						const publicUri = `openamx-external:${name}:${randomUUID()}`;
						external.kind = "external-data";
						external.externalIdentity = { publicUri, label: `External / Private · ${name}`, inputName: name, dataFormat };
						externalTabs.set(publicUri, external);
					}
					external.mappedInput = binding;
					current = external;
					refreshConflicts();
					invalidateStaleJobs();
					record();
					return { ok: true, document: publicDocument(external), inputName: name };
				} catch (error) {
					return errorResult<{ document: OpenDocument; inputName?: string }>({ code: "DESKTOP_INPUT", message: "Unable to open the mapped data file. Check the mapping, file type, and local file permissions." });
				}
			},
			async getReportSettings() {
				try { return { ok: true, settings: await reportSettingsSnapshot() }; }
				catch (error) { return errorResult<{ settings: ReportSettingsSnapshot }>(projectError(error instanceof Error ? error.message : "Unable to load report settings.")); }
			},
			async pickReportLogo() {
				try {
					const active = requireActive().document;
					const startedGeneration = generation;
					const startedRevision = active.revision;
					const root = requireRoot();
					const selected = await picker?.choose({ directory: false, root });
					if (!selected) return { ok: true, cancelled: true };
					if (generation !== startedGeneration || current !== active || active.revision !== startedRevision) return errorResult<{ cancelled: boolean; path?: string }>({ code: "DESKTOP_STALE", message: "The active document changed while choosing a logo." });
					const canonical = validatedPickedFile(selected, [".png", ".jpg"]);
					const path = containedRelativeFile(root, canonical);
					await validateReportSettings({ logo: path, logoAlt: "Selected report logo" }, root, active.path);
					if (generation !== startedGeneration || current !== active || active.revision !== startedRevision) return errorResult<{ cancelled: boolean; path?: string }>({ code: "DESKTOP_STALE", message: "The active document changed while validating the logo." });
					return { ok: true, cancelled: false, path };
				} catch (error) {
					return errorResult<{ cancelled: boolean; path?: string }>({ code: "AMX6001", message: error instanceof Error ? error.message.slice(0, 1000) : "Selected logo is invalid." });
				}
			},
			async pickReportStylesheet() {
				try {
					const active = requireActive().document;
					const startedGeneration = generation;
					const startedRevision = active.revision;
					const root = requireRoot();
					const selected = await picker?.choose({ directory: false, extension: ".css", root });
					if (!selected) return { ok: true, cancelled: true };
					if (generation !== startedGeneration || current !== active || active.revision !== startedRevision) return errorResult<{ cancelled: boolean; path?: string }>({ code: "DESKTOP_STALE", message: "The active document changed while choosing a stylesheet." });
					const canonical = validatedPickedFile(selected, [".css"]);
					const path = containedRelativeFile(root, canonical);
					await validateReportSettings({ stylesheet: path }, root, active.path);
					if (generation !== startedGeneration || current !== active || active.revision !== startedRevision) return errorResult<{ cancelled: boolean; path?: string }>({ code: "DESKTOP_STALE", message: "The active document changed while validating the stylesheet." });
					return { ok: true, cancelled: false, path };
				} catch (error) {
					return errorResult<{ cancelled: boolean; path?: string }>({ code: "AMX6001", message: error instanceof Error ? error.message.slice(0, 1000) : "Selected stylesheet is invalid." });
				}
			},
			async setProjectReportSettings({ values, expectedRevision }: { values: ReportSettingsValues; expectedRevision: string }) {
				try {
					const root = requireRoot();
					const startedGeneration = generation;
					const config = readConfiguration(root, "project");
					const report = config.report && typeof config.report === "object" && !Array.isArray(config.report) ? { ...(config.report as Record<string, unknown>) } : {};
					applyReportChanges(report, values);
					const candidateConfig = { ...config, ...(Object.keys(report).length ? { report } : {}) };
					if (!Object.keys(report).length) delete candidateConfig.report;
					await validateProjectConfiguration(root, candidateConfig);
					const active = current;
					if (active?.kind === "amx") {
						const frontmatter = parseFrontMatter(active.text);
						if (frontmatter.error) throw new Error("Current document has invalid YAML frontmatter.");
						const documentReport = frontmatter.metadata.report && typeof frontmatter.metadata.report === "object" ? frontmatter.metadata.report as Record<string, unknown> : {};
						await validateReportSettings({ ...report, ...documentReport }, root, active.path);
					}
					if (generation !== startedGeneration || projectRoot !== root) throw new Error("The active project changed while validating report settings.");
					updateConfiguration(root, "project", expectedRevision, configValue => {
						if (Object.keys(report).length) configValue.report = report;
						else delete configValue.report;
					});
					const nextState = markSettingsChanged();
					return { ok: true, settings: await reportSettingsSnapshot(), state: nextState };
				} catch (error) {
					return errorResult<{ settings: ReportSettingsSnapshot; state: WorkbenchState }>({ code: "DESKTOP_CONFIG", message: error instanceof Error ? error.message.slice(0, 1000) : "Unable to save project report settings." });
				}
			},
			async setDocumentReportSettings({ values, expectedRevision }: { values: ReportSettingsValues; expectedRevision: number }) {
				try {
					const active = requireActive().document;
					const root = requireRoot();
					const startedGeneration = generation;
					if (active.revision !== expectedRevision) throw new Error("The active document changed; reload its report settings before saving.");
					const nextText = updateReportFrontmatter(active.text, values);
					const frontmatter = parseFrontMatter(nextText);
					if (frontmatter.error) throw new Error("Updated report settings have invalid YAML frontmatter.");
					const report = frontmatter.metadata.report && typeof frontmatter.metadata.report === "object" && !Array.isArray(frontmatter.metadata.report) ? frontmatter.metadata.report as Record<string, unknown> : {};
					if (report.logo && !report.logoAlt) throw new Error("A current-document logo override requires its own logoAlt value.");
					const projectConfig = readConfiguration(root, "project");
					await validateProjectConfiguration(root, projectConfig);
					const projectReport = projectConfig.report && typeof projectConfig.report === "object" && !Array.isArray(projectConfig.report) ? projectConfig.report as Record<string, unknown> : {};
					await validateReportSettings(projectReport, root);
					await validateReportSettings(report, root, active.path);
					await validateReportSettings({ ...projectReport, ...report }, root, active.path);
					if (generation !== startedGeneration || current !== active || active.revision !== expectedRevision) throw new Error("The active document changed while validating report settings.");
					const updated = await service.request.updateBuffer({ path: active.path, text: nextText });
					if (!updated.ok) return errorResult<{ settings: ReportSettingsSnapshot; document: OpenDocument; state: WorkbenchState }>(updated.error);
					const nextState = markSettingsChanged();
					return { ok: true, settings: await reportSettingsSnapshot(), document: updated.document, state: nextState };
				} catch (error) {
					return errorResult<{ settings: ReportSettingsSnapshot; document: OpenDocument; state: WorkbenchState }>({ code: "AMX6001", message: error instanceof Error ? error.message.slice(0, 1000) : "Unable to save document report settings." });
				}
			},
			async setAutosave({ enabled, delayMs }: { enabled: boolean; delayMs: number }) {
				if (typeof enabled !== "boolean" || !Number.isSafeInteger(delayMs) || delayMs < 100 || delayMs > 10_000)
					return errorResult<{ enabled: boolean; delayMs: number }>(projectError("Autosave delay must be between 100 and 10000 milliseconds."));
				autosaveEnabled = enabled;
				autosaveDelayMs = delayMs;
				cancelAutosave();
				if (enabled) for (const tab of allDocuments()) scheduleAutosave(tab);
				return { ok: true, enabled: autosaveEnabled, delayMs: autosaveDelayMs };
			},
			async startJob(params: { operation: DesktopJobOperation; identity: ActiveDocumentRequestIdentity; selectionId?: string; graphSelectionId?: string; inputInspection?: { name: string; format: "json" | "csv"; text: string }; dataOutput?: { name: string; format: "json" | "csv" } }) {
				if (!params || typeof params !== "object" || Array.isArray(params))
					return errorResult<{ job: DesktopJobSnapshot }>(projectError("Job request is malformed."));
				const { operation, identity, selectionId, graphSelectionId, inputInspection, dataOutput } = params;
				if (operation === "transpile") {
					const expectedFields = ["graphSelectionId", "identity", "operation"];
					if (Object.keys(params).sort().join(",") !== expectedFields.join(","))
						return errorResult<{ job: DesktopJobSnapshot }>(projectError("TypeScript graph job request contains unsupported fields."));
					if (!identity || typeof identity !== "object" || Array.isArray(identity)
						|| Object.keys(identity).sort().join(",") !== "canonicalActiveUri,documentRevision,inputSettingsRevision,projectGeneration"
						|| typeof identity.canonicalActiveUri !== "string" || identity.canonicalActiveUri.length > 8192
						|| !Number.isSafeInteger(identity.projectGeneration) || !Number.isSafeInteger(identity.documentRevision)
						|| !Number.isSafeInteger(identity.inputSettingsRevision) || typeof graphSelectionId !== "string" || graphSelectionId.length > 64)
						return errorResult<{ job: DesktopJobSnapshot }>(projectError("TypeScript graph job identity is malformed."));
					const selection = graphSelectionId ? graphExportSelections.get(graphSelectionId) : undefined;
					if (!selection || selectionId || inputInspection || dataOutput)
						return errorResult<{ job: DesktopJobSnapshot }>(projectError("Choose a graph output directory before starting TypeScript export."));
					if (!sameRequestIdentity(identity, selection.identity) || !identityMatchesCurrent(identity)) {
						graphExportSelections.delete(selection.id);
						return errorResult<{ job: DesktopJobSnapshot }>({ code: "DESKTOP_STALE", message: "The active document changed after graph destination selection." });
					}
					graphExportSelections.delete(selection.id);
					return beginJob(operation, identity, undefined, undefined, undefined, undefined, selection);
				}
				if (graphSelectionId) return errorResult<{ job: DesktopJobSnapshot }>(projectError("A graph destination is valid only for a TypeScript graph job."));
				const exportExtension: ExportExtension | undefined = operation === "html" ? ".html" : operation === "pdf" ? ".pdf" : operation === "docx" ? ".docx"
					: operation === "export-data" && dataOutput ? `.${dataOutput.format}` as ".json" | ".csv" : undefined;
				if (exportExtension) {
					const selection = selectionId ? exportSelections.get(selectionId) : undefined;
					if (!selection || selection.extension !== exportExtension) return errorResult<{ job: DesktopJobSnapshot }>(projectError("Choose a native destination for this export first."));
					if (!sameRequestIdentity(identity, selection.identity) || !identityMatchesCurrent(identity)) {
						exportSelections.delete(selection.id);
						return errorResult<{ job: DesktopJobSnapshot }>({ code: "DESKTOP_STALE", message: "The active document changed after destination selection." });
					}
					exportSelections.delete(selection.id);
					return beginJob(operation, identity, selection.path, inputInspection, dataOutput, selection);
				}
				if (selectionId) return errorResult<{ job: DesktopJobSnapshot }>(projectError("A native destination is valid only for an export job."));
				return beginJob(operation, identity, undefined, inputInspection, dataOutput);
			},
			async openPreviewTarget(params: { targetId: string; previewToken: string; identity: ActiveDocumentRequestIdentity }) {
				try {
					if (!params || typeof params !== "object" || Array.isArray(params)
						|| Object.keys(params).sort().join(",") !== "identity,previewToken,targetId") {
						throw new Error("Preview navigation request is malformed.");
					}
					const { targetId, previewToken, identity } = params;
					if (!/^[a-f0-9]{32}$/.test(targetId) || !/^[a-f0-9]{64}$/.test(previewToken)
						|| !identity || typeof identity !== "object" || Array.isArray(identity)
						|| Object.keys(identity).sort().join(",") !== "canonicalActiveUri,documentRevision,inputSettingsRevision,projectGeneration"
						|| typeof identity.canonicalActiveUri !== "string") {
						throw new Error("Preview navigation request is malformed.");
					}
					const job = latestPreviewJobId === undefined ? undefined : jobs.get(latestPreviewJobId);
					if (!job || job.operation !== "preview" || job.status !== "succeeded"
						|| job.previewToken !== previewToken || !job.previewTargets
						|| !identityMatchesCurrent(identity) || !sameRequestIdentity(identity, job.identity) || !jobIsCurrent(job)) {
						if (job?.previewTargets && !jobIsCurrent(job)) clearPreviewTargets(job);
						throw new Error("Preview navigation request is stale.");
					}
					const mappedTarget = job.previewTargets.get(targetId);
					if (!mappedTarget) throw new Error("Preview navigation target is unknown.");
					const target = resolvePreviewNavigationTarget(mappedTarget, job.projectRoot, job.documentPath);
					if (target.kind === "amx") {
						const opened = await service.request.openDocument({ path: target.path });
						if (!opened.ok) throw new Error(opened.error.message);
						return { ok: true, opened: true, document: opened.document };
					}
					if (!picker?.confirmPreviewNavigation) throw new Error("Trusted preview navigation confirmation is unavailable.");
					const approved = await picker.confirmPreviewNavigation(target);
					if (!approved) return { ok: true, opened: false, cancelled: true };
					if (latestPreviewJobId !== job.identity.jobId || job.status !== "succeeded"
						|| job.previewToken !== previewToken || job.previewTargets?.get(targetId) !== mappedTarget
						|| !identityMatchesCurrent(identity) || !jobIsCurrent(job)) {
						if (job.previewTargets && !jobIsCurrent(job)) clearPreviewTargets(job);
						throw new Error("Preview navigation became stale before the confirmed action.");
					}
					const revalidated = resolvePreviewNavigationTarget(mappedTarget, job.projectRoot, job.documentPath);
					const opened = revalidated.kind === "external"
						? await picker.openExternal?.(revalidated.href)
						: await picker.openPath?.(revalidated.path);
					if (opened !== true) throw new Error("The confirmed preview target could not be opened.");
					return { ok: true, opened: true };
				} catch (error) {
					return errorResult<{ opened: boolean; cancelled?: boolean }>({
						code: "DESKTOP_PREVIEW_NAVIGATION",
						message: error instanceof Error ? error.message.slice(0, 1000) : "Preview navigation was rejected."
					});
				}
			},
			async invalidatePreviewTargets(params: { previewToken: string; identity: ActiveDocumentRequestIdentity }) {
				if (!params || typeof params !== "object" || Array.isArray(params)
					|| Object.keys(params).sort().join(",") !== "identity,previewToken"
					|| typeof params.previewToken !== "string"
					|| !params.identity || typeof params.identity !== "object" || Array.isArray(params.identity)
					|| Object.keys(params.identity).sort().join(",") !== "canonicalActiveUri,documentRevision,inputSettingsRevision,projectGeneration") {
					return errorResult<{ invalidated: boolean }>({ code: "DESKTOP_PREVIEW_NAVIGATION", message: "Preview invalidation request is malformed." });
				}
				const job = latestPreviewJobId === undefined ? undefined : jobs.get(latestPreviewJobId);
				if (job?.previewToken === params.previewToken && identityMatchesCurrent(params.identity)
					&& sameRequestIdentity(params.identity, job.identity)) clearPreviewTargets(job);
				return { ok: true, invalidated: true };
			},
			async getJob({ jobId }: { jobId: number }) {
				if (!Number.isSafeInteger(jobId) || jobId < 1) return errorResult<{ job: DesktopJobSnapshot }>(projectError("Invalid job identifier."));
				const job = jobs.get(jobId);
				if (!job) return errorResult<{ job: DesktopJobSnapshot }>(projectError("Job is no longer available."));
				if (job.status === "running" && (jobId !== latestJobId || !jobIsCurrent(job))) terminateJob(job, "superseded");
				return { ok: true, job: snapshotJob(job) };
			},
			async cancelJob({ jobId }: { jobId: number }) {
				if (!Number.isSafeInteger(jobId) || jobId < 1) return errorResult<{ job: DesktopJobSnapshot }>(projectError("Invalid job identifier."));
				const job = jobs.get(jobId);
				if (!job) return errorResult<{ job: DesktopJobSnapshot }>(projectError("Job is no longer available."));
				if (job.status === "running") terminateJob(job, "cancelled");
				return { ok: true, job: snapshotJob(job) };
			},
			async prepareTransition({ action }: { action: TransitionAction }) { return prepareTransition(action); },
			async confirmQuit() {
				try {
					refreshConflicts();
					if (!allDocuments().some(tab => tab.dirty || tab.conflict)) return { ok: true, ready: true };
					const started = generation;
					const action = await picker?.confirmTransition?.("quit") ?? "cancel";
					if (started !== generation) return { ok: true, ready: false };
					const prepared = prepareTransition(action);
					return prepared.ok ? { ok: true, ready: prepared.ready } : errorResult<{ ready: boolean }>(prepared.error);
				} catch (error) { return errorResult<{ ready: boolean }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async closeTab({ path, action }: { path: string; action: "save" | "discard" | "cancel" }) {
				const tab = findDocument(path);
				if (!tab || !["save", "discard", "cancel"].includes(action)) return errorResult<{ state: WorkbenchState }>(projectError("Invalid tab close request."));
				if (action === "cancel") return { ok: true, state: state() };
				if (tab.dirty || tab.conflict) {
					if (action === "save") {
						const saved = saveTab(tab);
						if (!saved.ok) return errorResult<{ state: WorkbenchState }>(saved.error);
					}
				}
				const key = publicPath(tab);
				cancelAutosave(key);
				if (tab.externalIdentity) externalTabs.delete(key);
				else tabs.delete(tab.path);
				if (current === tab) current = allDocuments()[0];
				generation++;
				invalidateStaleJobs();
				record();
				persistRecovery();
				return { ok: true, state: state() };
			},
			async reloadTab({ action }: { action: "discard" | "cancel" }) {
				try {
					const tab = requireCurrent();
					if (action === "cancel") return { ok: true, document: publicDocument(tab) };
					if (action !== "discard") throw new Error("Cannot reload this file.");
					if (tab.externalIdentity) {
						if (lstatSync(tab.path).isSymbolicLink() || !lstatSync(tab.path).isFile() || realpathSync(tab.path) !== tab.path) throw new Error("External input is no longer a regular local file.");
						const text = readFileSync(tab.path, "utf8");
						if (text.length > MAX_DATA_TEXT) throw new Error(`Document exceeds the ${MAX_DATA_TEXT}-character limit.`);
						tab.text = text;
						tab.diskHash = hash(text);
						tab.dirty = false;
						tab.conflict = false;
						tab.revision++;
						invalidateStaleJobs();
						return { ok: true, document: publicDocument(tab) };
					}
					if (!allowedFile(requireRoot(), tab.path)) throw new Error("Cannot reload this file.");
					const fresh = readEntry(tab.path);
					fresh.revision = tab.revision + 1;
					tabs.set(tab.path, fresh);
					current = fresh;
					if (fresh.kind === "css") markSettingsChanged();
					persistRecovery();
					return { ok: true, document: publicDocument(fresh) };
				} catch (error) { return errorResult<{ document: OpenDocument }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async listProjectFiles() {
				try {
					const root = requireRoot();
					const files: ProjectFile[] = [];
					const folders: string[] = [];
					function visit(directory: string) {
						for (const entry of readdirSync(directory, { withFileTypes: true })) {
							if (entry.name.startsWith(".") || IGNORED.has(entry.name)) continue;
							const candidate = join(directory, entry.name);
							if (entry.isSymbolicLink()) continue;
							if (entry.isDirectory()) {
								if (folders.length >= MAX_FOLDERS) throw new Error("Project exceeds the explorer folder limit.");
								folders.push(relative(root, candidate));
								visit(candidate);
							}
							else if (entry.isFile()) {
								const kind = documentKind(candidate);
								if (!kind) continue;
								if (files.length >= MAX_FILES) throw new Error("Project exceeds the explorer file limit.");
								files.push({ path: relative(root, candidate), kind });
							}
						}
					}
					visit(root);
					return {
						ok: true,
						files: files.sort((left, right) => left.path.localeCompare(right.path)),
						folders: folders.sort((left, right) => left.localeCompare(right))
					};
				} catch (error) {
					return errorResult<{ files: ProjectFile[]; folders: string[] }>(projectError(error instanceof Error ? error.message : String(error)));
				}
			},
			async getProjectGraph() {
				try {
					const root = requireRoot();
					const listing = await service.request.listProjectFiles();
					if (!listing.ok) {
						const inventoryLimit = /Project exceeds the explorer (?:file|folder) limit\./.test(listing.error.message);
						return errorResult<ProjectGraph>(inventoryLimit
							? { code: "DESKTOP_GRAPH_LIMIT", message: "Project inventory exceeds the graph file or folder limit." }
							: { code: listing.error.code, message: "Project inventory could not be enumerated safely." });
					}
					const sourceOverlay = new Map<string, string>();
					for (const tab of tabs.values()) {
						if (tab.kind === "amx") sourceOverlay.set(tab.path, tab.text);
					}
					return {
						ok: true,
						...buildProjectGraph({
							root,
							files: listing.files,
							sourceOverlay,
							inputMappings: activeInputMappings,
							isAllowedFile: file => allowedFile(root, file),
							readText: (file, limit) => {
								const metadata = statSync(file);
								if (metadata.size > limit * 4) throw new Error("Project text exceeds its safe read limit.");
								const text = readFileSync(file, "utf8");
								if (text.length > limit) throw new Error("Project text exceeds its safe read limit.");
								return text;
							}
						})
					};
				} catch (error) {
					const message = error instanceof Error && error.message === "Open a project before using project files."
						? "Open a project before requesting its graph."
						: "Unable to build the project graph safely.";
					return errorResult<ProjectGraph>(projectError(message));
				}
			},
			async getProjectGraphState() {
				try {
					const snapshot = readConfigurationSnapshot(requireRoot(), "project");
					const graph = snapshot.configuration.graph;
					if (graph !== undefined) validateProjectGraphState(graph);
					return { ok: true, graph, revision: snapshot.revision };
				} catch (error) {
					const root = projectRoot ?? "";
					const detail = error instanceof Error ? error.message : "Unable to load project graph settings.";
					const message = (root ? detail.replaceAll(root, "[project]") : detail).slice(0, 1000);
					return errorResult<{ graph?: ProjectGraphState; revision: string }>({ code: "DESKTOP_CONFIG", message });
				}
			},
			async setProjectGraphState({ graph, expectedRevision }: { graph: ProjectGraphState; expectedRevision: string }) {
				try {
					const root = requireRoot();
					validateProjectGraphState(graph);
					const revision = updateConfiguration(root, "project", expectedRevision, config => {
						config.graph = graph;
					});
					return { ok: true, graph, revision };
				} catch (error) {
					const root = projectRoot ?? "";
					const detail = error instanceof Error ? error.message : "Unable to save project graph settings.";
					const message = (root ? detail.replaceAll(root, "[project]") : detail).slice(0, 1000);
					return errorResult<{ graph: ProjectGraphState; revision: string }>({ code: "DESKTOP_CONFIG", message });
				}
			},
			async openProjectItem({ path, action }: { path: string; action: "open" | "reveal" }) {
				try {
					const root = requireRoot();
					if ((action !== "open" && action !== "reveal") || typeof path !== "string" || !path || path.length > 1024
						|| path.startsWith("/") || /^[A-Za-z]:/.test(path)
						|| path.split(/[\\/]/).some(part => !part || part === "." || part === ".." || part.startsWith(".") || IGNORED.has(part)))
						throw new Error("Project item path is invalid.");
					const listing = await service.request.listProjectFiles();
					if (!listing.ok) throw new Error(listing.error.message);
					const file = listing.files.find(item => item.path.replaceAll("\\", "/") === path);
					const folder = listing.folders.some(itemPath => itemPath.replaceAll("\\", "/") === path);
					if (!file && !folder) throw new Error("Project item is no longer listed.");
					if (action === "open" && (!file || !["html-output", "pdf-output", "docx-output"].includes(file.kind)))
						throw new Error("Only listed generated outputs can be opened externally.");
					const target = resolve(root, path);
					const canonical = within(root, target);
					if (!canonical || (file ? !allowedFile(root, target) : !allowedDirectory(root, target)))
						throw new Error("Project item is no longer a visible contained file or folder.");
					const opened = action === "open"
						? await picker?.openPath?.(canonical)
						: await picker?.revealPath?.(canonical);
					if (opened !== true) throw new Error(`Native ${action} is unavailable on this host.`);
					return { ok: true, opened: true };
				} catch (error) {
					return errorResult<{ opened: boolean }>({ code: "DESKTOP_PROJECT_ITEM", message: error instanceof Error ? error.message.slice(0, 1000) : "Project item action was rejected." });
				}
			},
			async createProjectFile({ path, kind }: { path: string; kind: "amx" | "csv" | "json" | "css" }) {
				try {
					const root = requireRoot();
					const target = createTarget(root, path);
					if (documentKind(target) !== kind) throw new Error("Project file extension does not match its requested kind.");
					const text = kind === "amx" ? "# New Document\n\n```amx\n\n```\n" : kind === "csv" || kind === "css" ? "\n" : "{}\n";
					writeNewFile(target, text);
					const document = readEntry(target);
					current = document;
					tabs.set(target, document);
					generation++;
					invalidateStaleJobs();
					record();
					return { ok: true, document, state: state() };
				} catch (error) { return errorResult<{ document: OpenDocument; state: WorkbenchState }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async createProjectFolder({ path }: { path: string }) {
				try {
					const target = createTarget(requireRoot(), path);
					mkdirSync(target, { recursive: false, mode: 0o700 });
					return { ok: true, state: state() };
				} catch (error) { return errorResult<{ state: WorkbenchState }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async duplicateProjectFile({ source, destination }: { source: string; destination: string }) {
				try {
					const root = requireRoot();
					const original = within(root, source);
					if (!original || !allowedFile(root, original) || !["amx", "csv", "json", "css"].includes(documentKind(original) ?? "")) throw new Error("Only contained editable project files can be duplicated.");
					const target = createTarget(root, destination);
					if (extname(target) !== extname(original)) throw new Error("Duplicate destination must retain the source extension.");
					refreshConflicts();
					const sourceTab = tabs.get(original);
					const text = readFileSync(original, "utf8");
					if (sourceTab?.conflict || (sourceTab && hash(text) !== sourceTab.diskHash)) throw new Error("The source changed on disk; resolve its conflict before duplicating it.");
					if (sourceTab?.dirty) throw new Error("Save or resolve the open file before duplicating it.");
					if (text.length > documentTextLimit(original)) throw new Error(`Document exceeds the ${documentTextLimit(original)}-character limit.`);
					if (documentKind(original) === "amx" && dirname(target) !== dirname(original) && amxImportPaths(text).length)
						throw new Error("An AMX file with relative imports can only be duplicated in its current folder.");
					writeNewFile(target, text);
					const document = readEntry(target);
					current = document;
					tabs.set(target, document);
					generation++;
					invalidateStaleJobs();
					record();
					return { ok: true, document, state: state() };
				} catch (error) { return errorResult<{ document: OpenDocument; state: WorkbenchState }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async moveProjectFile({ source, destination }: { source: string; destination: string }) {
				const temporaryFiles: string[] = [];
				const backups: Array<{ path: string; backup: string; installed: boolean }> = [];
				let destinationPath = "";
				let destinationInstalled = false;
				try {
					const root = requireRoot();
					const sourceCandidate = resolve(root, source);
					if (!within(root, sourceCandidate) || !allowedFile(root, sourceCandidate)) throw new Error("Only visible contained project files can be moved.");
					const sourcePath = realpathSync(sourceCandidate);
					const kind = documentKind(sourcePath)!;
					if (!["amx", "csv", "json", "css"].includes(kind)) throw new Error("Only editable project files can be moved.");
					destinationPath = createTarget(root, destination);
					if (extname(destinationPath) !== extname(sourcePath)) throw new Error("Move destination must retain the source extension.");
					refreshConflicts();
					const sourceTab = tabs.get(sourcePath);
					const sourceBytes = readFileSync(sourcePath);
					const sourceDiskHash = createHash("sha256").update(sourceBytes).digest("hex");
					if (sourceTab?.conflict || (sourceTab && hash(sourceBytes.toString("utf8")) !== sourceTab.diskHash)) {
						return errorResult<{ state: WorkbenchState }>({ code: "DESKTOP_CONFLICT", message: "The file changed on disk; resolve its conflict before moving it." });
					}
					if (sourceTab?.dirty) throw new Error("Save or resolve the open file before moving it.");
					let movedText = sourceTab?.text ?? sourceBytes.toString("utf8");
					if (kind === "amx" && movedText.length > MAX_TEXT) throw new Error(`Document exceeds the ${MAX_TEXT}-character limit.`);

					const updates = new Map<string, { text: string; diskHash: string; mode: number; tab?: SessionDocument }>();
					if (kind === "amx") {
						const moduleFiles: string[] = [];
						const visit = (directory: string) => {
							for (const entry of readdirSync(directory, { withFileTypes: true })) {
								if (entry.name.startsWith(".") || IGNORED.has(entry.name) || entry.isSymbolicLink()) continue;
								const candidate = join(directory, entry.name);
								if (entry.isDirectory()) visit(candidate);
								else if (entry.isFile() && extname(candidate) === ".amx") moduleFiles.push(candidate);
							}
						};
						visit(root);
						if (moduleFiles.length > MAX_FILES) throw new Error("Project exceeds the AMX module scan limit.");
						const offsetAt = (text: string, line: number, column: number) => {
							if (!Number.isSafeInteger(line) || line < 1 || !Number.isSafeInteger(column) || column < 1) throw new Error("An import has no usable source location.");
							let offset = 0;
							for (let currentLine = 1; currentLine < line; currentLine++) {
								const newline = text.indexOf("\n", offset);
								if (newline < 0) throw new Error("An import source location is outside its document.");
								offset = newline + 1;
							}
							return offset + column - 1;
						};
						const relativeImport = (importer: string, target: string) => {
							let value = relative(dirname(importer), target).split(sep).join("/");
							if (!value.startsWith(".")) value = `./${value}`;
							if (!value.endsWith(".amx") || /[\"\0\r\n]/.test(value)) throw new Error("The move would require an unsupported AMX import path.");
							return value;
						};
						for (const importer of moduleFiles) {
							const tab = tabs.get(importer);
							const diskText = readFileSync(importer, "utf8");
							const text = importer === sourcePath ? movedText : tab?.text ?? diskText;
							if (text.length > MAX_TEXT) throw new Error(`AMX document exceeds the ${MAX_TEXT}-character move limit.`);
							const parsed = parseDocumentText(text);
							const replacements: Array<{ offset: number; oldPath: string; newPath: string }> = [];
							for (const node of parsed.nodes) {
								if (node.type !== "executableCodeBlock") continue;
								for (const statement of node.statements) {
									if (statement.type !== "importDeclaration") continue;
									const candidate = resolve(dirname(importer), statement.path);
									if (importer === sourcePath) {
										if (!existsSync(candidate) || !allowedFile(root, candidate)) throw new Error(`Cannot safely move a module with missing, outside, or symlinked import '${statement.path}'.`);
										const imported = realpathSync(candidate);
										const nextTarget = imported === sourcePath ? destinationPath : imported;
										const nextPath = relativeImport(destinationPath, nextTarget);
										if (nextPath !== statement.path) {
											if (!statement.pathSource) throw new Error("Cannot safely rewrite an import without a source location.");
											replacements.push({ offset: offsetAt(text, statement.pathSource.line, statement.pathSource.column), oldPath: statement.path, newPath: nextPath });
										}
									} else {
										if (!existsSync(candidate)) continue;
										if (realpathSync(candidate) !== sourcePath) continue;
										if (!allowedFile(root, candidate)) throw new Error("Cannot rewrite a dependent import that resolves through a symlink.");
										const nextPath = relativeImport(importer, destinationPath);
										if (!statement.pathSource) throw new Error("Cannot safely rewrite an import without a source location.");
										replacements.push({ offset: offsetAt(text, statement.pathSource.line, statement.pathSource.column), oldPath: statement.path, newPath: nextPath });
									}
								}
							}
							replacements.sort((left, right) => right.offset - left.offset);
							let updatedText = text;
							for (const replacement of replacements) {
								if (updatedText.slice(replacement.offset, replacement.offset + replacement.oldPath.length) !== replacement.oldPath)
									throw new Error("An import changed while its source location was being prepared.");
								updatedText = updatedText.slice(0, replacement.offset) + replacement.newPath + updatedText.slice(replacement.offset + replacement.oldPath.length);
							}
							if (importer === sourcePath) movedText = updatedText;
							else if (updatedText !== text) {
								if (tab?.dirty) throw new Error(`Save or resolve ${relative(root, importer)} before moving the imported file.`);
								if (tab?.conflict || (tab && hash(diskText) !== tab.diskHash)) {
										return errorResult<{ state: WorkbenchState }>({ code: "DESKTOP_CONFLICT", message: `A dependent AMX file changed on disk; resolve its conflict before moving ${relative(root, sourcePath)}.` });
								}
								updates.set(importer, { text: updatedText, diskHash: hash(diskText), mode: statSync(importer).mode & 0o777, tab });
							}
						}
					}

					const sourceContents = sourceTab ? Buffer.from(movedText, "utf8") : kind === "amx" ? Buffer.from(movedText, "utf8") : sourceBytes;
					const sourceMode = statSync(sourcePath).mode & 0o777;
					const stage = (path: string, contents: Buffer, mode: number) => {
						const temporary = join(dirname(path), `.${basename(path)}.${randomUUID()}.tmp`);
						const handle = openSync(temporary, "wx", mode);
						temporaryFiles.push(temporary);
						try { fchmodSync(handle, mode); writeFileSync(handle, contents); fsyncSync(handle); }
						finally { closeSync(handle); }
						return temporary;
					};
					if (existsSync(destinationPath)) throw new Error("Move destination already exists.");
					const destinationTemporary = stage(destinationPath, sourceContents, sourceMode);
					const updateTemporaries = [...updates].map(([path, update]) => ({ path, update, temporary: stage(path, Buffer.from(update.text, "utf8"), update.mode) }));
					if (!allowedFile(root, sourcePath) || createHash("sha256").update(readFileSync(sourcePath)).digest("hex") !== sourceDiskHash)
						return errorResult<{ state: WorkbenchState }>({ code: "DESKTOP_CONFLICT", message: "The source changed during move preparation; no files were changed." });
					for (const [path, update] of updates) {
						if (!allowedFile(root, path) || hash(readFileSync(path, "utf8")) !== update.diskHash)
							return errorResult<{ state: WorkbenchState }>({ code: "DESKTOP_CONFLICT", message: "A dependent AMX file changed during move preparation; no files were changed." });
					}
					if (existsSync(destinationPath)) throw new Error("Move destination already exists.");
					try {
						renameSync(destinationTemporary, destinationPath);
						destinationInstalled = true;
						for (const { path, update, temporary } of updateTemporaries) {
							if (!allowedFile(root, path) || hash(readFileSync(path, "utf8")) !== update.diskHash)
								throw new Error("A dependent AMX file changed during commit.");
							const backup = join(dirname(path), `.${basename(path)}.${randomUUID()}.bak`);
							renameSync(path, backup);
							const item = { path, backup, installed: false };
							backups.push(item);
							renameSync(temporary, path);
							item.installed = true;
						}
						if (createHash("sha256").update(readFileSync(sourcePath)).digest("hex") !== sourceDiskHash)
							throw new Error("The source changed during commit.");
						unlinkSync(sourcePath);
					} catch (error) {
						const rollbackErrors: string[] = [];
						for (const item of [...backups].reverse()) {
							try {
								if (item.installed && existsSync(item.path)) unlinkSync(item.path);
								if (existsSync(item.backup)) renameSync(item.backup, item.path);
							} catch { rollbackErrors.push(relative(root, item.path)); }
						}
						if (destinationInstalled) {
							try { unlinkSync(destinationPath); } catch { rollbackErrors.push(relative(root, destinationPath)); }
						}
						if (rollbackErrors.length) throw new Error(`Move failed and rollback needs attention for: ${rollbackErrors.join(", ")}.`);
						throw error;
					}
					for (const item of backups) { try { unlinkSync(item.backup); } catch {} }
					cancelAutosave(sourcePath);
					tabs.delete(sourcePath);
					if (sourceTab) {
						sourceTab.path = destinationPath;
						sourceTab.text = movedText;
						sourceTab.diskHash = hash(movedText);
						sourceTab.dirty = false;
						sourceTab.conflict = false;
						sourceTab.revision++;
						tabs.set(destinationPath, sourceTab);
					}
					for (const [path, update] of updates) {
						cancelAutosave(path);
						if (update.tab) {
							update.tab.text = update.text;
							update.tab.diskHash = hash(update.text);
							update.tab.dirty = false;
							update.tab.conflict = false;
							update.tab.revision++;
						}
					}
					generation++;
					invalidateStaleJobs();
					record();
					persistRecovery();
					return { ok: true, state: state() };
				} catch (error) {
					return errorResult<{ state: WorkbenchState }>(projectError(error instanceof Error ? error.message : String(error)));
				} finally {
					for (const temporary of temporaryFiles) { try { if (existsSync(temporary)) unlinkSync(temporary); } catch {} }
				}
			},
			async deleteProjectFile({ path, confirmOutboundImports = false }: { path: string; confirmOutboundImports?: boolean }) {
				try {
					const root = requireRoot();
					const sourceCandidate = resolve(root, path);
					const source = within(root, sourceCandidate);
					if (!source || !allowedFile(root, source) || !["amx", "csv", "json", "css"].includes(documentKind(source) ?? ""))
						throw new Error("Only visible editable project files can be moved to Trash.");
					refreshConflicts();
					const sourceTab = tabs.get(source);
					const sourceText = readFileSync(source, "utf8");
					if (sourceTab?.conflict || (sourceTab && hash(sourceText) !== sourceTab.diskHash))
						return errorResult<{ state: WorkbenchState }>({ code: "DESKTOP_CONFLICT", message: "The file changed on disk; resolve its conflict before moving it to Trash." });
					if (sourceTab?.dirty) throw new Error("Save or resolve the open file before moving it to Trash.");

					const startedGeneration = generation;
					const listing = await service.request.listProjectFiles();
					if (!listing.ok) throw new Error(listing.error.message);
					const inbound: string[] = [];
					const outbound = documentKind(source) === "amx" ? amxImportPaths(sourceText) : [];
					const snapshots = new Map<string, string>();
					if (documentKind(source) === "amx") {
						for (const file of listing.files.filter(item => item.kind === "amx")) {
							const importerCandidate = resolve(root, file.path);
							if (!allowedFile(root, importerCandidate)) continue;
							const importer = realpathSync(importerCandidate);
							const diskText = readFileSync(importer, "utf8");
							snapshots.set(importer, hash(diskText));
							const importerTab = tabs.get(importer);
							const text = importer === source ? sourceText : importerTab?.text ?? diskText;
							for (const importPath of amxImportPaths(text)) {
								if (importer === source) continue;
								const importedCandidate = resolve(dirname(importer), importPath);
								if (!existsSync(importedCandidate)) continue;
								if (realpathSync(importedCandidate) !== source) continue;
								if (!allowedFile(root, importedCandidate)) throw new Error("Cannot safely trash a module referenced through a symlink.");
								if (importerTab?.conflict || (importerTab && hash(diskText) !== importerTab.diskHash))
									return errorResult<{ state: WorkbenchState }>({ code: "DESKTOP_CONFLICT", message: `An importing AMX file changed on disk; resolve its conflict before trashing ${relative(root, source)}.` });
								if (importerTab?.dirty) throw new Error(`Save or resolve ${relative(root, importer)} before trashing the imported file.`);
								inbound.push(relative(root, importer));
							}
						}
					}
					if (inbound.length) return errorResult<{ state: WorkbenchState }>({
						code: "DESKTOP_IMPORT_DEPENDENCY",
						message: `Cannot move ${relative(root, source)} to Trash because it is imported by: ${inbound.sort().join(", ")}.`
					});
					if (outbound.length && confirmOutboundImports !== true) return errorResult<{ state: WorkbenchState }>({
						code: "DESKTOP_CONFIRMATION_REQUIRED",
						message: `${relative(root, source)} imports ${outbound.join(", ")}. Move it to Trash anyway? This may affect documents that depend on it.`
					});
					if (generation !== startedGeneration || !allowedFile(root, source) || hash(readFileSync(source, "utf8")) !== hash(sourceText))
						return errorResult<{ state: WorkbenchState }>({ code: "DESKTOP_CONFLICT", message: "The project changed during delete preflight; no files were changed." });
					for (const [file, expectedHash] of snapshots) {
						if (!allowedFile(root, file) || hash(readFileSync(file, "utf8")) !== expectedHash)
							return errorResult<{ state: WorkbenchState }>({ code: "DESKTOP_CONFLICT", message: "An AMX file changed during delete preflight; no files were changed." });
					}

					const id = randomUUID();
					const directory = join(ensureTrashRoot(root), id);
					mkdirSync(directory, { mode: 0o700 });
					const metadata = join(directory, "metadata.json");
					const payload = join(directory, "payload");
					try {
						writeFileSync(metadata, JSON.stringify({ path: relative(root, source), deletedAt: Date.now() }), { encoding: "utf8", mode: 0o600, flag: "wx" });
						if (generation !== startedGeneration || !allowedFile(root, source) || hash(readFileSync(source, "utf8")) !== hash(sourceText))
							throw new Error("The source changed during Trash commit; no files were changed.");
						renameSync(source, payload);
					} catch (error) { rmSync(directory, { recursive: true, force: true }); throw error; }
					cancelAutosave(source);
					tabs.delete(source);
					if (current?.path === source) current = tabs.values().next().value;
					generation++;
					invalidateStaleJobs();
					record();
					return { ok: true, state: state() };
				} catch (error) { return errorResult<{ state: WorkbenchState }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async renameProjectItem({ path, name }: { path: string; name: string }) {
				try {
					const root = requireRoot();
					const item = projectItemForPath(root, path);
					if (typeof name !== "string" || name.length > 255 || name.includes("/") || name.includes("\\") || /[\u0000-\u001f\u007f]/u.test(name))
						throw new Error("Rename requires a bounded basename only.");
					normalizedProjectItemPath(name);
					if (item.itemType === "file" && extname(name) !== extname(item.absolutePath))
						throw new Error("A file rename must preserve its extension.");
					if (basename(item.absolutePath) === name) return { ok: true, state: state() };
					const targetPath = join(dirname(item.absolutePath), name);
					const targetRelativePath = relative(root, targetPath).split(sep).join("/");
					return await transferProjectItems("move", [{
						sourcePath: item.absolutePath,
						sourceRelativePath: item.path,
						targetPath,
						targetRelativePath,
						itemType: item.itemType
					}]);
				} catch (error) { return errorResult(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async copyProjectItems({ paths, destinationFolder }: { paths: string[]; destinationFolder: string }) {
				try { return await transferProjectItems("copy", makeProjectItemTransferPlans(paths, destinationFolder)); }
				catch (error) { return errorResult(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async moveProjectItems({ paths, destinationFolder }: { paths: string[]; destinationFolder: string }) {
				try { return await transferProjectItems("move", makeProjectItemTransferPlans(paths, destinationFolder)); }
				catch (error) { return errorResult(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async trashProjectItems({ paths, confirmOutboundImports = false }: { paths: string[]; confirmOutboundImports?: boolean }) {
				return trashProjectItems(paths, confirmOutboundImports === true);
			},
			async listTrash() {
				try {
					const root = trashRoot();
					if (!existsSync(root)) return { ok: true, items: [] };
					if (lstatSync(root).isSymbolicLink()) throw new Error("Trash directory is invalid.");
					const items = readdirSync(root, { withFileTypes: true }).flatMap(entry => {
						if (!entry.isDirectory() || entry.isSymbolicLink()) return [];
						try { const item = trashItem(entry.name); return [{ id: item.id, path: item.path, itemType: item.itemType, kind: item.kind }]; }
						catch { return []; }
					});
					return { ok: true, items: items.sort((left, right) => left.path.localeCompare(right.path)) };
				} catch (error) { return errorResult<{ items: import("../shared/rpc").TrashItem[] }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async restoreTrash({ id }: { id: string }) {
				try {
					const item = trashItem(id);
					const root = requireRoot();
					const destination = resolve(root, item.path);
					if (pathEntryExists(destination) || !allowedDirectory(root, dirname(destination)))
						throw new ProjectItemOperationFailure("DESKTOP_ITEM_COLLISION", "Restore destination is unavailable or collides with an existing project item.");
					const payload = lstatSync(item.payloadPath);
					if (payload.isSymbolicLink() || (item.itemType === "file" && !payload.isFile()) || (item.itemType === "folder" && !payload.isDirectory()))
						throw new Error("Trash payload does not match its recorded item type.");
					renameSync(item.payloadPath, destination);
					try { rmSync(item.directory, { recursive: true, force: false }); }
					catch (error) {
						try {
							if (!pathEntryExists(item.directory)) mkdirSync(item.directory, { mode: 0o700 });
							if (!pathEntryExists(item.metadataPath))
								writeFileSync(item.metadataPath, item.metadataContents, { encoding: "utf8", mode: 0o600, flag: "wx" });
							renameSync(destination, item.payloadPath);
						} catch { throw new ProjectItemOperationFailure("DESKTOP_ROLLBACK_FAILED", "Restore failed and rollback could not return the item and metadata to Trash."); }
						throw error;
					}
					generation++;
					invalidateStaleJobs();
					record();
					persistRecovery();
					return { ok: true, state: state() };
				} catch (error) {
					if (error instanceof ProjectItemOperationFailure) return errorResult({ code: error.code, message: error.message });
					return errorResult<{ state: WorkbenchState }>(projectError(error instanceof Error ? error.message : String(error)));
				}
			},
			async emptyTrash() {
				try {
					const root = trashRoot();
					if (existsSync(root)) {
						if (lstatSync(root).isSymbolicLink()) throw new Error("Trash directory is invalid.");
						rmSync(root, { recursive: true, force: true });
					}
					return { ok: true, state: state() };
				} catch (error) { return errorResult<{ state: WorkbenchState }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async readDocument() {
				try { return { ok: true, document: publicDocument(requireCurrent()) }; }
				catch (error) { return errorResult<{ document: OpenDocument }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async updateBuffer({ text, path, sequence }: { text: string; path?: string; sequence?: number }) {
				try {
					const document = path ? findDocument(path) : requireCurrent();
					if (!document) return errorResult<{ document: OpenDocument }>(projectError("Tab is no longer open."));
					const limit = documentTextLimit(document.path);
					if (typeof text !== "string" || text.length > limit) return errorResult<{ document: OpenDocument }>(projectError(`Document exceeds the ${limit}-character limit.`));
					const key = publicPath(document);
					if (sequence !== undefined) {
						if (!Number.isSafeInteger(sequence) || sequence < 1 || sequence <= (editSequences.get(key) ?? 0))
							return errorResult<{ document: OpenDocument }>(projectError("Superseded edit request."));
						editSequences.set(key, sequence);
					}
					document.text = text;
					document.dirty = hash(text) !== document.diskHash;
					document.revision++;
					if (document.kind === "css") inputSettingsRevision++;
					invalidateStaleJobs();
					scheduleAutosave(document);
					persistRecovery();
					return { ok: true, document: publicDocument(document) };
				} catch (error) { return errorResult<{ document: OpenDocument }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async saveDocument() {
				try { return saveTab(requireCurrent()); }
				catch (error) { return errorResult<{ document: OpenDocument }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async formatBuffer() {
				try {
					const document = requireCurrent();
					if (document.kind !== "amx") return errorResult<{ text: string }>({ code: "DESKTOP_FILE_KIND", message: "Canonical AMX formatting is available only for .amx documents." });
					return { ok: true, text: formatAmxDocument(document.text) };
				}
				catch (error) { return errorResult<{ text: string }>(projectError(error instanceof Error ? error.message : String(error))); }
			},
			async analyzeBuffer({ path: requestedPath, revision: requestedRevision, cursorOffset }: { path?: string; revision?: number; cursorOffset?: number } = {}) {
				try {
					const { document, sourceOverlay } = requireActive();
					if ((requestedPath !== undefined && requestedPath !== publicPath(document))
						|| (requestedRevision !== undefined && requestedRevision !== document.revision)) {
						return errorResult<{ analysis: TextAnalysis }>(projectError("Editor analysis request is stale."));
					}
					if (document.kind !== "amx") return { ok: true, analysis: { diagnostics: [], completions: [] } };
					const entryPath = realpathSync(document.path);
					const importRoot = requireRoot();
					const resolveEditorModule = (_fromFile: string, targetPath: string, importNode: import("../../../src/ast/types").ImportDeclarationNode) => {
						if (!allowedFile(importRoot, targetPath)) {
						throw new AmxError({ code: "AMX5001", message: `Module '${importNode.path}' is unavailable or outside the project`, file: document.path, line: importNode.pathSource?.line, column: importNode.pathSource?.column });
						}
						const canonical = realpathSync(targetPath);
						return { file: canonical, text: sourceOverlay.get(canonical) ?? readFileSync(canonical, "utf8") };
					};
					let moduleAnalysis: ReturnType<typeof analyzeEditorModules> | undefined;
					let analysisError: unknown;
					try { moduleAnalysis = analyzeEditorModules(document.text, entryPath, resolveEditorModule, importRoot); }
					catch (error) { analysisError = error; }
					let parsedDocument = moduleAnalysis?.document;
					if (!parsedDocument) {
						try { parsedDocument = parseDocumentText(document.text); }
						catch { /* Incomplete syntax has no parser-proven token ranges. */ }
					}
					const offset = Number.isSafeInteger(cursorOffset) ? Math.max(0, Math.min(document.text.length, cursorOffset!)) : document.text.length;
					let completions: string[] = [];
					let signatureHelp: NonNullable<TextAnalysis["signatureHelp"]> | undefined;
					let actions: NonNullable<TextAnalysis["actions"]> = [];
					if (cursorOffset !== undefined) {
						const prepared = prepareEditorCompletion(document.text, offset);
						if (prepared) {
							let completionAnalysis = prepared.text === document.text ? moduleAnalysis : undefined;
							try {
								completionAnalysis ??= analyzeEditorModules(prepared.text, entryPath, resolveEditorModule, importRoot);
								completions = editorCompletionFacts(prepared.text, offset, prepared.document, completionAnalysis, document.text)
									.map(item => item.label).slice(0, 200);
							} catch { /* Withhold candidates when the reachable source graph is invalid or ambiguous. */ }
							const signatureFact = editorSignatureHelpFacts(document.text, prepared.document, offset, completionAnalysis);
							if (signatureFact) {
								const signatures = signatureFact.overloads?.length ? signatureFact.overloads : [signatureFact];
								signatureHelp = {
									signatures: signatures.map(({ label, parameters }) => ({ label, parameters })),
									activeSignature: 0,
									activeParameter: signatureFact.activeParameter
								};
							}
						}
					}
					if (analysisError instanceof AmxError && analysisError.file === document.path && analysisError.line && analysisError.column) {
						const from = sourceOffset(document.text, { line: analysisError.line, column: analysisError.column });
						if (from !== undefined) {
							try {
								actions = editorCodeActionFacts(document.text, parseDocumentText(document.text), [{
									code: analysisError.code, message: analysisError.message, from, to: from + 1
								}]).map(action => ({ ...action, revision: document.revision })).slice(0, 20);
							} catch { actions = []; }
						}
					}
					const result: TextAnalysis = {
						diagnostics: analysisError ? diagnostics(analysisError, document.path) : [],
						completions,
						signatureHelp,
						highlights: parsedDocument ? editorHighlightFacts(document.text, parsedDocument).slice(0, 20_000) : [],
						folding: parsedDocument ? editorFoldingFacts(document.text, parsedDocument).slice(0, 1_000) : [],
						inlayHints: parsedDocument && moduleAnalysis ? editorInlayHintFacts(document.text, parsedDocument, moduleAnalysis).slice(0, 2_000) : [],
						symbols: moduleAnalysis ? editorSymbolFacts(document.text, entryPath, moduleAnalysis.document, moduleAnalysis,
							new Map([...(moduleAnalysis.modules ?? new Map()).keys()].map(file => [file, sourceOverlay.get(file) ?? readFileSync(file, "utf8")])))
							.slice(0, 20_000) : [],
						actions
					};
					return { ok: true, analysis: result };
				} catch (error) {
					return { ok: true, analysis: { diagnostics: diagnostics(error, current?.path), completions: [], highlights: [] } };
				}
			},
			async workspaceSymbols({ query, projectGeneration, requestId }: { query: string; projectGeneration: number; requestId: number }) {
				try {
					if (typeof query !== "string" || query.length > 256
						|| !Number.isSafeInteger(projectGeneration) || !Number.isSafeInteger(requestId) || requestId < 0
						|| projectGeneration !== generation) {
						return errorResult<{ query: string; projectGeneration: number; requestId: number; symbols: import("../shared/rpc").DesktopWorkspaceSymbol[] }>(projectError("Workspace symbol request is stale or invalid."));
					}
					const root = requireRoot();
					const listing = await service.request.listProjectFiles();
					if (!listing.ok) throw new Error(listing.error.message);
					const startedGeneration = generation;
					const sources: Array<{ file: string; text: string }> = [];
					let totalBytes = 0;
					for (const file of listing.files) {
						if (file.kind !== "amx") continue;
						const candidate = resolve(root, file.path);
						if (!allowedFile(root, candidate)) continue;
					try {
						const canonical = realpathSync(candidate);
						const tab = tabs.get(canonical);
						if (!tab && statSync(canonical).size > MAX_WORKSPACE_SYMBOL_FILE_BYTES) continue;
						const text = tab?.text ?? readFileSync(canonical, "utf8");
						if (text.length > MAX_TEXT) continue;
						const bytes = Buffer.byteLength(text, "utf8");
						if (totalBytes + bytes > MAX_WORKSPACE_SYMBOL_TOTAL_BYTES) break;
						totalBytes += bytes;
						sources.push({ file: canonical, text });
					} catch { continue; }
					}
					if (startedGeneration !== generation || projectGeneration !== generation) {
						return errorResult<{ query: string; projectGeneration: number; requestId: number; symbols: import("../shared/rpc").DesktopWorkspaceSymbol[] }>(projectError("Workspace changed while symbols were being searched."));
					}
					return {
						ok: true,
						query,
						projectGeneration,
						requestId,
						symbols: editorWorkspaceSymbolFacts(sources, query)
					};
				} catch (error) {
					return errorResult<{ query: string; projectGeneration: number; requestId: number; symbols: import("../shared/rpc").DesktopWorkspaceSymbol[] }>(projectError(error instanceof Error ? error.message : String(error)));
				}
			},
			async renameSymbol({ offset, newName, expectedRevision }: { offset: number; newName: string; expectedRevision: number }) {
				const temporaryFiles: string[] = [];
				const backups: Array<{ path: string; backup: string; installed: boolean }> = [];
				try {
					const { document, sourceOverlay } = requireActive();
					if (document.kind !== "amx") throw new Error("Symbol rename is available only for AMX documents.");
					if (document.revision !== expectedRevision) throw new Error("The active document changed; refresh analysis before renaming.");
					if (!Number.isSafeInteger(offset) || offset < 0 || offset >= document.text.length || !isSafeRenameIdentifier(newName))
						throw new Error("The rename request is invalid.");
					const root = requireRoot();
					const entryPath = realpathSync(document.path);
					const resolveEditorModule = (_fromFile: string, targetPath: string, importNode: import("../../../src/ast/types").ImportDeclarationNode) => {
						if (!allowedFile(root, targetPath)) throw new AmxError({ code: "AMX5001", message: `Module '${importNode.path}' is unavailable or outside the project`, file: document.path, line: importNode.pathSource?.line, column: importNode.pathSource?.column });
						const canonical = realpathSync(targetPath);
						return { file: canonical, text: sourceOverlay.get(canonical) ?? readFileSync(canonical, "utf8") };
					};
					const analysis = analyzeEditorModules(document.text, entryPath, resolveEditorModule, root);
					const moduleSources = new Map([...(analysis.modules ?? new Map()).keys()].map(file => [file, sourceOverlay.get(file) ?? readFileSync(file, "utf8")]));
					const facts = editorSymbolFacts(document.text, entryPath, analysis.document, analysis, moduleSources);
					const plan = editorRenameFact(facts, entryPath, offset);
					if (!plan) throw new Error("No unambiguous symbol is available at this location.");
					if (plan.name === newName) return { ok: true, document, state: state() };
					if (facts.some(fact => fact.declaration && fact.name === newName
						&& (fact.target.file !== plan.target.file || fact.target.from !== plan.target.from || fact.target.to !== plan.target.to)))
						throw new Error(`A symbol named '${newName}' already exists in the reachable module graph.`);

					const edits = new Map<string, Array<{ from: number; to: number }>>();
					for (const edit of plan.edits) edits.set(edit.file, [...(edits.get(edit.file) ?? []), edit]);
					const prepared = [...edits].map(([file, ranges]) => {
						if (!allowedFile(root, file) || realpathSync(file) !== file) throw new Error("A rename target is no longer a contained regular project file.");
						const tab = tabs.get(file);
						const diskText = readFileSync(file, "utf8");
						if (tab?.conflict || (tab && hash(diskText) !== tab.diskHash)) throw new Error("Resolve every affected file conflict before renaming.");
						let text = tab?.text ?? diskText;
						for (const range of [...ranges].sort((left, right) => right.from - left.from)) {
							if (text.slice(range.from, range.to) !== plan.name) throw new Error("A symbol occurrence changed while the rename was prepared.");
						text = text.slice(0, range.from) + newName + text.slice(range.to);
						}
						return { file, tab, text, diskText, diskHash: hash(diskText), mode: statSync(file).mode & 0o777 };
					});
					const rewritten = new Map(prepared.map(item => [item.file, item.text]));
					analyzeEditorModules(rewritten.get(entryPath) ?? document.text, entryPath, (_fromFile, targetPath, importNode) => {
						if (!allowedFile(root, targetPath)) throw new AmxError({ code: "AMX5001", message: `Module '${importNode.path}' is unavailable or outside the project`, file: document.path, line: importNode.pathSource?.line, column: importNode.pathSource?.column });
						const canonical = realpathSync(targetPath);
						return { file: canonical, text: rewritten.get(canonical) ?? sourceOverlay.get(canonical) ?? readFileSync(canonical, "utf8") };
					}, root);
					const stage = (file: string, text: string, mode: number) => {
						const temporary = join(dirname(file), `.${basename(file)}.${randomUUID()}.tmp`);
						const handle = openSync(temporary, "wx", mode);
						temporaryFiles.push(temporary);
						try { fchmodSync(handle, mode); writeFileSync(handle, text, "utf8"); fsyncSync(handle); }
						finally { closeSync(handle); }
						return temporary;
					};
					const staged = prepared.map(item => ({ ...item, temporary: stage(item.file, item.text, item.mode) }));
					for (const item of prepared) {
						if (!allowedFile(root, item.file) || hash(readFileSync(item.file, "utf8")) !== item.diskHash)
							throw new Error("An affected file changed during rename preparation; no files were changed.");
					}
					try {
						for (const item of staged) {
							if (!allowedFile(root, item.file) || hash(readFileSync(item.file, "utf8")) !== item.diskHash)
								throw new Error("An affected file changed during rename commit.");
							const backup = join(dirname(item.file), `.${basename(item.file)}.${randomUUID()}.bak`);
							renameSync(item.file, backup);
							const changed = { path: item.file, backup, installed: false };
							backups.push(changed);
							renameSync(item.temporary, item.file);
							changed.installed = true;
						}
					} catch (error) {
						const rollbackErrors: string[] = [];
						for (const item of [...backups].reverse()) {
							try {
								if (item.installed && existsSync(item.path)) unlinkSync(item.path);
								if (existsSync(item.backup)) renameSync(item.backup, item.path);
							} catch { rollbackErrors.push(relative(root, item.path)); }
						}
						if (rollbackErrors.length) throw new Error(`Rename failed and rollback needs attention for: ${rollbackErrors.join(", ")}.`);
						throw error;
					}
					for (const item of backups) { try { unlinkSync(item.backup); } catch {} }
					for (const item of staged) {
						if (!item.tab) continue;
						item.tab.text = item.text;
						item.tab.diskHash = hash(item.text);
						item.tab.dirty = false;
						item.tab.conflict = false;
						item.tab.revision++;
						cancelAutosave(item.file);
					}
					invalidateStaleJobs();
					persistRecovery();
					return { ok: true, document, state: state() };
				} catch (error) {
					return errorResult<{ document: OpenDocument; state: WorkbenchState }>(projectError(error instanceof Error ? error.message : String(error)));
				} finally {
					for (const temporary of temporaryFiles) { try { if (existsSync(temporary)) unlinkSync(temporary); } catch {} }
				}
			},
			async getInputConfiguration({ inputMappings = activeInputMappings }: { inputMappings?: string[] } = {}) {
				try {
					if (inputMappings !== activeInputMappings) {
						const { document } = requireActive();
						const resolved = resolveDesktopInputs(requireRoot(), document.text, inputMappings);
						return { ok: true, configuration: { ...resolved.configuration, revisions: { local: readConfigurationRevision(requireRoot(), "local"), project: readConfigurationRevision(requireRoot(), "project") } } };
					}
					return { ok: true, configuration: inputConfiguration() };
				} catch (error) {
					return { ok: true, configuration: { inputs: [], diagnostics: diagnostics(error, current?.path) } };
				}
			},
			async runBuffer({ inputMappings = activeInputMappings, validation = activeValidation }: { inputMappings?: string[]; validation?: "aggregate" | "fail-fast" } = {}) {
				try {
					const result = await runManagedJob("run", inputMappings, validation);
					if (!result.ok) return { ok: true, summary: { values: [] }, diagnostics: [{ code: result.error.code, message: result.error.message }] };
					if (result.job.status === "succeeded" && result.job.result?.kind === "run") {
						return { ok: true, summary: result.job.result.summary ?? { values: [] }, diagnostics: result.job.diagnostics };
					}
					return { ok: true, summary: { values: [] }, diagnostics: result.job.diagnostics.length ? result.job.diagnostics : [{ code: "DESKTOP_JOB", message: `Run ${result.job.status}.` }] };
				} catch (error) {
					return { ok: true, summary: { values: [] }, diagnostics: diagnostics(error, current?.path) };
				}
			},
			async previewBuffer({ inputMappings = activeInputMappings, validation = activeValidation }: { inputMappings?: string[]; validation?: "aggregate" | "fail-fast" } = {}) {
				try {
					const result = await runManagedJob("preview", inputMappings, validation);
					if (!result.ok) return { ok: true, html: "", diagnostics: [{ code: result.error.code, message: result.error.message }] };
					if (result.job.status === "succeeded" && result.job.result?.kind === "preview") {
						return { ok: true, html: result.job.result.html ?? "", previewToken: result.job.result.previewToken, diagnostics: result.job.diagnostics };
					}
					return { ok: true, html: "", diagnostics: result.job.diagnostics.length ? result.job.diagnostics : [{ code: "DESKTOP_JOB", message: `Preview ${result.job.status}.` }] };
				} catch (error) {
					return { ok: true, html: "", diagnostics: diagnostics(error, current?.path) };
				}
			},
		}
	} as DesktopService;
	return service;
}