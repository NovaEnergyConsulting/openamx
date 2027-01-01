import { ref } from "vue";
import { editorCompletionFacts, prepareEditorCompletion } from "../../../../src/editor/completion";
import { editorHighlightFacts } from "../../../../src/editor/highlighting";
import type { EditorModuleAnalysis } from "../../../../src/editor/moduleAnalysis";
import { editorSignatureHelpFacts } from "../../../../src/editor/signatureHelp";
import { editorSymbolFacts } from "../../../../src/editor/symbols";
import { formatAmxDocument } from "../../../../src/formatter/formatAmx";
import { parseDocumentText } from "../../../../src/parser/parseDocument";
import { checkDocument } from "../../../../src/typechecker/checkDocument";
import type { DesktopRPCClient, DesktopUpdaterRPCClient, DesktopUpdaterState, DesktopUpdaterApplyResult, DesktopRequestOptions, DesktopJobIdentity, DesktopJobSnapshot, DesktopJobResult, OpenDocument, ProjectFile, ProjectGraph, ProjectGraphState, TextAnalysis, TextDiagnostic, WorkbenchState } from "../../../src/shared/rpc";

const fixtureScenario = new URLSearchParams(window.location.search).get("scenario") ?? "";
const updateAvailableScenarios = new Set(["update-available", "startup-delayed", "download-pending", "download-failure", "apply-cancel", "apply-save", "apply-discard", "apply-failure-retry", "apply-save-failure-retry", "apply-pending"]);
let mockUpdaterState: DesktopUpdaterState = fixtureScenario === "startup-delayed"
	? { status: "checking" }
	: updateAvailableScenarios.has(fixtureScenario)
		? { status: "available", version: "0.21.1" }
		: { status: "up-to-date", version: "0.21.0" };
let updateStateReads = 0;
let updateCheckCalls = 0;
let updateCheckMaxRequestTime: number | undefined;
let updateDownloadCalls = 0;
let updateDownloadMaxRequestTime: number | undefined;
let updateApplyCalls = 0;
let pendingUpdateDownload: (() => void) | undefined;
let pendingUpdateApply: (() => void) | undefined;
let projectRoot = "/sprint042-browser-fixture";
let activePath = `${projectRoot}/report.amx`;
let secondPath = `${projectRoot}/second.amx`;
let cssPath = `${projectRoot}/styles.css`;
let csvPath = `${projectRoot}/data.csv`;
let jsonPath = `${projectRoot}/data.json`;
let linkedAmxPath = `${projectRoot}/linked.amx`;
const reportSource = "# Sprint 042 report\n\n```amx\nexport let result: Number = 3\n```\n";
const secondSource = "# Second fixture\n\n```amx\nexport let result: Number = 5\n```\n";
const cssSource = ".fixture { color: #123456; }\n";
const csvSource = "value\n3\n";
const jsonSource = "{\"value\":3}\n";
const recoveredSource = "# Recovered unsaved fixture\n\n```amx\nexport let result: Number = 41\n```\n";
const staleSource = "# Stale analysis fixture\n\n```amx\nexport let result: Number = \"stale\"\n```\n";
let documentRevision = 0;
let generation = 0;
let inputSettingsRevision = 0;
let hasActiveDocument = true;
let currentText = reportSource;
let savedText = currentText;
let lastAnalysis: TextAnalysis | undefined;
let autosaveDelayMs = 500;
let autosaveTimer: ReturnType<typeof setTimeout> | undefined;
let previewCompletions = 0;
let previewAutosavedAtCompletion: boolean[] = [];
let previewStartedAt: number[] = [];
let previewCompletionLog: Array<{ identity: DesktopJobIdentity; status: string; currentPath: string | null }> = [];
let analysisRequests: Array<{ path: string; revision: number; cursorOffsetProvided: boolean; identity: NonNullable<WorkbenchState["requestIdentity"]> }> = [];
let analysisCompletionLog: Array<{ path: string; revision: number; diagnosticCount: number; currentPath: string | null }> = [];
let jobRequests: Array<{ operation: string; identity: NonNullable<WorkbenchState["requestIdentity"]> }> = [];
let bufferWrites: Array<{ path: string; text: string }> = [];
let previewNavigationCalls: Array<{ targetId: string; previewToken: string }> = [];
let previewInvalidationMaxRequestTime: number | undefined;
let windowsExplorerPathFixture = false;
let projectExplorerWorkflowFixture = fixtureScenario === "project-explorer-workflows";
const projectGraphViewFixture = fixtureScenario === "project-graph-view";
const projectGraphCalls: Array<{ operation: string; graph?: ProjectGraphState; expectedRevision?: string; maxRequestTime?: number }> = [];
let projectGraphState: ProjectGraphState | undefined;
let projectGraphRevision = 0;
let graphExplorerCollapsed = false;
let graphExplorerWidth = 220;
let graphPreviewWidth = 44;
let lastOpenedPath = "";
const explorerCalls: Array<{ operation: string; source?: string; destination?: string; paths?: string[]; destinationFolder?: string; path?: string; name?: string; action?: "open" | "reveal"; confirmOutboundImports?: boolean; kind?: string }> = [];
let mockTrashItems: Array<{ id: string; path: string; itemType: "file" | "folder"; kind: ProjectFile["kind"] | "folder" }> = [];
const rejectedTrashRestores = new Set<string>();
const workflowFolders = new Set<string>();
const workflowRemovedFolders = new Set<string>();
const workflowRemovedFiles = new Set<string>();
let inputSettingsKey = "[]";
let nextJobId = 0;
let selectedId = 0;
let initialFailureUsed = false;
let committingPolls = 0;
const jobs = new Map<number, DesktopJobSnapshot>();
const createdFiles = new Map<string, { kind: ProjectFile["kind"]; text: string }>();
export const failNextPreview = ref(false);

const workflowBaseFiles: ProjectFile[] = [
	{ path: "report.amx", kind: "amx" },
	{ path: "data.csv", kind: "csv" },
	{ path: "libraries\\asset-management.amx", kind: "amx" },
	{ path: "reports\\preview.html", kind: "html-output" },
	{ path: "reports\\preview.pdf", kind: "pdf-output" },
	{ path: "reports\\preview.docx", kind: "docx-output" }
];

function kindForPath(path: string): ProjectFile["kind"] {
	if (path.endsWith(".css")) return "css";
	if (path.endsWith(".csv")) return "csv";
	if (path.endsWith(".json")) return "json";
	if (path.endsWith(".html")) return "html-output";
	if (path.endsWith(".pdf")) return "pdf-output";
	if (path.endsWith(".docx")) return "docx-output";
	return "amx";
}

