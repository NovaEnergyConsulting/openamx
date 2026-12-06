<script setup lang="ts">
import { computed, onBeforeUnmount, onErrorCaptured, onMounted, ref } from "vue";
import { Handle, MarkerType, Position, VueFlow, type Edge, type NodeDragEvent } from "@vue-flow/core";
import "@vue-flow/core/dist/style.css";
import "@vue-flow/core/dist/theme-default.css";
import type {
	DesktopRPCClient,
	ProjectGraph,
	ProjectGraphNode,
	ProjectGraphPosition,
	ProjectGraphState,
	ProjectGraphViewport
} from "../../shared/rpc";

type GraphNodeData = { graphNode: ProjectGraphNode };
type FlowNode = {
	id: string;
	type: "file" | "endpoint";
	position: ProjectGraphPosition;
	data: GraphNodeData;
	width: number;
	height: number;
	ariaLabel: string;
	focusable: boolean;
	draggable: boolean;
	connectable: boolean;
	sourcePosition: Position;
	targetPosition: Position;
};
type FlowController = {
	setCenter: (x: number, y: number, options?: { zoom?: number; duration?: number }) => Promise<boolean>;
	fitView: (options?: { padding?: number; duration?: number }) => Promise<boolean>;
	getViewport: () => ProjectGraphViewport;
	zoomIn: (options?: { duration?: number }) => Promise<boolean>;
	zoomOut: (options?: { duration?: number }) => Promise<boolean>;
};

const props = defineProps<{ rpc: DesktopRPCClient; activeDocumentPath?: string }>();
const emit = defineEmits<{
	activate: [path: string];
	openExternal: [path: string];
}>();

const graph = ref<ProjectGraph | null>(null);
const loading = ref(true);
const graphError = ref("");
const graphStateError = ref("");
const saveError = ref("");
const renderError = ref("");
const flowNodes = ref<FlowNode[]>([]);
const flowEdges = ref<Edge[]>([]);
const savedPositions = ref<Record<string, ProjectGraphPosition>>({});
const viewport = ref<ProjectGraphViewport>({ x: 0, y: 0, zoom: 1 });
const graphRevision = ref("");
const defaultViewport = computed(() => ({ ...viewport.value }));

let flow: FlowController | undefined;
let viewInitialized = false;
let applyingEntryViewport = false;
let saveTimer: ReturnType<typeof setTimeout> | undefined;
let saveInProgress = false;
let saveBlocked = false;
let pendingState: ProjectGraphState | undefined;

const editableKinds = new Set(["amx", "csv", "json", "css"]);
const generatedKinds = new Set(["html-output", "pdf-output", "docx-output"]);

function normalizedPath(path: string): string {
	return path.replaceAll("\\", "/");
}

function nodeGroup(node: ProjectGraphNode): string {
	if (node.kind === "endpoint") return `~${node.endpointKind}`;
	const path = normalizedPath(node.path);
	const separator = path.lastIndexOf("/");
	return separator === -1 ? "." : path.slice(0, separator);
}

function deterministicPositions(nodes: ProjectGraphNode[]): Record<string, ProjectGraphPosition> {
	const ordered = [...nodes].sort((left, right) =>
		nodeGroup(left).localeCompare(nodeGroup(right))
		|| (left.kind === "file" && right.kind === "file"
			? normalizedPath(left.path).localeCompare(normalizedPath(right.path))
			: left.id.localeCompare(right.id))
	);
	const columns = Math.max(1, Math.ceil(Math.sqrt(ordered.length)));
	return Object.fromEntries(ordered.map((node, index) => [
		node.id,
		{ x: (index % columns) * 280, y: Math.floor(index / columns) * 170 }
	]));
}

function nodeLabel(node: ProjectGraphNode): string {
	if (node.kind === "endpoint") return `${node.endpointKind} endpoint: ${node.label}`;
	return `${node.title}, ${node.fileKind}, ${node.path}${node.snippet ? `. ${node.snippet}` : ""}`;
}

