import type { RPCSchema } from "electrobun/main";

export interface PingResponse {
	nonce: string;
	runtime: "bun";
	version: string;
}

export interface DesktopRPCError { code: string; message: string; }
export type DesktopRPCResponse<T> = { ok: true } & T | { ok: false; error: DesktopRPCError };
export type DesktopUpdaterState =
	| { status: "not-checked" }
	| { status: "checking" }
	| { status: "up-to-date"; version: string }
	| { status: "available"; version: string }
	| { status: "downloading"; version: string }
	| { status: "ready"; version: string }
	| { status: "unsupported"; reason: "development" | "channel" | "authority" | "identity" | "configuration" }
	| { status: "failed"; operation: "check" | "download"; code: "UPDATE_CHECK_FAILED" | "UPDATE_DOWNLOAD_FAILED"; message: string };
export type DesktopUpdaterApplyResult =
	| { status: "applied" }
	| { status: "busy" }
	| { status: "cancelled" }
	| { status: "failed"; message: string }
	| { status: "not-ready" };
export interface DesktopRequestOptions { maxRequestTime?: number; }
export type ProjectCreationIntent = "standard" | "guide";
export type DocumentKind = "amx" | "csv" | "json" | "css" | "settings" | "external-data" | "html-output" | "pdf-output" | "docx-output";
export type ProjectFileKind = Exclude<DocumentKind, "external-data">;
export interface ProjectFile { path: string; kind: ProjectFileKind; }
export interface ProjectGraph {
	nodes: ProjectGraphNode[];
	edges: ProjectGraphEdge[];
	issues: ProjectGraphIssue[];
}
export type ProjectGraphNode = ProjectFileGraphNode;
export interface ProjectFileGraphNode {
	id: string;
	kind: "file";
	path: string;
	fileKind: ProjectFileKind;
	title: string;
	snippet?: string;
}
export interface ProjectGraphEdge {
	id: string;
	source: string;
	target: string;
	relationship: "import" | "data-input";
	label: string;
}
export interface ProjectGraphIssue {
	code: string;
	path: string;
	message: string;
}
export interface ProjectGraphPosition { x: number; y: number; }
export interface ProjectGraphViewport { x: number; y: number; zoom: number; }
export interface ProjectGraphState {
	positions: Record<string, ProjectGraphPosition>;
	viewport: ProjectGraphViewport;
}
export interface TrashItem { id: string; path: string; itemType: "file" | "folder"; kind: ProjectFileKind | "folder"; }
export interface ProjectItemBatchRequest { paths: string[]; destinationFolder: string; }
export interface ProjectItemOperationResult { state: WorkbenchState; warnings?: string[]; }
export interface RecoveryItem { path: string; kind: "amx" | "csv" | "json" | "css"; }
export interface OpenDocument { path: string; kind: DocumentKind; text: string; diskHash: string; dirty: boolean; conflict: boolean; revision: number; external?: boolean; label?: string; inputName?: string; dataFormat?: "json" | "csv"; }
export interface TabState { path: string; kind: DocumentKind; dirty: boolean; conflict: boolean; revision: number; label?: string; }
export interface ActiveDocumentRequestIdentity {
	canonicalActiveUri: string;
	projectGeneration: number;
	documentRevision: number;
	inputSettingsRevision: number;
}
export interface DesktopJobIdentity extends ActiveDocumentRequestIdentity { jobId: number; }
export type DesktopJobOperation = "run" | "preview" | "html" | "pdf" | "docx" | "export-data" | "discover-outputs" | "validate-data" | "transpile";
export type DesktopExportAction = "open" | "reveal";
export type DesktopJobStatus = "running" | "committing" | "succeeded" | "failed" | "cancelled" | "superseded";
export interface DataInputSchema {
	name: string;
	type: string;
	acceptedFormats: Array<"json" | "csv">;
	measurement?: { dimension: string; visibleUnits: string[] };
	fields?: Array<{
		name: string;
		type: string;
		optional: boolean;
		hasDefault: boolean;
		measurement?: { dimension: string; visibleUnits: string[] };
	}>;
	truncated?: boolean;
}
export interface DataOutputSchema {
	name: string;
	type: string;
	formats: Array<"json" | "csv">;
	measurements?: Array<{ path: string; dimension: string; visibleUnits: string[] }>;
	truncated?: boolean;
}
export interface DesktopJobResult {
	kind: "run" | "preview" | "export" | "data-validation" | "output-discovery" | "typescript-graph";
	summary?: RunSummary;
	html?: string;
	previewToken?: string;
	path?: string;
	bytes?: number;
	valid?: boolean;
	schema?: DataInputSchema;
	outputs?: DataOutputSchema[];
	outputsTruncated?: boolean;
	name?: string;
	outputId?: string;
	fileName?: string;
	outputDirectoryName?: string;
	entryFileName?: string;
	moduleCount?: number;
}
export interface DesktopGraphPreview {
	outputDirectoryName: string;
	entryOutputPath: string;
	modulePaths: string[];
	moduleCount: number;
	bytes: number;
	overwritePaths: string[];
}
export interface DesktopOutputPathState {
	outputPath: string;
	state: "staged" | "published" | "restored" | "unrecovered";
	detail?: string;
}
export interface DesktopJobSnapshot {
	identity: DesktopJobIdentity;
	operation: DesktopJobOperation;
	status: DesktopJobStatus;
	cleanupPending: boolean;
	stage?: string;
	result?: DesktopJobResult;
	graphPreview?: DesktopGraphPreview;
	outputPathStates?: DesktopOutputPathState[];
	diagnostics: TextDiagnostic[];
}
export interface WorkbenchState { tabs: TabState[]; active?: string; generation: number; inputSettingsRevision: number; requestIdentity?: ActiveDocumentRequestIdentity; }
export type TransitionAction = "save-all" | "discard-all" | "cancel";
export interface RecentProject { root: string; active?: string; explorerWidth?: number; previewWidth?: number; explorerCollapsed?: boolean; }
export interface TextDiagnostic { code: string; message: string; file?: string; line?: number; column?: number; inputName?: string; dataPath?: string; dataLine?: number; dataColumn?: number; }
export interface TextAnalysis {
	diagnostics: TextDiagnostic[];
	completions: string[];
	highlights?: Array<{ from: number; to: number; kind: "keyword" | "declaration" | "reference" | "field" | "type" | "literal" }>;
	inlayHints?: Array<{ from: number; to: number; label: string }>;
	signatureHelp?: {
		signatures: Array<{ label: string; parameters: string[] }>;
		activeSignature: number;
		activeParameter: number;
	};
	folding?: Array<{ from: number; to: number }>;
	symbols?: Array<{ from: number; to: number; file: string; name: string; kind: string; detail: string; declaration: boolean; target: { file: string; from: number; to: number }; parent?: { file: string; from: number; to: number }; origin?: string }>;
	actions?: Array<{ from: number; to: number; expected: string; replacement: string; title: string; code: string; revision: number }>;
}
export interface DesktopWorkspaceSymbol {
	name: string;
	kind: string;
	detail: string;
	file: string;
	from: number;
	to: number;
}
export interface RunSummary { values: Array<{ name: string; value: string | number | boolean | null }>; }
export interface InputConfiguration {
	inputs: Array<{ name: string; type: string; source: "project" | "local" | "per-run" | "missing"; status: "valid" | "unvalidated" | "missing" | "invalid"; line?: number; column?: number }>;
	diagnostics: TextDiagnostic[];
	revisions?: { local: string; project: string };
}
export type ReportSettingKey = "organization" | "logo" | "logoAlt" | "stylesheet" | "accent" | "author" | "status" | "classification" | "footer" | "sourceVisible" | "imageWidth";
export type ReportSettingsValues = Partial<Record<ReportSettingKey, string | boolean | null>>;
export interface ReportSettingsSnapshot {
	project: ReportSettingsValues;
	document: ReportSettingsValues;
	effective: ReportSettingsValues;
	projectRevision: string;
	documentRevision: number;
	accentFallback: boolean;
	diagnostics: TextDiagnostic[];
}