function sourceForPath(path: string): string {
	const created = createdFiles.get(path);
	if (created) return created.text;
	if (fixtureScenario === "stale" && path.endsWith("/report.amx")) return staleSource;
	if (hasActiveDocument && path === activePath) return currentText;
	if (path === secondPath) return secondSource;
	if (path === cssPath) return cssSource;
	if (path === csvPath) return csvSource;
	if (path === jsonPath) return jsonSource;
	if (path === linkedAmxPath) return "# Linked AMX fixture\n";
	if (path.endsWith("/recovered.amx")) return recoveredSource;
	return reportSource;
}

function projectPaths(root: string) {
	projectRoot = root;
	activePath = `${root}/report.amx`;
	secondPath = `${root}/second.amx`;
	cssPath = `${root}/styles.css`;
	csvPath = `${root}/data.csv`;
	jsonPath = `${root}/data.json`;
	linkedAmxPath = `${root}/linked.amx`;
}

function workflowRelativePath(path: string): string {
	const relative = path.startsWith(`${projectRoot}/`) ? path.slice(projectRoot.length + 1) : path;
	return relative.replaceAll("\\", "/");
}

function workflowListedPath(path: string): string {
	return workflowRelativePath(path).replaceAll("/", "\\");
}

function workflowCurrentFiles(): ProjectFile[] {
	const base = workflowBaseFiles
		.map(file => ({ ...file, path: workflowRelativePath(file.path) }))
		.filter(file => !workflowRemovedFiles.has(file.path));
	const created = [...createdFiles].map(([path, file]) => ({ path: workflowRelativePath(path), kind: file.kind }))
		.filter(file => !workflowRemovedFiles.has(file.path));
	return [...base, ...created];
}

function workflowCurrentFolders(): string[] {
	return ["libraries", "reports", ...workflowFolders]
		.map(workflowRelativePath)
		.filter(path => !workflowRemovedFolders.has(path));
}

function pathContains(parent: string, path: string): boolean {
	return path === parent || path.startsWith(`${parent}/`);
}

function workflowDestinationPath(folder: string, name: string): string {
	return folder ? `${folder}/${name}` : name;
}

function removeWorkflowSubtree(path: string) {
	for (const file of workflowCurrentFiles()) {
		if (pathContains(path, file.path)) workflowRemovedFiles.add(file.path);
	}
	for (const folder of workflowCurrentFolders()) {
		if (pathContains(path, folder)) workflowRemovedFolders.add(folder);
	}
}

function installWorkflowSubtree(source: string, destination: string) {
	const files = workflowCurrentFiles().filter(file => pathContains(source, file.path));
	const folders = workflowCurrentFolders().filter(folder => pathContains(source, folder));
	if (folders.length || !files.some(file => file.path === source)) workflowFolders.add(destination);
	for (const folder of folders) {
		if (folder === source) continue;
		workflowFolders.add(`${destination}/${folder.slice(source.length + 1)}`);
	}
	for (const file of files) {
		const suffix = file.path === source ? "" : file.path.slice(source.length + 1);
		const target = suffix ? `${destination}/${suffix}` : destination;
		createdFiles.set(`${projectRoot}/${target}`, {
			kind: file.kind,
			text: sourceForPath(`${projectRoot}/${file.path}`)
		});
	}
}

function workflowDestinationExists(path: string, exceptPaths: string[] = []): boolean {
	if (workflowCurrentFiles().some(file => file.path === path && !exceptPaths.includes(file.path))) return true;
	return workflowCurrentFolders().includes(path) && !exceptPaths.includes(path);
}

function analyzeSingleDocument(document: ReturnType<typeof parseDocumentText>, file: string): EditorModuleAnalysis {
	return {
		document,
		importedTypes: new Map(),
		importedEnums: new Map(),
		importedFunctions: new Map(),
		importedBindings: new Map(),
		importedDimensions: new Map(),
		importedUnits: new Map(),
		...checkDocument(document, file, { moduleIdentity: file })
	};
}

function locatedDiagnostic(value: unknown, file: string): TextDiagnostic | undefined {
	if (typeof value !== "object" || value === null) return undefined;
	const diagnostic = value as { code?: unknown; message?: unknown; file?: unknown; line?: unknown; column?: unknown };
	if (typeof diagnostic.code !== "string" || typeof diagnostic.message !== "string") return undefined;
	return {
		code: diagnostic.code,
		message: diagnostic.message,
		file: typeof diagnostic.file === "string" ? diagnostic.file : file,
		line: typeof diagnostic.line === "number" ? diagnostic.line : undefined,
		column: typeof diagnostic.column === "number" ? diagnostic.column : undefined
	};
}

function analysisDiagnostic(error: unknown, file: string): TextDiagnostic[] {
	if (typeof error === "object" && error !== null) {
		const diagnostics = (error as { diagnostics?: unknown }).diagnostics;
		if (Array.isArray(diagnostics)) {
			const located = diagnostics.slice(0, 100)
				.map(item => locatedDiagnostic(item, file))
				.filter((item): item is TextDiagnostic => item !== undefined);
			if (located.length) return located;
		}
	}
	const located = locatedDiagnostic(error, file);
	if (located) return [located];
	const message = error instanceof Error ? error.message : String(error);
	const location = message.match(/\bat (\d+):(\d+)/);
	return [{
		code: "AMX3001",
		message,
		file,
		line: location ? Number(location[1]) : undefined,
		column: location ? Number(location[2]) : undefined
	}];
}