function editablePath(node: ProjectGraphNode): string | undefined {
	return node.kind === "file" && editableKinds.has(node.fileKind) ? node.path : undefined;
}

function outputPath(node: ProjectGraphNode): string | undefined {
	return node.kind === "file" && generatedKinds.has(node.fileKind) ? node.path : undefined;
}

function activateNode(node: ProjectGraphNode) {
	const path = editablePath(node);
	if (path) emit("activate", path);
	else {
		const generatedPath = outputPath(node);
		if (generatedPath) emit("openExternal", generatedPath);
	}
}

function createFlowNodes(projectGraph: ProjectGraph, state: ProjectGraphState): FlowNode[] {
	const fallback = deterministicPositions(projectGraph.nodes);
	return projectGraph.nodes.map(node => ({
		id: node.id,
		type: node.kind,
		position: state.positions[node.id] ?? fallback[node.id]!,
		data: { graphNode: node },
		width: 240,
		height: 118,
		ariaLabel: nodeLabel(node),
		focusable: true,
		draggable: true,
		connectable: false,
		sourcePosition: Position.Right,
		targetPosition: Position.Left
	}));
}

function createFlowEdges(projectGraph: ProjectGraph): Edge[] {
	const labels = new Map(projectGraph.nodes.map(node => [node.id, nodeLabel(node)]));
	return projectGraph.edges.map(edge => ({
		id: edge.id,
		source: edge.source,
		target: edge.target,
		type: "smoothstep",
		label: edge.label,
		ariaLabel: `${edge.label}: ${labels.get(edge.source) ?? edge.source} to ${labels.get(edge.target) ?? edge.target}`,
		markerEnd: MarkerType.ArrowClosed,
		selectable: false,
		focusable: false
	}));
}

async function loadGraph() {
	loading.value = true;
	graphError.value = "";
	graphStateError.value = "";
	try {
		const result = await props.rpc.request.getProjectGraph();
		if (!result.ok) {
			graphError.value = result.error.message;
			return;
		}
		graph.value = result;

		let state: ProjectGraphState = { positions: {}, viewport: { x: 0, y: 0, zoom: 1 } };
		try {
			const stateResult = await props.rpc.request.getProjectGraphState();
			if (!stateResult.ok) graphStateError.value = `Saved graph state could not be loaded: ${stateResult.error.message}`;
			else {
				graphRevision.value = stateResult.revision;
				if (stateResult.graph) state = stateResult.graph;
			}
		} catch (error) {
			graphStateError.value = `Saved graph state could not be loaded: ${error instanceof Error ? error.message : "The request failed."}`;
		}

		const validNodeIds = new Set(result.nodes.map(node => node.id));
		savedPositions.value = Object.fromEntries(
			Object.entries(state.positions).filter(([id]) => validNodeIds.has(id))
		);
		viewport.value = state.viewport;
		const visibleState = { positions: savedPositions.value, viewport: state.viewport };
		flowNodes.value = createFlowNodes(result, visibleState);
		flowEdges.value = createFlowEdges(result);
	} catch (error) {
		graphError.value = error instanceof Error ? error.message : "The project graph request failed.";
	} finally {
		loading.value = false;
	}
}

async function onPaneReady(instance: FlowController) {
	if (viewInitialized) return;
	viewInitialized = true;
	flow = instance;
	if (!graph.value?.nodes.length) return;

	applyingEntryViewport = true;
	const activePath = props.activeDocumentPath ? normalizedPath(props.activeDocumentPath) : "";
	const activeNode = activePath
		? flowNodes.value.find(node => node.data.graphNode.kind === "file"
			&& normalizedPath(node.data.graphNode.path) === activePath)
		: undefined;
	if (activeNode) {
		await instance.setCenter(activeNode.position.x + 120, activeNode.position.y + 59, { zoom: 1, duration: 0 });
	} else {
		await instance.fitView({ padding: 0.18, duration: 0 });
	}
	applyingEntryViewport = false;
}