export interface DesktopRPCClient {
	request: {
		ping(params: { nonce: string }): Promise<PingResponse>;
		openProject(params: { path: string }): Promise<DesktopRPCResponse<{ root: string }>>;
		createProject(params: { path: string; action?: TransitionAction; intent?: ProjectCreationIntent }): Promise<DesktopRPCResponse<{ root: string; document: OpenDocument; state: WorkbenchState }>>;
		pickCreateProject(params?: { intent?: ProjectCreationIntent }, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<{ cancelled: boolean; root?: string }>>;
		pickProject(params?: Record<string, never>, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<{ cancelled: boolean; root?: string }>>;
		pickDocument(params?: Record<string, never>, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<{ cancelled: boolean; document?: OpenDocument }>>;
		pickDestination(params: { extension: ".html" | ".pdf" | ".docx" | ".json" | ".csv"; fileName: string }, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<{ cancelled: boolean; selectionId?: string; fileName?: string }>>;
		pickGraphDestination(params?: Record<string, never>, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<{ cancelled: boolean; selectionId?: string; directoryName?: string }>>;
		openExportedOutput(params: { outputId: string; action: DesktopExportAction }): Promise<DesktopRPCResponse<Record<string, never>>>;
		openDocument(params: { path: string }): Promise<DesktopRPCResponse<{ document: OpenDocument }>>;
		selectTab(params: { path: string }): Promise<DesktopRPCResponse<{ document: OpenDocument }>>;
		getWorkbench(): Promise<DesktopRPCResponse<{ state: WorkbenchState }>>;
		getProjectContext(): Promise<DesktopRPCResponse<{ root?: string; state: WorkbenchState }>>;
		setInputSettings(params: { inputMappings: string[]; validation: "aggregate" | "fail-fast" }): Promise<DesktopRPCResponse<{ state: WorkbenchState }>>;
		pickInputMapping(params: { name: string; expectedRevision: string }, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<{ configuration: InputConfiguration; state: WorkbenchState }>>;
		clearInputMapping(params: { name: string; scope: "session" | "local" | "project"; expectedRevision?: string }): Promise<DesktopRPCResponse<{ configuration: InputConfiguration; state: WorkbenchState }>>;
		promoteInputMapping(params: { name: string; expectedLocalRevision: string; expectedProjectRevision: string }): Promise<DesktopRPCResponse<{ configuration: InputConfiguration; state: WorkbenchState }>>;
		openMappedInput(params: { name: string }): Promise<DesktopRPCResponse<{ document: OpenDocument; inputName?: string; schema?: DataInputSchema; diagnostics?: TextDiagnostic[] }>>;
		getReportSettings(): Promise<DesktopRPCResponse<{ settings: ReportSettingsSnapshot }>>;
		pickReportLogo(params: Record<string, never>, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<{ cancelled: boolean; path?: string }>>;
		pickReportStylesheet(params: Record<string, never>, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<{ cancelled: boolean; path?: string }>>;
		setProjectReportSettings(params: { values: ReportSettingsValues; expectedRevision: string }): Promise<DesktopRPCResponse<{ settings: ReportSettingsSnapshot; state: WorkbenchState }>>;
		setDocumentReportSettings(params: { values: ReportSettingsValues; expectedRevision: number }): Promise<DesktopRPCResponse<{ settings: ReportSettingsSnapshot; document: OpenDocument; state: WorkbenchState }>>;
		setAutosave(params: { enabled: boolean; delayMs: number }): Promise<DesktopRPCResponse<{ enabled: boolean; delayMs: number }>>;
		startJob(params: { operation: DesktopJobOperation; identity: ActiveDocumentRequestIdentity; selectionId?: string; graphSelectionId?: string; inputInspection?: { name: string; format: "json" | "csv"; text: string }; dataOutput?: { name: string; format: "json" | "csv" } }): Promise<DesktopRPCResponse<{ job: DesktopJobSnapshot }>>;
		openPreviewTarget(params: { targetId: string; previewToken: string; identity: ActiveDocumentRequestIdentity }): Promise<DesktopRPCResponse<{ opened: boolean; cancelled?: boolean; document?: OpenDocument }>>;
		invalidatePreviewTargets(params: { previewToken: string; identity: ActiveDocumentRequestIdentity }, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<{ invalidated: boolean }>>;
		getJob(params: { jobId: number }): Promise<DesktopRPCResponse<{ job: DesktopJobSnapshot }>>;
		cancelJob(params: { jobId: number }): Promise<DesktopRPCResponse<{ job: DesktopJobSnapshot }>>;
		prepareTransition(params: { action: TransitionAction }): Promise<DesktopRPCResponse<{ ready: boolean; state: WorkbenchState }>>;
		confirmQuit(): Promise<DesktopRPCResponse<{ ready: boolean }>>;
		getRecents(): Promise<DesktopRPCResponse<{ projects: RecentProject[] }>>;
		clearSession(): Promise<DesktopRPCResponse<{ projects: RecentProject[] }>>;
		getRecovery(): Promise<DesktopRPCResponse<{ available: boolean; root?: string; items: RecoveryItem[] }>>;
		resolveRecovery(params: { action: "restore" | "discard" }): Promise<DesktopRPCResponse<{ root?: string; state: WorkbenchState }>>;
		restoreProject(params: { root: string }): Promise<DesktopRPCResponse<{ root: string; state: WorkbenchState }>>;
		setPanelSizes(params: { explorerWidth: number; previewWidth: number; explorerCollapsed?: boolean }): Promise<DesktopRPCResponse<{ state: WorkbenchState }>>;
		closeTab(params: { path: string; action: "save" | "discard" | "cancel" }): Promise<DesktopRPCResponse<{ state: WorkbenchState }>>;
		reloadTab(params: { action: "discard" | "cancel" }): Promise<DesktopRPCResponse<{ document: OpenDocument }>>;
		listProjectFiles(): Promise<DesktopRPCResponse<{ files: ProjectFile[]; folders: string[] }>>;
		getProjectGraph(params?: Record<string, never>, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<ProjectGraph>>;
		getProjectGraphState(): Promise<DesktopRPCResponse<{ graph?: ProjectGraphState; revision: string }>>;
		setProjectGraphState(params: { graph: ProjectGraphState; expectedRevision: string }): Promise<DesktopRPCResponse<{ graph: ProjectGraphState; revision: string }>>;
		createProjectFile(params: { path: string; kind: "amx" | "csv" | "json" | "css" }): Promise<DesktopRPCResponse<{ document: OpenDocument; state: WorkbenchState }>>;
		createProjectFolder(params: { path: string }): Promise<DesktopRPCResponse<{ state: WorkbenchState }>>;
		duplicateProjectFile(params: { source: string; destination: string }): Promise<DesktopRPCResponse<{ document: OpenDocument; state: WorkbenchState }>>;
		moveProjectFile(params: { source: string; destination: string }): Promise<DesktopRPCResponse<{ state: WorkbenchState }>>;
		deleteProjectFile(params: { path: string; confirmOutboundImports?: boolean }): Promise<DesktopRPCResponse<{ state: WorkbenchState }>>;
		renameProjectItem(params: { path: string; name: string }): Promise<DesktopRPCResponse<ProjectItemOperationResult>>;
		copyProjectItems(params: ProjectItemBatchRequest): Promise<DesktopRPCResponse<ProjectItemOperationResult>>;
		moveProjectItems(params: ProjectItemBatchRequest): Promise<DesktopRPCResponse<ProjectItemOperationResult>>;
		trashProjectItems(params: { paths: string[]; confirmOutboundImports?: boolean }): Promise<DesktopRPCResponse<ProjectItemOperationResult>>;
		openProjectItem(params: { path: string; action: "open" | "reveal" }): Promise<DesktopRPCResponse<{ opened: boolean }>>;
		listTrash(): Promise<DesktopRPCResponse<{ items: TrashItem[] }>>;
		restoreTrash(params: { id: string }): Promise<DesktopRPCResponse<{ state: WorkbenchState }>>;
		emptyTrash(): Promise<DesktopRPCResponse<{ state: WorkbenchState }>>;
		readDocument(): Promise<DesktopRPCResponse<{ document: OpenDocument }>>;
		updateBuffer(params: { text: string; path?: string; sequence?: number }): Promise<DesktopRPCResponse<{ document: OpenDocument }>>;
		saveDocument(): Promise<DesktopRPCResponse<{ document: OpenDocument }>>;
		formatBuffer(): Promise<DesktopRPCResponse<{ text: string }>>;
		analyzeBuffer(params?: { path?: string; revision?: number; cursorOffset?: number }): Promise<DesktopRPCResponse<{ analysis: TextAnalysis }>>;
		workspaceSymbols(params: { query: string; projectGeneration: number; requestId: number }): Promise<DesktopRPCResponse<{ query: string; projectGeneration: number; requestId: number; symbols: DesktopWorkspaceSymbol[] }>>;
		renameSymbol(params: { offset: number; newName: string; expectedRevision: number }): Promise<DesktopRPCResponse<{ document: OpenDocument; state: WorkbenchState }>>;
		getInputConfiguration(params?: { inputMappings?: string[] }): Promise<DesktopRPCResponse<{ configuration: InputConfiguration }>>;
		runBuffer(params?: { inputMappings?: string[]; validation?: "aggregate" | "fail-fast" }): Promise<DesktopRPCResponse<{ summary: RunSummary; diagnostics: TextAnalysis["diagnostics"] }>>;
		previewBuffer(params?: { inputMappings?: string[]; validation?: "aggregate" | "fail-fast" }): Promise<DesktopRPCResponse<{ html: string; previewToken?: string; diagnostics: TextAnalysis["diagnostics"] }>>;
	};
}

export interface DesktopUpdaterRPCClient {
	request: {
		getUpdateState(): Promise<DesktopRPCResponse<{ state: DesktopUpdaterState }>>;
		checkForUpdates(params?: Record<string, never>, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<{ state: DesktopUpdaterState }>>;
		downloadUpdate(params?: Record<string, never>, options?: DesktopRequestOptions): Promise<DesktopRPCResponse<{ state: DesktopUpdaterState }>>;
		applyUpdate(): Promise<DesktopRPCResponse<{ result: DesktopUpdaterApplyResult; state: DesktopUpdaterState }>>;
	};
}

export function createPingResponse(nonce: string, version: string): PingResponse {
	return { nonce, runtime: "bun", version };
}

export type DesktopRPCSchema = {
	bun: RPCSchema<{
		requests: {
			ping: {
				params: { nonce: string };
				response: PingResponse;
			};
			getUpdateState: { params: Record<string, never>; response: DesktopRPCResponse<{ state: DesktopUpdaterState }> };
			checkForUpdates: { params: Record<string, never>; response: DesktopRPCResponse<{ state: DesktopUpdaterState }> };
			downloadUpdate: { params: Record<string, never>; response: DesktopRPCResponse<{ state: DesktopUpdaterState }> };
			applyUpdate: { params: Record<string, never>; response: DesktopRPCResponse<{ result: DesktopUpdaterApplyResult; state: DesktopUpdaterState }> };
			openProject: { params: { path: string }; response: DesktopRPCResponse<{ root: string }> };
			createProject: { params: { path: string; action?: TransitionAction; intent?: ProjectCreationIntent }; response: DesktopRPCResponse<{ root: string; document: OpenDocument; state: WorkbenchState }> };
			pickCreateProject: { params: { intent?: ProjectCreationIntent }; response: DesktopRPCResponse<{ cancelled: boolean; root?: string }> };
			pickProject: { params: Record<string, never>; response: DesktopRPCResponse<{ cancelled: boolean; root?: string }> };
			pickDocument: { params: Record<string, never>; response: DesktopRPCResponse<{ cancelled: boolean; document?: OpenDocument }> };
			pickDestination: { params: { extension: ".html" | ".pdf" | ".docx" | ".json" | ".csv"; fileName: string }; response: DesktopRPCResponse<{ cancelled: boolean; selectionId?: string; fileName?: string }> };
			pickGraphDestination: { params: Record<string, never>; response: DesktopRPCResponse<{ cancelled: boolean; selectionId?: string; directoryName?: string }> };
			openExportedOutput: { params: { outputId: string; action: DesktopExportAction }; response: DesktopRPCResponse<Record<string, never>> };
			openDocument: { params: { path: string }; response: DesktopRPCResponse<{ document: OpenDocument }> };
			selectTab: { params: { path: string }; response: DesktopRPCResponse<{ document: OpenDocument }> };
			getWorkbench: { params: Record<string, never>; response: DesktopRPCResponse<{ state: WorkbenchState }> };
			getProjectContext: { params: Record<string, never>; response: DesktopRPCResponse<{ root?: string; state: WorkbenchState }> };
			setInputSettings: { params: { inputMappings: string[]; validation: "aggregate" | "fail-fast" }; response: DesktopRPCResponse<{ state: WorkbenchState }> };
			pickInputMapping: { params: { name: string; expectedRevision: string }; response: DesktopRPCResponse<{ configuration: InputConfiguration; state: WorkbenchState }> };
			clearInputMapping: { params: { name: string; scope: "session" | "local" | "project"; expectedRevision?: string }; response: DesktopRPCResponse<{ configuration: InputConfiguration; state: WorkbenchState }> };
			promoteInputMapping: { params: { name: string; expectedLocalRevision: string; expectedProjectRevision: string }; response: DesktopRPCResponse<{ configuration: InputConfiguration; state: WorkbenchState }> };
			openMappedInput: { params: { name: string }; response: DesktopRPCResponse<{ document: OpenDocument; inputName?: string; schema?: DataInputSchema; diagnostics?: TextDiagnostic[] }> };
			getReportSettings: { params: Record<string, never>; response: DesktopRPCResponse<{ settings: ReportSettingsSnapshot }> };
			pickReportLogo: { params: Record<string, never>; response: DesktopRPCResponse<{ cancelled: boolean; path?: string }> };
			pickReportStylesheet: { params: Record<string, never>; response: DesktopRPCResponse<{ cancelled: boolean; path?: string }> };
			setProjectReportSettings: { params: { values: ReportSettingsValues; expectedRevision: string }; response: DesktopRPCResponse<{ settings: ReportSettingsSnapshot; state: WorkbenchState }> };
			setDocumentReportSettings: { params: { values: ReportSettingsValues; expectedRevision: number }; response: DesktopRPCResponse<{ settings: ReportSettingsSnapshot; document: OpenDocument; state: WorkbenchState }> };
			setAutosave: { params: { enabled: boolean; delayMs: number }; response: DesktopRPCResponse<{ enabled: boolean; delayMs: number }> };
			startJob: { params: { operation: DesktopJobOperation; identity: ActiveDocumentRequestIdentity; selectionId?: string; graphSelectionId?: string; inputInspection?: { name: string; format: "json" | "csv"; text: string }; dataOutput?: { name: string; format: "json" | "csv" } }; response: DesktopRPCResponse<{ job: DesktopJobSnapshot }> };
			openPreviewTarget: { params: { targetId: string; previewToken: string; identity: ActiveDocumentRequestIdentity }; response: DesktopRPCResponse<{ opened: boolean; cancelled?: boolean; document?: OpenDocument }> };
			invalidatePreviewTargets: { params: { previewToken: string; identity: ActiveDocumentRequestIdentity }; response: DesktopRPCResponse<{ invalidated: boolean }> };
			getJob: { params: { jobId: number }; response: DesktopRPCResponse<{ job: DesktopJobSnapshot }> };
			cancelJob: { params: { jobId: number }; response: DesktopRPCResponse<{ job: DesktopJobSnapshot }> };
			prepareTransition: { params: { action: TransitionAction }; response: DesktopRPCResponse<{ ready: boolean; state: WorkbenchState }> };
			confirmQuit: { params: Record<string, never>; response: DesktopRPCResponse<{ ready: boolean }> };
			getRecents: { params: Record<string, never>; response: DesktopRPCResponse<{ projects: RecentProject[] }> };
			clearSession: { params: Record<string, never>; response: DesktopRPCResponse<{ projects: RecentProject[] }> };
			getRecovery: { params: Record<string, never>; response: DesktopRPCResponse<{ available: boolean; root?: string; items: RecoveryItem[] }> };
			resolveRecovery: { params: { action: "restore" | "discard" }; response: DesktopRPCResponse<{ root?: string; state: WorkbenchState }> };
			restoreProject: { params: { root: string }; response: DesktopRPCResponse<{ root: string; state: WorkbenchState }> };
			setPanelSizes: { params: { explorerWidth: number; previewWidth: number; explorerCollapsed?: boolean }; response: DesktopRPCResponse<{ state: WorkbenchState }> };
			closeTab: { params: { path: string; action: "save" | "discard" | "cancel" }; response: DesktopRPCResponse<{ state: WorkbenchState }> };
			reloadTab: { params: { action: "discard" | "cancel" }; response: DesktopRPCResponse<{ document: OpenDocument }> };
			listProjectFiles: { params: Record<string, never>; response: DesktopRPCResponse<{ files: ProjectFile[]; folders: string[] }> };
			getProjectGraph: { params: Record<string, never>; response: DesktopRPCResponse<ProjectGraph> };
			getProjectGraphState: { params: Record<string, never>; response: DesktopRPCResponse<{ graph?: ProjectGraphState; revision: string }> };
			setProjectGraphState: { params: { graph: ProjectGraphState; expectedRevision: string }; response: DesktopRPCResponse<{ graph: ProjectGraphState; revision: string }> };
			createProjectFile: { params: { path: string; kind: "amx" | "csv" | "json" | "css" }; response: DesktopRPCResponse<{ document: OpenDocument; state: WorkbenchState }> };
			createProjectFolder: { params: { path: string }; response: DesktopRPCResponse<{ state: WorkbenchState }> };
			duplicateProjectFile: { params: { source: string; destination: string }; response: DesktopRPCResponse<{ document: OpenDocument; state: WorkbenchState }> };
			moveProjectFile: { params: { source: string; destination: string }; response: DesktopRPCResponse<{ state: WorkbenchState }> };
			deleteProjectFile: { params: { path: string; confirmOutboundImports?: boolean }; response: DesktopRPCResponse<{ state: WorkbenchState }> };
			renameProjectItem: { params: { path: string; name: string }; response: DesktopRPCResponse<ProjectItemOperationResult> };
			copyProjectItems: { params: ProjectItemBatchRequest; response: DesktopRPCResponse<ProjectItemOperationResult> };
			moveProjectItems: { params: ProjectItemBatchRequest; response: DesktopRPCResponse<ProjectItemOperationResult> };
			trashProjectItems: { params: { paths: string[]; confirmOutboundImports?: boolean }; response: DesktopRPCResponse<ProjectItemOperationResult> };
			openProjectItem: { params: { path: string; action: "open" | "reveal" }; response: DesktopRPCResponse<{ opened: boolean }> };
			listTrash: { params: Record<string, never>; response: DesktopRPCResponse<{ items: TrashItem[] }> };
			restoreTrash: { params: { id: string }; response: DesktopRPCResponse<{ state: WorkbenchState }> };
			emptyTrash: { params: Record<string, never>; response: DesktopRPCResponse<{ state: WorkbenchState }> };
			readDocument: { params: Record<string, never>; response: DesktopRPCResponse<{ document: OpenDocument }> };
			updateBuffer: { params: { text: string; path?: string; sequence?: number }; response: DesktopRPCResponse<{ document: OpenDocument }> };
			saveDocument: { params: Record<string, never>; response: DesktopRPCResponse<{ document: OpenDocument }> };
			formatBuffer: { params: Record<string, never>; response: DesktopRPCResponse<{ text: string }> };
			analyzeBuffer: { params: { path?: string; revision?: number; cursorOffset?: number }; response: DesktopRPCResponse<{ analysis: TextAnalysis }> };
			workspaceSymbols: { params: { query: string; projectGeneration: number; requestId: number }; response: DesktopRPCResponse<{ query: string; projectGeneration: number; requestId: number; symbols: DesktopWorkspaceSymbol[] }> };
			renameSymbol: { params: { offset: number; newName: string; expectedRevision: number }; response: DesktopRPCResponse<{ document: OpenDocument; state: WorkbenchState }> };
			runBuffer: { params: { inputMappings?: string[]; validation?: "aggregate" | "fail-fast" }; response: DesktopRPCResponse<{ summary: RunSummary; diagnostics: TextAnalysis["diagnostics"] }> };
			getInputConfiguration: { params: { inputMappings?: string[] }; response: DesktopRPCResponse<{ configuration: InputConfiguration }> };
			previewBuffer: { params: { inputMappings?: string[]; validation?: "aggregate" | "fail-fast" }; response: DesktopRPCResponse<{ html: string; previewToken?: string; diagnostics: TextAnalysis["diagnostics"] }> };
		};
	}>;
	webview: RPCSchema;
};