function analyzeBufferText(text: string, file: string, cursorOffset?: number): TextAnalysis {
	let moduleAnalysis: EditorModuleAnalysis | undefined;
	let parsedDocument: ReturnType<typeof parseDocumentText> | undefined;
	let analysisError: unknown;
	try {
		parsedDocument = parseDocumentText(text);
		try { moduleAnalysis = analyzeSingleDocument(parsedDocument, file); }
		catch (error) { analysisError = error; }
	} catch (error) {
		analysisError = error;
	}

	let completions: string[] = [];
	let signatureHelp: TextAnalysis["signatureHelp"];
	if (cursorOffset !== undefined) {
		const offset = Math.max(0, Math.min(text.length, cursorOffset));
		const prepared = prepareEditorCompletion(text, offset);
		if (prepared) {
			let completionAnalysis = prepared.text === text && moduleAnalysis
				? moduleAnalysis : undefined;
			try {
				completionAnalysis ??= analyzeSingleDocument(prepared.document, file);
				completions = editorCompletionFacts(prepared.text, offset, prepared.document, completionAnalysis, text)
					.map(item => item.label).slice(0, 200);
			} catch { completions = []; }
			const signatureFact = editorSignatureHelpFacts(text, prepared.document, offset, completionAnalysis);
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

	return {
		diagnostics: analysisError ? analysisDiagnostic(analysisError, file) : [],
		completions,
		signatureHelp,
		highlights: parsedDocument ? editorHighlightFacts(text, parsedDocument).slice(0, 20_000) : [],
		symbols: moduleAnalysis ? editorSymbolFacts(text, file, moduleAnalysis.document, moduleAnalysis).slice(0, 20_000) : []
	};
}

function identity(): WorkbenchState["requestIdentity"] {
	if (!hasActiveDocument) return undefined;
	return {
		canonicalActiveUri: `file://${activePath}`,
		projectGeneration: generation,
		documentRevision,
		inputSettingsRevision
	};
}

function state(): WorkbenchState {
	const active = hasActiveDocument ? activePath : undefined;
	return {
		tabs: active ? [{ path: active, kind: kindForPath(active), dirty: documentRevision > 0, conflict: false, revision: documentRevision }] : [],
		active, generation, inputSettingsRevision, requestIdentity: identity()
	};
}

function document(): OpenDocument {
	return { path: activePath, kind: kindForPath(activePath), text: currentText, diskHash: "fixture", dirty: currentText !== savedText, conflict: false, revision: documentRevision };
}

function previewBootstrap(token: string): string {
	return `<script nonce="fixture-nonce">(()=>{const token=${JSON.stringify(token)};let port;let scheduled=false;const progress=()=>{const maximum=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);return maximum>0?Math.max(0,Math.min(1,window.scrollY/maximum)):0};const reportScroll=()=>{if(!port||scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;if(port)port.postMessage({version:1,type:"scroll",previewToken:token,progress:progress()})})};window.addEventListener("scroll",reportScroll,{passive:true});window.addEventListener("message",event=>{const data=event.data;if(event.source!==parent||!data||data.type!=="openamx-preview-init"||data.previewToken!==token||event.ports.length!==1)return;port=event.ports[0];port.onmessage=message=>{const value=message.data;if(!value||typeof value!=="object"||Array.isArray(value)||Object.keys(value).length!==4||value.version!==1||value.type!=="set-scroll"||value.previewToken!==token||typeof value.progress!=="number"||!Number.isFinite(value.progress)||value.progress<0||value.progress>1)return;const maximum=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);window.scrollTo(0,maximum*value.progress)};port.start()},{once:true});document.addEventListener("click",event=>{const source=event.target;if(!(source instanceof Element))return;const link=source.closest("a[data-openamx-target]");if(!link)return;event.preventDefault();if(!event.isTrusted||!navigator.userActivation?.isActive||!port)return;const targetId=link.getAttribute("data-openamx-target");if(!targetId)return;port.postMessage({version:1,type:"navigate",previewToken:token,targetId})},true)})();</script>`;
}

function finishJob(operation: string, requestIdentity: NonNullable<WorkbenchState["requestIdentity"]>): DesktopJobSnapshot {
	const jobIdentity: DesktopJobIdentity = { ...requestIdentity, jobId: ++nextJobId };
	let result: DesktopJobResult | undefined;
	let graphPreview: DesktopJobSnapshot["graphPreview"];
	let diagnostics: DesktopJobSnapshot["diagnostics"] = [];
	let status: DesktopJobSnapshot["status"] = operation === "preview" ? "running" : "succeeded";
	if (operation === "discover-outputs") result = { kind: "output-discovery", outputs: [{ name: "result", type: "Number", formats: ["json"] }] };
	else if (operation === "preview") {
		const previewSource = currentText;
		const pending: DesktopJobSnapshot = { identity: jobIdentity, operation: "preview", status, cleanupPending: false, diagnostics, result };
		const previewToken = jobIdentity.jobId.toString(16).padStart(64, "0");
		jobs.set(jobIdentity.jobId, pending);
		setTimeout(() => {
			previewCompletions++;
			previewAutosavedAtCompletion.push(savedText === previewSource);
			if (pending.status === "cancelled" || pending.status === "superseded") {
				previewCompletionLog.push({ identity: jobIdentity, status: pending.status, currentPath: hasActiveDocument ? activePath : null });
				return;
			}
			if (failNextPreview.value || (fixtureScenario === "initial-failure" && !initialFailureUsed)) {
				failNextPreview.value = false;
				initialFailureUsed = true;
				pending.status = "failed";
				pending.diagnostics = [{ code: "AMX3001", message: "Simulated current-buffer diagnostic", file: activePath, line: 3, column: 1 }];
			} else {
				const value = previewSource.match(/export let result: Number = (\d+)/)?.[1] ?? "unknown";
				pending.status = "succeeded";
				const navigation = previewSource.includes("Preview navigation fixture")
					? `<h2 id="inside">Inside</h2><a href="#" data-openamx-target="eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee">Open external link</a><a href="#inside">Internal anchor</a>`
					: previewSource.includes("Preview AMX link fixture")
						? `<a href="#" data-openamx-target="ffffffffffffffffffffffffffffffff">Open related AMX</a>`
					: "";
				const bootstrap = previewBootstrap(previewToken);
				const scrollRows = previewSource.includes("Scroll sync fixture")
					? Array.from({ length: 120 }, (_, index) => `<p>scroll preview line ${index}</p>`).join("")
					: "";
				pending.result = {
					kind: "preview", previewToken,
					html: `<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-fixture-nonce'; img-src data:; connect-src 'none'">${bootstrap}</head><body><h1>Current preview</h1><p>${value}</p>${navigation}${scrollRows}</body></html>`
				};
			}
			previewCompletionLog.push({ identity: jobIdentity, status: pending.status, currentPath: hasActiveDocument ? activePath : null });
		}, fixtureScenario === "stale" && jobIdentity.canonicalActiveUri.endsWith("/report.amx") ? 800 : 250);
		return pending;
	} else if (operation === "transpile") {
		const outputId = `mock-output-${jobIdentity.jobId}`;
		graphPreview = {
			outputDirectoryName: "typescript-output",
			entryOutputPath: "report.ts",
			modulePaths: ["libraries/model.ts", "report.ts"],
			moduleCount: 2,
			bytes: 1024,
			overwritePaths: fixtureScenario === "typescript-overwrite" ? ["libraries/model.ts"] : []
		};
		result = { kind: "typescript-graph", outputId, outputDirectoryName: "typescript-output", entryFileName: "report.ts", moduleCount: 2, bytes: 1024 };
		if (fixtureScenario === "typescript-stale") {
			status = "running";
			result = undefined;
			graphPreview = undefined;
		}
		if (fixtureScenario === "typescript-writer-error") {
			status = "failed";
			result = undefined;
			diagnostics = [{ code: "AMX6002", message: "Graph publication failed and rollback was verified." }];
		}
	} else if (operation === "run") result = { kind: "run", summary: { values: [{ name: "result", value: 3 }] } };
	else if (operation === "validate-data") result = {
		kind: "data-validation", valid: true,
		schema: { name: "DataRecord", type: "JSON", acceptedFormats: ["json"], fields: [{ name: "value", type: "Number", optional: false, hasDefault: false }] }
	};
	else result = { kind: "export", outputId: `mock-output-${jobIdentity.jobId}`, fileName: `report.${operation === "export-data" ? "json" : operation}`, bytes: 256, ...(operation === "export-data" ? { name: "result" } : {}) };
	const job: DesktopJobSnapshot = {
		identity: jobIdentity, operation: operation as DesktopJobSnapshot["operation"], status, cleanupPending: false, diagnostics, result, graphPreview,
		...(fixtureScenario === "typescript-writer-error" ? { outputPathStates: [{ outputPath: "libraries/model.ts", state: "unrecovered" as const, detail: "Injected harness rollback outcome." }] } : {})
	};
	jobs.set(jobIdentity.jobId, job);
	return job;
}

const request = {
	async ping({ nonce }: { nonce: string }) { return { nonce, runtime: "bun" as const, version: "browser-harness" }; },
	async getUpdateState() {
		updateStateReads++;
		if (fixtureScenario === "startup-delayed" && updateStateReads >= 2) mockUpdaterState = { status: "available", version: "0.21.1" };
		return { ok: true as const, state: mockUpdaterState };
	},
	async checkForUpdates(_params?: Record<string, never>, options?: DesktopRequestOptions) {
		updateCheckCalls++;
		updateCheckMaxRequestTime = options?.maxRequestTime;
		if (fixtureScenario === "manual-check-failure") {
			mockUpdaterState = { status: "failed", operation: "check", code: "UPDATE_CHECK_FAILED", message: "The update check failed. Try again later." };
		} else if (fixtureScenario === "manual-no-update") {
			mockUpdaterState = { status: "up-to-date", version: "0.21.0" };
		} else {
			mockUpdaterState = { status: "available", version: "0.21.1" };
		}
		return { ok: true as const, state: mockUpdaterState };
	},
	async downloadUpdate(_params?: Record<string, never>, options?: DesktopRequestOptions) {
		updateDownloadCalls++;
		updateDownloadMaxRequestTime = options?.maxRequestTime;
		const version = mockUpdaterState.status === "available" ? mockUpdaterState.version : "0.21.1";
		mockUpdaterState = { status: "downloading", version };
		if (fixtureScenario === "download-pending") await new Promise<void>(resolve => { pendingUpdateDownload = resolve; });
		if (fixtureScenario === "download-failure") {
			mockUpdaterState = { status: "failed", operation: "download", code: "UPDATE_DOWNLOAD_FAILED", message: "The update could not be prepared. Try again later." };
		} else {
			mockUpdaterState = { status: "ready", version };
		}
		return { ok: true as const, state: mockUpdaterState };
	},
	async applyUpdate() {
		updateApplyCalls++;
		if (mockUpdaterState.status !== "ready") return { ok: true as const, result: { status: "not-ready" } as DesktopUpdaterApplyResult, state: mockUpdaterState };
		if (fixtureScenario === "apply-pending") await new Promise<void>(resolve => { pendingUpdateApply = resolve; });
		let result: DesktopUpdaterApplyResult = { status: "applied" };
		if (fixtureScenario === "apply-cancel" && updateApplyCalls === 1) result = { status: "cancelled" };
		if (["apply-failure-retry", "apply-save-failure-retry"].includes(fixtureScenario) && updateApplyCalls === 1) {
			result = { status: "failed", message: "A tab could not be saved. Resolve conflicts or try again." };
		}
		return { ok: true as const, result, state: mockUpdaterState };
	},
	async pickProject() {
		if (projectRoot !== "/sprint042-browser-fixture") generation++;
		if (projectExplorerWorkflowFixture) {
			createdFiles.clear();
			workflowFolders.clear();
			workflowRemovedFolders.clear();
			workflowRemovedFiles.clear();
			mockTrashItems = [];
			explorerCalls.length = 0;
		}
		if (fixtureScenario === "empty" || fixtureScenario === "graph-no-active") hasActiveDocument = false;
		else {
			hasActiveDocument = true;
			projectPaths("/sprint042-browser-fixture");
			currentText = reportSource;
			savedText = currentText;
			documentRevision = 0;
		}
		return { ok: true as const, cancelled: false, root: projectRoot };
	},
	async pickCreateProject() { generation++; return { ok: true as const, cancelled: false, root: projectRoot }; },
	async getWorkbench() { return { ok: true as const, state: state() }; },
	async getProjectContext() { return { ok: true as const, root: projectRoot, state: state() }; },
	async listProjectFiles() {
		if (windowsExplorerPathFixture) {
			return {
				ok: true as const,
				files: [
					{ path: "report.amx", kind: "amx" as const },
					{ path: "second.amx", kind: "amx" as const },
					{ path: "libraries\\asset-management.amx", kind: "amx" as const }
				],
				folders: ["libraries"]
			};
		}
		if (projectExplorerWorkflowFixture) {
			return {
				ok: true as const,
				files: workflowCurrentFiles().map(file => ({ ...file, path: workflowListedPath(file.path) })),
				folders: workflowCurrentFolders().map(workflowListedPath)
			};
		}
		if (projectGraphViewFixture) {
			return {
				ok: true as const,
				files: [
					{ path: "report.amx", kind: "amx" as const },
					{ path: "second.amx", kind: "amx" as const },
					{ path: "data.csv", kind: "csv" as const },
					{ path: "reports\\preview.html", kind: "html-output" as const }
				],
				folders: ["reports"]
			};
		}
		return {
			ok: true as const,
			files: [
				{ path: "report.amx", kind: "amx" as const },
				{ path: "second.amx", kind: "amx" as const },
				{ path: "styles.css", kind: "css" as const },
				{ path: "data.csv", kind: "csv" as const },
				{ path: "data.json", kind: "json" as const },
				...[...createdFiles].map(([path, file]) => ({ path: workflowRelativePath(path), kind: file.kind }))
			],
			folders: []
		};
	},
	async getProjectGraph(_params?: Record<string, never>, options?: DesktopRequestOptions): Promise<{ ok: true; nodes: ProjectGraph["nodes"]; edges: ProjectGraph["edges"]; issues: ProjectGraph["issues"] } | { ok: false; error: { code: string; message: string } }> {
		projectGraphCalls.push({ operation: "getProjectGraph", maxRequestTime: options?.maxRequestTime });
		if (fixtureScenario === "graph-rpc-failure") {
			return { ok: false, error: { code: "GRAPH_FAILED", message: "Simulated graph request failure." } };
		}
		if (fixtureScenario === "graph-empty") return { ok: true, nodes: [], edges: [], issues: [] };
		const graph: ProjectGraph = {
			nodes: [
				{ id: "file-report", kind: "file", path: "report.amx", fileKind: "amx", title: "Sprint 042 report", snippet: "A graph navigation fixture." },
				{ id: "file-second", kind: "file", path: "second.amx", fileKind: "amx", title: "Second fixture", snippet: "A second editable document." },
				{ id: "file-data", kind: "file", path: "data.csv", fileKind: "csv", title: "data.csv", snippet: "value,amount" },
				{ id: "file-preview", kind: "file", path: "reports/preview.html", fileKind: "html-output", title: "preview.html" }
			],
			edges: [
				{ id: "edge-import", source: "file-report", target: "file-second", relationship: "import", label: "imports" },
				{ id: "edge-input", source: "file-data", target: "file-report", relationship: "data-input", label: "data input" }
			],
			issues: []
		};
		if (fixtureScenario === "graph-issue") {
			graph.issues.push({ code: "AMX3001", path: "report.amx", message: "Simulated document analysis issue." });
		}
		return { ok: true, ...graph };
	},
	async getProjectGraphState() {
		projectGraphCalls.push({ operation: "getProjectGraphState" });
		if (fixtureScenario === "graph-state-failure") {
			return { ok: false as const, error: { code: "GRAPH_STATE_FAILED", message: "Simulated graph-state load failure." } };
		}
		if (fixtureScenario === "graph-legacy-endpoint-position") {
			return {
				ok: true as const,
				graph: {
					positions: { "endpoint:export:legacy": { x: 900, y: 900 } },
					viewport: { x: 0, y: 0, zoom: 1 }
				},
				revision: String(projectGraphRevision)
			};
		}
		return { ok: true as const, graph: projectGraphState, revision: String(projectGraphRevision) };
	},
	async setProjectGraphState({ graph, expectedRevision }: { graph: ProjectGraphState; expectedRevision: string }) {
		projectGraphCalls.push({ operation: "setProjectGraphState", graph: structuredClone(graph), expectedRevision });
		if (expectedRevision !== String(projectGraphRevision)) {
			return { ok: false as const, error: { code: "DESKTOP_CONFLICT", message: "The project graph state changed." } };
		}
		projectGraphState = structuredClone(graph);
		projectGraphRevision++;
		return { ok: true as const, graph: projectGraphState, revision: String(projectGraphRevision) };
	},
	async createProjectFile({ path, kind }: { path: string; kind: "amx" | "csv" | "json" | "css" }) {
		explorerCalls.push({ operation: "createProjectFile", path, kind });
		if (projectExplorerWorkflowFixture && path.includes("reject")) return { ok: false as const, error: { code: "CREATE_REJECTED", message: "Simulated file creation rejection." } };
		activePath = `${projectRoot}/${path}`;
		hasActiveDocument = true;
		currentText = kind === "amx" ? "# New AMX fixture\n" : "\n";
		documentRevision = 0;
		createdFiles.set(activePath, { kind, text: currentText });
		generation++;
		return { ok: true as const, document: document(), state: state() };
	},
	async createProjectFolder({ path }: { path: string }) {
		explorerCalls.push({ operation: "createProjectFolder", path });
		if (projectExplorerWorkflowFixture && path.includes("reject")) return { ok: false as const, error: { code: "CREATE_REJECTED", message: "Simulated folder creation rejection." } };
		if (projectExplorerWorkflowFixture) workflowFolders.add(workflowRelativePath(path));
		return { ok: true as const, state: state() };
	},
	async duplicateProjectFile({ source, destination }: { source: string; destination: string }) {
		explorerCalls.push({ operation: "duplicateProjectFile", source, destination });
		if (projectExplorerWorkflowFixture && destination.includes("reject")) return { ok: false as const, error: { code: "DUPLICATE_REJECTED", message: "Simulated duplicate rejection." } };
		const kind = kindForPath(source);
		activePath = `${projectRoot}/${destination}`;
		hasActiveDocument = true;
		currentText = source === activePath ? currentText : sourceForPath(source);
		documentRevision = 0;
		createdFiles.set(activePath, { kind, text: currentText });
		generation++;
		return { ok: true as const, document: document(), state: state() };
	},
	async moveProjectFile({ source, destination }: { source: string; destination: string }) {
		explorerCalls.push({ operation: "moveProjectFile", source, destination });
		if (projectExplorerWorkflowFixture && destination.includes("collision")) return { ok: false as const, error: { code: "MOVE_COLLISION", message: "Simulated destination collision." } };
		const kind = kindForPath(source);
		activePath = `${projectRoot}/${destination}`;
		hasActiveDocument = true;
		if (projectExplorerWorkflowFixture) {
			workflowRemovedFiles.add(workflowRelativePath(source));
			createdFiles.set(activePath, { kind, text: currentText });
		}
		createdFiles.set(activePath, { kind, text: currentText });
		generation++;
		return { ok: true as const, state: state() };
	},
	async renameProjectItem({ path, name }: { path: string; name: string }) {
		explorerCalls.push({ operation: "renameProjectItem", path, name });
		const source = workflowRelativePath(path);
		if (projectExplorerWorkflowFixture && name.includes("collision")) return { ok: false as const, error: { code: "DESKTOP_ITEM_COLLISION", message: "Simulated project-item destination collision." } };
		if (projectExplorerWorkflowFixture && name.includes("reject")) return { ok: false as const, error: { code: "DESKTOP_PROJECT", message: "Simulated project-item rename rejection." } };
		const destination = workflowDestinationPath(source.includes("/") ? source.slice(0, source.lastIndexOf("/")) : "", name);
		if (projectExplorerWorkflowFixture && workflowDestinationExists(destination, [source])) {
			return { ok: false as const, error: { code: "DESKTOP_ITEM_COLLISION", message: "Simulated project-item destination collision." } };
		}
		if (projectExplorerWorkflowFixture) {
			const wasActive = activePath === `${projectRoot}/${source}` || activePath.startsWith(`${projectRoot}/${source}/`);
			installWorkflowSubtree(source, destination);
			removeWorkflowSubtree(source);
			if (wasActive) activePath = `${projectRoot}/${destination}${activePath.slice(`${projectRoot}/${source}`.length)}`;
		} else {
			const sourcePath = `${projectRoot}/${source}`;
			const destinationPath = `${projectRoot}/${destination}`;
			const created = createdFiles.get(sourcePath);
			if (created) {
				createdFiles.delete(sourcePath);
				createdFiles.set(destinationPath, created);
			}
			if (activePath === sourcePath) activePath = destinationPath;
		}
		generation++;
		const warnings = name.includes("warning") ? ["Simulated operation warning."] : undefined;
		return { ok: true as const, state: state(), ...(warnings ? { warnings } : {}) };
	},
	async copyProjectItems({ paths, destinationFolder }: { paths: string[]; destinationFolder: string }) {
		explorerCalls.push({ operation: "copyProjectItems", paths: [...paths], destinationFolder });
		if (projectExplorerWorkflowFixture && (destinationFolder.includes("collision") || paths.some(path => path.includes("reject")))) {
			return { ok: false as const, error: { code: "DESKTOP_ITEM_COLLISION", message: "Simulated batch copy rejection." } };
		}
		const sources = paths.map(workflowRelativePath);
		const destinations = sources.map(path => workflowDestinationPath(destinationFolder, path.split("/").pop() ?? path));
		if (projectExplorerWorkflowFixture && (new Set(destinations).size !== destinations.length || destinations.some(path => workflowDestinationExists(path)))) {
			return { ok: false as const, error: { code: "DESKTOP_ITEM_COLLISION", message: "Simulated batch copy collision." } };
		}
		if (projectExplorerWorkflowFixture) {
			for (let index = 0; index < sources.length; index++) installWorkflowSubtree(sources[index], destinations[index]);
		}
		generation++;
		const warnings = destinationFolder === "reports" ? ["Simulated operation warning."] : undefined;
		return { ok: true as const, state: state(), ...(warnings ? { warnings } : {}) };
	},
	async moveProjectItems({ paths, destinationFolder }: { paths: string[]; destinationFolder: string }) {
		explorerCalls.push({ operation: "moveProjectItems", paths: [...paths], destinationFolder });
		if (projectExplorerWorkflowFixture && (destinationFolder.includes("collision") || paths.some(path => path.includes("reject")))) {
			return { ok: false as const, error: { code: "DESKTOP_ITEM_COLLISION", message: "Simulated batch move rejection." } };
		}
		const sources = paths.map(workflowRelativePath);
		const destinations = sources.map(path => workflowDestinationPath(destinationFolder, path.split("/").pop() ?? path));
		if (projectExplorerWorkflowFixture && (
			new Set(destinations).size !== destinations.length
			|| destinations.some((path, index) => pathContains(sources[index], path) || workflowDestinationExists(path, sources))
		)) {
			return { ok: false as const, error: { code: "DESKTOP_ITEM_COLLISION", message: "Simulated batch move collision." } };
		}
		if (projectExplorerWorkflowFixture) {
			for (let index = 0; index < sources.length; index++) installWorkflowSubtree(sources[index], destinations[index]);
			for (const source of sources) removeWorkflowSubtree(source);
			if (activePath.startsWith(`${projectRoot}/`)) {
				const activeRelativePath = workflowRelativePath(activePath);
				const selectedIndex = sources.findIndex(source => pathContains(source, activeRelativePath));
				if (selectedIndex >= 0) {
					const suffix = activeRelativePath === sources[selectedIndex] ? "" : `/${activeRelativePath.slice(sources[selectedIndex].length + 1)}`;
					activePath = `${projectRoot}/${destinations[selectedIndex]}${suffix}`;
				}
			}
		}
		generation++;
		return { ok: true as const, state: state() };
	},
	async trashProjectItems({ paths, confirmOutboundImports = false }: { paths: string[]; confirmOutboundImports?: boolean }) {
		explorerCalls.push({ operation: "trashProjectItems", paths: [...paths], confirmOutboundImports });
		if (paths.some(path => path.includes("inbound-blocked"))) {
			return { ok: false as const, error: { code: "DESKTOP_IMPORT_DEPENDENCY", message: "An AMX document still imports this item." } };
		}
		if (paths.includes("report.amx") && !confirmOutboundImports) {
			return { ok: false as const, error: { code: "DESKTOP_CONFIRMATION_REQUIRED", message: "Outbound AMX imports may refer to report.amx. Confirm to move it to Trash." } };
		}
		if (projectExplorerWorkflowFixture && paths.some(path => path.includes("reject"))) {
			return { ok: false as const, error: { code: "DESKTOP_PROJECT", message: "Simulated batch Trash rejection." } };
		}
		if (projectExplorerWorkflowFixture) {
			const sources = paths.map(workflowRelativePath);
			for (const source of sources) {
				const folder = workflowCurrentFolders().includes(source);
				mockTrashItems = [...mockTrashItems, {
					id: `trash-${mockTrashItems.length + 1}`,
					path: source,
					itemType: folder ? "folder" : "file",
					kind: folder ? "folder" : kindForPath(source)
				}];
				if (activePath === `${projectRoot}/${source}` || activePath.startsWith(`${projectRoot}/${source}/`)) hasActiveDocument = false;
				removeWorkflowSubtree(source);
			}
		}
		generation++;
		return { ok: true as const, state: state() };
	},
	async deleteProjectFile({ path, confirmOutboundImports = false }: { path: string; confirmOutboundImports?: boolean }) {
		explorerCalls.push({ operation: "deleteProjectFile", path, confirmOutboundImports });
		if (path === "report.amx" && !confirmOutboundImports) return { ok: false as const, error: { code: "DESKTOP_CONFIRMATION_REQUIRED", message: "Confirm AMX import impact." } };
		mockTrashItems = [...mockTrashItems, { id: `trash-${mockTrashItems.length + 1}`, path, itemType: "file", kind: kindForPath(path) }];
		if (projectExplorerWorkflowFixture) {
			workflowRemovedFiles.add(workflowRelativePath(path));
			if (activePath === `${projectRoot}/${workflowRelativePath(path)}`) hasActiveDocument = false;
		}
		return { ok: true as const, state: state() };
	},
	async listTrash() { explorerCalls.push({ operation: "listTrash" }); return { ok: true as const, items: [...mockTrashItems] }; },
	async restoreTrash({ id }: { id: string }) {
		explorerCalls.push({ operation: "restoreTrash", path: id });
		const item = mockTrashItems.find(candidate => candidate.id === id);
		if (projectExplorerWorkflowFixture && item?.path.includes("restore-fail") && !rejectedTrashRestores.has(id)) {
			rejectedTrashRestores.add(id);
			return { ok: false as const, error: { code: "RESTORE_REJECTED", message: "Simulated restore rejection." } };
		}
		if (projectExplorerWorkflowFixture && item) {
			const restoredPath = workflowRelativePath(item.path);
			for (const path of [...workflowRemovedFiles]) {
				if (pathContains(restoredPath, path)) workflowRemovedFiles.delete(path);
			}
			for (const path of [...workflowRemovedFolders]) {
				if (pathContains(restoredPath, path)) workflowRemovedFolders.delete(path);
			}
		}
		mockTrashItems = mockTrashItems.filter(item => item.id !== id);
		return { ok: true as const, state: state() };
	},
	async emptyTrash() { explorerCalls.push({ operation: "emptyTrash" }); mockTrashItems = []; return { ok: true as const, state: state() }; },
	async openProjectItem({ path, action }: { path: string; action: "open" | "reveal" }) {
		explorerCalls.push({ operation: "openProjectItem", path, action });
		return { ok: true as const, opened: true };
	},
	async getRecents() {
		if (projectGraphViewFixture) {
			return {
				ok: true as const,
				projects: [{
					root: projectRoot,
					active: `${projectRoot}/report.amx`,
					explorerWidth: graphExplorerWidth,
					previewWidth: graphPreviewWidth,
					explorerCollapsed: graphExplorerCollapsed
				}]
			};
		}
		return { ok: true as const, projects: ["recent", "empty-recent"].includes(fixtureScenario) ? [{ root: "/sprint042-recent-fixture", active: "/sprint042-recent-fixture/report.amx" }] : [] };
	},
	async getRecovery() {
		const available = ["recovery", "recovery-empty"].includes(fixtureScenario);
		return { ok: true as const, available, items: available ? [{ path: "/sprint042-recovery-fixture/recovered.amx", kind: "amx" as const }] : [] };
	},
	async resolveRecovery({ action }: { action: "restore" | "discard" }) {
		if (action === "discard") return { ok: true as const, state: state() };
		projectPaths("/sprint042-recovery-fixture");
		hasActiveDocument = fixtureScenario !== "recovery-empty";
		currentText = recoveredSource;
		savedText = "# Saved recovery fixture version\n";
		documentRevision = 1;
		generation++;
		return { ok: true as const, root: projectRoot, state: state() };
	},
	async restoreProject({ root }: { root: string }) {
		projectPaths(root);
		hasActiveDocument = fixtureScenario !== "empty-recent";
		currentText = "# Recent project fixture\n\n```amx\nexport let result: Number = 23\n```\n";
		savedText = currentText;
		documentRevision = 0;
		generation++;
		return { ok: true as const, root, state: state() };
	},
	async setAutosave({ enabled, delayMs }: { enabled: boolean; delayMs: number }) { autosaveDelayMs = delayMs; return { ok: true as const, enabled, delayMs }; },
	async readDocument() { return hasActiveDocument ? { ok: true as const, document: document() } : { ok: false as const, error: { code: "NO_ACTIVE_DOCUMENT", message: "No active document" } }; },
	async formatBuffer() { return { ok: true as const, text: formatAmxDocument(currentText) }; },
	async openDocument({ path }: { path: string }) {
		const documentPath = path.startsWith(`${projectRoot}/`) ? path : `${projectRoot}/${workflowRelativePath(path)}`;
		const changedPath = documentPath !== activePath;
		const nextText = changedPath ? sourceForPath(documentPath) : currentText;
		activePath = documentPath;
		hasActiveDocument = true;
		lastOpenedPath = documentPath;
		if (changedPath) documentRevision = 0;
		currentText = nextText;
		savedText = currentText;
		return { ok: true as const, document: document() };
	},
	async selectTab({ path }: { path: string }) {
		const changedPath = path !== activePath;
		activePath = path;
		hasActiveDocument = true;
		if (changedPath) { currentText = sourceForPath(path); savedText = currentText; documentRevision = 0; }
		return { ok: true as const, document: document() };
	},
	async setInputSettings({ inputMappings, validation }: { inputMappings: string[]; validation: "aggregate" | "fail-fast" }) {
		const next = JSON.stringify({ inputMappings, validation });
		if (next !== inputSettingsKey) { inputSettingsKey = next; inputSettingsRevision++; }
		return { ok: true as const, state: state() };
	},
	async getInputConfiguration() {
		return {
			ok: true as const,
			configuration: {
				inputs: fixtureScenario === "mapped" ? [{ name: "sourceData", type: "Record", source: "project" as const, status: "unvalidated" as const, line: 1, column: 1 }] : [],
				diagnostics: [],
				...(fixtureScenario === "mapped" ? { revisions: { local: "local-revision", project: "project-revision" } } : {})
			}
		};
	},
	async openMappedInput({ name }: { name: string }) {
		activePath = `${projectRoot}/mapped-data.json`;
		hasActiveDocument = true;
		currentText = jsonSource;
		savedText = currentText;
		documentRevision = 0;
		generation++;
		return {
			ok: true as const,
			document: { ...document(), kind: "external-data" as const, external: true, dataFormat: "json" as const, inputName: name },
			inputName: name,
			schema: { name: "DataRecord", type: "JSON", acceptedFormats: ["json" as const], fields: [{ name: "value", type: "Number", optional: false, hasDefault: false }] },
			diagnostics: []
		};
	},
	async analyzeBuffer({ path: requestedPath, revision: requestedRevision, cursorOffset }: { path?: string; revision?: number; cursorOffset?: number } = {}) {
		const path = requestedPath ?? activePath;
		const revision = requestedRevision ?? documentRevision;
		const requestIdentity = { canonicalActiveUri: `file://${path}`, projectGeneration: generation, documentRevision: revision, inputSettingsRevision };
		analysisRequests.push({ path, revision, cursorOffsetProvided: cursorOffset !== undefined, identity: requestIdentity });
		const requestedText = sourceForPath(path);
		if (fixtureScenario === "stale" && path.endsWith("/report.amx")) await new Promise(resolve => setTimeout(resolve, 700));
		const analysis = analyzeBufferText(requestedText, path, cursorOffset);
		analysisCompletionLog.push({ path, revision, diagnosticCount: analysis.diagnostics.length, currentPath: hasActiveDocument ? activePath : null });
		lastAnalysis = analysis;
		return { ok: true as const, analysis };
	},
	async updateBuffer({ text }: { text: string }) {
		currentText = text;
		bufferWrites.push({ path: activePath, text });
		const created = createdFiles.get(activePath);
		if (created) createdFiles.set(activePath, { ...created, text });
		documentRevision++;
		if (autosaveTimer) clearTimeout(autosaveTimer);
		autosaveTimer = setTimeout(() => { savedText = currentText; autosaveTimer = undefined; }, autosaveDelayMs);
		return { ok: true as const, document: document() };
	},
	async startJob({ operation, identity: requestIdentity }: { operation: string; identity: NonNullable<WorkbenchState["requestIdentity"]> }) {
		jobRequests.push({ operation, identity: { ...requestIdentity } });
		if (operation === "preview") previewStartedAt.push(performance.now());
		const job = finishJob(operation, requestIdentity);
		if (operation === "transpile" && fixtureScenario === "typescript-preparing") {
			job.status = "running";
			job.stage = "resolving-graph";
			job.result = undefined;
			job.graphPreview = undefined;
			jobs.set(job.identity.jobId, job);
		}
		if (operation === "transpile" && fixtureScenario === "typescript-committing") {
			job.status = "committing";
			job.stage = "committing";
			committingPolls = 0;
			jobs.set(job.identity.jobId, job);
		}
		return { ok: true as const, job };
	},
	async getJob({ jobId }: { jobId: number }) {
		const job = jobs.get(jobId);
		if (job?.operation === "transpile" && fixtureScenario === "typescript-committing" && job.status === "committing") {
			committingPolls++;
			if (committingPolls >= 5) {
				job.status = "succeeded";
				job.stage = undefined;
				jobs.set(jobId, job);
			}
		}
		return job ? { ok: true as const, job } : { ok: false as const, error: { code: "MISSING", message: "Job missing" } };
	},
	async cancelJob({ jobId }: { jobId: number }) {
		const prior = jobs.get(jobId);
		if (!prior) return { ok: false as const, error: { code: "MISSING", message: "Job missing" } };
		prior.status = "cancelled";
		prior.result = undefined;
		jobs.set(jobId, prior);
		return { ok: true as const, job: prior };
	},
	async openPreviewTarget({ targetId, previewToken }: { targetId: string; previewToken: string }) {
		if (!["eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee", "ffffffffffffffffffffffffffffffff"].includes(targetId)
			|| !/^[a-f0-9]{64}$/.test(previewToken)) {
			return { ok: false as const, error: { code: "PREVIEW", message: "Preview target rejected." } };
		}
		previewNavigationCalls.push({ targetId, previewToken });
		if (targetId === "ffffffffffffffffffffffffffffffff") {
			activePath = linkedAmxPath;
			hasActiveDocument = true;
			lastOpenedPath = linkedAmxPath;
			currentText = "# Linked AMX fixture\n";
			savedText = currentText;
			documentRevision = 0;
			return { ok: true as const, opened: true, document: document() };
		}
		return { ok: true as const, opened: true };
	},
	async invalidatePreviewTargets(_params: { previewToken: string; identity: ActiveDocumentRequestIdentity }, options?: DesktopRequestOptions) {
		previewInvalidationMaxRequestTime = options?.maxRequestTime;
		return { ok: true as const, invalidated: true };
	},
	async pickDestination({ extension }: { extension: string }) {
		return { ok: true as const, cancelled: false, selectionId: `selection-${++selectedId}`, fileName: `report${extension}` };
	},
	async pickGraphDestination() {
		if (fixtureScenario === "typescript-picker-cancel") return { ok: true as const, cancelled: true };
		return { ok: true as const, cancelled: false, selectionId: `graph-selection-${++selectedId}`, directoryName: "typescript-output" };
	},
	async openExportedOutput({ outputId, action }: { outputId: string; action: "open" | "reveal" }) {
		if (!outputId.startsWith("mock-output-")) return { ok: false as const, error: { code: "OUTPUT", message: "Registered output missing." } };
		lastOpenedPath = action === "open" ? `${projectRoot}/typescript-output/report.ts` : `${projectRoot}/typescript-output`;
		return { ok: true as const };
	},
	async setPanelSizes({ explorerWidth, previewWidth, explorerCollapsed }: { explorerWidth: number; previewWidth: number; explorerCollapsed?: boolean }) {
		if (projectGraphViewFixture) {
			graphExplorerWidth = explorerWidth;
			graphPreviewWidth = previewWidth;
			if (explorerCollapsed !== undefined) graphExplorerCollapsed = explorerCollapsed;
		}
		return { ok: true as const, state: state() };
	},
	async saveDocument() { documentRevision++; savedText = currentText; return { ok: true as const, document: document() }; }
};

export const rpc = { request } as unknown as DesktopRPCClient & DesktopUpdaterRPCClient;

export function setWindowsExplorerPathFixture(enabled: boolean) {
	windowsExplorerPathFixture = enabled;
}

export function harnessSnapshot() {
	return {
		mockUpdaterState,
		updateStateReads,
		updateCheckCalls,
		updateCheckMaxRequestTime,
		updateDownloadCalls,
		updateDownloadMaxRequestTime,
		updateApplyCalls,
		completeUpdateDownload() {
			const complete = pendingUpdateDownload;
			pendingUpdateDownload = undefined;
			complete?.();
		},
		completeUpdateApply() {
			const complete = pendingUpdateApply;
			pendingUpdateApply = undefined;
			complete?.();
		},
		currentText,
		savedText,
		lastOpenedPath,
		lastAnalysis,
		activePath: hasActiveDocument ? activePath : null,
		projectRoot,
		generation,
		documentRevision,
		analysisRequests: [...analysisRequests],
		analysisCompletionLog: [...analysisCompletionLog],
		jobRequests: [...jobRequests],
		jobStates: [...jobs.values()].map(job => ({ operation: job.operation, status: job.status, stage: job.stage, resultKind: job.result?.kind })),
		bufferWrites: [...bufferWrites],
		previewCompletions,
		previewStartedAt: [...previewStartedAt],
		previewAutosavedAtCompletion: [...previewAutosavedAtCompletion],
		previewCompletionLog: [...previewCompletionLog],
		previewNavigationCalls: [...previewNavigationCalls],
		previewInvalidationMaxRequestTime,
		explorerCalls: [...explorerCalls],
		projectGraphCalls: [...projectGraphCalls],
		projectGraphState,
		explorerCollapsed: graphExplorerCollapsed,
		explorerWidth: graphExplorerWidth
	};
}