function currentPositions(): Record<string, ProjectGraphPosition> {
	const ids = new Set(flowNodes.value.map(node => node.id));
	return Object.fromEntries(Object.entries(savedPositions.value).filter(([id]) => ids.has(id)));
}

function validateState(state: ProjectGraphState): string | undefined {
	const entries = Object.entries(state.positions);
	if (entries.length > 10_000) return "The graph has more than 10,000 saved node positions; layout changes were not saved.";
	if (entries.some(([, position]) => !Number.isFinite(position.x) || !Number.isFinite(position.y)
		|| Math.abs(position.x) > 1_000_000 || Math.abs(position.y) > 1_000_000)) {
		return "A node position is outside the supported graph-state bounds; layout changes were not saved.";
	}
	const view = state.viewport;
	if (!Number.isFinite(view.x) || !Number.isFinite(view.y) || Math.abs(view.x) > 1_000_000
		|| Math.abs(view.y) > 1_000_000 || !Number.isFinite(view.zoom) || view.zoom < 0.1 || view.zoom > 4) {
		return "The graph viewport is outside the supported graph-state bounds; view changes were not saved.";
	}
	return undefined;
}

function scheduleSave(state: ProjectGraphState) {
	const invalid = validateState(state);
	if (invalid) {
		saveError.value = invalid;
		return;
	}
	if (!graphRevision.value || saveBlocked) return;
	saveError.value = "";
	pendingState = state;
	if (saveTimer) clearTimeout(saveTimer);
	saveTimer = setTimeout(() => {
		saveTimer = undefined;
		void writePendingState();
	}, 250);
}

async function writePendingState() {
	if (saveInProgress || !pendingState || saveBlocked) return;
	saveInProgress = true;
	try {
		while (pendingState && !saveBlocked) {
			const next = pendingState;
			pendingState = undefined;
			let result: Awaited<ReturnType<typeof props.rpc.request.setProjectGraphState>>;
			try {
				result = await props.rpc.request.setProjectGraphState({
					graph: next,
					expectedRevision: graphRevision.value
				});
			} catch (error) {
				saveError.value = `Graph state could not be saved: ${error instanceof Error ? error.message : "The request failed."}`;
				saveBlocked = true;
				return;
			}
			if (!result.ok) {
				saveError.value = `Graph state could not be saved: ${result.error.message}`;
				saveBlocked = true;
				return;
			}
			graphRevision.value = result.revision;
			savedPositions.value = result.graph.positions;
			viewport.value = result.graph.viewport;
		}
	} finally {
		saveInProgress = false;
		if (pendingState && !saveBlocked) void writePendingState();
	}
}

function saveViewport() {
	if (!flow || applyingEntryViewport) return;
	scheduleSave({ positions: currentPositions(), viewport: flow.getViewport() });
}

async function zoomIn() {
	if (!flow) return;
	await flow.zoomIn({ duration: 0 });
	saveViewport();
}

async function zoomOut() {
	if (!flow) return;
	await flow.zoomOut({ duration: 0 });
	saveViewport();
}

async function fitProjectGraph() {
	if (!flow) return;
	await flow.fitView({ padding: 0.18, duration: 0 });
	saveViewport();
}

function saveNodePosition({ node }: NodeDragEvent) {
	const positions = currentPositions();
	positions[node.id] = { x: node.position.x, y: node.position.y };
	const nextViewport = flow?.getViewport() ?? viewport.value;
	scheduleSave({ positions, viewport: nextViewport });
}

function onRenderError(error: unknown) {
	renderError.value = `Graph view could not render: ${error instanceof Error ? error.message : "An unexpected rendering error occurred."}`;
	return false;
}

onErrorCaptured(onRenderError);
onMounted(() => { void loadGraph(); });
onBeforeUnmount(() => {
	if (saveTimer) clearTimeout(saveTimer);
	if (pendingState) void writePendingState();
});
</script>

<template>
	<section class="project-graph-view" aria-label="Project graph">
		<p v-if="loading" class="graph-feedback" role="status" aria-live="polite">Loading project graph…</p>
		<p v-else-if="graphError" class="graph-feedback graph-error" role="alert">{{ graphError }}</p>
		<template v-else-if="graph">
			<p v-if="renderError" class="graph-feedback graph-error" role="alert">{{ renderError }}</p>
			<p v-if="graphStateError" class="graph-feedback graph-error" role="alert">{{ graphStateError }}</p>
			<p v-if="saveError" class="graph-feedback graph-error" role="alert">{{ saveError }}</p>
			<div v-if="graph.nodes.length" class="project-graph-canvas" role="region" aria-label="Project graph canvas">
				<VueFlow
					:nodes="flowNodes"
					:edges="flowEdges"
					:default-viewport="defaultViewport"
					:min-zoom="0.1"
					:max-zoom="4"
					:fit-view-on-init="false"
					:nodes-focusable="true"
					:edges-focusable="false"
					:nodes-connectable="false"
					:disable-keyboard-a11y="false"
					@pane-ready="onPaneReady"
					@node-drag-stop="saveNodePosition"
					@move-end="saveViewport"
				>
					<template #node-file="{ data }">
						<Handle type="target" :position="Position.Left" :connectable="false" />
						<button
							v-if="data.graphNode.kind === 'file' && (editableKinds.has(data.graphNode.fileKind) || generatedKinds.has(data.graphNode.fileKind))"
							type="button"
							class="project-graph-node-action"
							:aria-label="editableKinds.has(data.graphNode.fileKind) ? `Open ${data.graphNode.title}, ${data.graphNode.path}` : `Open externally ${data.graphNode.title}, ${data.graphNode.path}`"
							@click.stop="activateNode(data.graphNode)"
						>
							<strong>{{ data.graphNode.title }}</strong>
							<span class="graph-node-path">{{ data.graphNode.path }} · {{ data.graphNode.fileKind }}</span>
							<span v-if="data.graphNode.snippet" class="graph-node-snippet">{{ data.graphNode.snippet }}</span>
						</button>
						<div v-else-if="data.graphNode.kind === 'file'" class="project-graph-node-readonly">
							<strong>{{ data.graphNode.title }}</strong>
							<span class="graph-node-path">{{ data.graphNode.path }} · {{ data.graphNode.fileKind }}</span>
							<span v-if="data.graphNode.snippet" class="graph-node-snippet">{{ data.graphNode.snippet }}</span>
						</div>
						<Handle type="source" :position="Position.Right" :connectable="false" />
					</template>
					<template #node-endpoint="{ data }">
						<Handle type="target" :position="Position.Left" :connectable="false" />
						<div class="project-graph-endpoint">
							<strong>{{ data.graphNode.kind === "endpoint" ? data.graphNode.endpointKind : "" }}</strong>
							<span>{{ data.graphNode.kind === "endpoint" ? data.graphNode.label : "" }}</span>
						</div>
						<Handle type="source" :position="Position.Right" :connectable="false" />
					</template>
				</VueFlow>
				<div class="project-graph-controls" role="group" aria-label="Graph controls">
					<button type="button" aria-label="Zoom in" title="Zoom in" @click="zoomIn">+</button>
					<button type="button" aria-label="Zoom out" title="Zoom out" @click="zoomOut">-</button>
					<button type="button" aria-label="Fit project graph" title="Fit project graph" @click="fitProjectGraph">Fit</button>
				</div>
			</div>
			<p v-else class="graph-feedback" role="status">This project has no graph nodes.</p>
			<ul v-if="graph.issues.length" class="project-graph-issues" aria-label="Project graph issues">
				<li v-for="(issue, index) in graph.issues" :key="`${issue.code}-${issue.path}-${index}`">
					<span><strong>{{ issue.code }}</strong> · {{ issue.path }} · {{ issue.message }}</span>
					<button type="button" @click="emit('activate', issue.path)">Open affected file</button>
				</li>
			</ul>
		</template>
	</section>
</template>
