<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { ChevronDown, ChevronRight, Ellipsis, File as FileIcon, Folder, FolderOpen, Network, PanelLeftClose, PanelLeftOpen, Search } from "@lucide/vue";
import { TreeItem, TreeRoot, type TreeItemSelectEvent } from "reka-ui";
import type { ProjectFile, WorkbenchState } from "../../shared/rpc";

type EditableKind = "amx" | "csv" | "json" | "css";
type ExplorerMenu = { kind: "actions" | "file" | "folder"; path?: string; fileKind?: ProjectFile["kind"]; x: number; y: number };
type ExplorerFolder = { path: string; name: string; folders: ExplorerFolder[]; files: ProjectFile[] };
type ExplorerTreeItem = { key: string; kind: "folder" | "file"; path: string; name: string; file?: ProjectFile; children?: ExplorerTreeItem[] };
type ExplorerClipboardMode = "copy" | "cut" | null;

const props = defineProps<{
	files: ProjectFile[];
	folders: string[];
	workbench: WorkbenchState;
	canMoveActive: boolean;
	graphMode: boolean;
	collapsed: boolean;
	clipboardPaths: string[];
	clipboardMode: ExplorerClipboardMode;
	deleteBusy: boolean;
	deleteWarning: string;
	deleteError: string;
	deleteCompletedRevision: number;
}>();
const emit = defineEmits<{
	open: [path: string]; createFile: [kind: EditableKind, folder: string]; createFolder: [folder: string];
	duplicateActive: []; duplicateFile: [path: string]; renameProjectItem: [path: string, name: string];
	cutItems: [paths: string[]]; copyItems: [paths: string[]]; pasteItems: [destinationFolder: string];
	moveItems: [paths: string[], destinationFolder: string]; deleteItems: [paths: string[], confirmOutboundImports: boolean];
	deleteDialogOpened: []; invalidDrop: [message: string];
	openNativeProjectItem: [path: string]; revealProjectItems: [paths: string[]]; copyProjectPaths: [paths: string[]];
	pickOpen: []; manageTrash: [];
	toggleGraphView: []; toggleExplorerCollapsed: [collapsed: boolean];
}>();
const search = ref("");
const menu = ref<ExplorerMenu | null>(null);
const newSubmenuOpen = ref(false);
const menuInvoker = ref<HTMLElement | null>(null);
const expandedFolders = ref(new Set<string>());
const selectedTreeItems = ref<ExplorerTreeItem[]>([]);
const selectionAnchorKey = ref<string | null>(null);
const focusedTreeItemKey = ref<string | null>(null);
const editingTreeItemKey = ref<string | null>(null);
const editingTreeItemPath = ref("");
const editingValue = ref("");
const editingExtension = ref("");
const deleteDialogOpen = ref(false);
const deleteDialogPaths = ref<string[]>([]);
const menuStyle = computed(() => {
	if (!menu.value) return {};
	return {
		left: `${Math.max(8, Math.min(menu.value.x, window.innerWidth - 236))}px`,
		top: `${Math.max(8, Math.min(menu.value.y, window.innerHeight - Math.min(480, window.innerHeight - 16)))}px`
	};
});

function normalizePath(path: string): string {
	return path.replaceAll("\\", "/");
}

function folderPath(path: string): string {
	return normalizePath(path).replace(/^\.\/+/, "").replace(/\/+$/, "") || ".";
}

function fileName(path: string): string {
	return normalizePath(path).split("/").pop() ?? path;
}

function parentFolder(path: string): string {
	return normalizePath(path).split("/").slice(0, -1).join("/") || ".";
}

function topLevelItemPaths(items: ExplorerTreeItem[]): string[] {
	const paths = [...new Set(items
		.map(item => folderPath(item.path))
		.filter(path => path !== "."))];
	return paths.filter(path => !paths.some(parent => path !== parent && path.startsWith(`${parent}/`)));
}

function selectedOperationPaths(): string[] {
	return topLevelItemPaths(selectedTreeItems.value);
}

function selectedActionPaths(): string[] {
	return [...new Set(selectedTreeItems.value.map(item => folderPath(item.path)))];
}

function pasteDestinationFolder(): string {
	const primary = selectedTreeItems.value.find(item => item.key === focusedTreeItemKey.value)
		?? selectedTreeItems.value.at(-1);
	if (!primary) return ".";
	return primary.kind === "folder" ? folderPath(primary.path) : parentFolder(primary.path);
}

function isClipboardCut(path: string): boolean {
	const normalized = folderPath(path);
	return props.clipboardMode === "cut" && props.clipboardPaths.some(source => {
		const candidate = folderPath(source);
		return normalized === candidate || normalized.startsWith(`${candidate}/`);
	});
}

function isFolderPath(path: string): boolean {
	const normalized = folderPath(path);
	return props.folders.some(folder => folderPath(folder) === normalized);
}

function itemExtension(path: string): string {
	const name = fileName(path);
	const dot = name.lastIndexOf(".");
	return dot > 0 ? name.slice(dot) : "";
}

function editableBaseName(item: ExplorerTreeItem): string {
	const extension = item.kind === "file" ? itemExtension(item.path) : "";
	return extension ? item.name.slice(0, -extension.length) : item.name;
}

function activeExplorerItemPath(): string | undefined {
	const active = normalizePath(props.workbench.active ?? "");
	return props.files.find(file => {
		const path = normalizePath(file.path);
		return active === path || active.endsWith(`/${path}`);
	})?.path;
}

const projectTree = computed(() => {
	const root: ExplorerFolder = { path: ".", name: "Root Folder", folders: [], files: [] };
	const foldersByPath = new Map([[root.path, root]]);
	const ensureFolder = (path: string): ExplorerFolder => {
		const normalized = folderPath(path);
		if (normalized === ".") return root;
		let parent = root;
		const segments = normalized.split("/").filter(Boolean);
		for (let index = 0; index < segments.length; index++) {
			const currentPath = segments.slice(0, index + 1).join("/");
			let folder = foldersByPath.get(currentPath);
			if (!folder) {
				folder = { path: currentPath, name: segments[index], folders: [], files: [] };
				foldersByPath.set(currentPath, folder);
				parent.folders.push(folder);
			}
			parent = folder;
		}
		return parent;
	};

	for (const path of props.folders) ensureFolder(path);
	for (const file of props.files) {
		const segments = normalizePath(file.path).split("/").filter(Boolean);
		const parentPath = segments.slice(0, -1).join("/") || ".";
		ensureFolder(parentPath).files.push(file);
	}

	const sortFolder = (folder: ExplorerFolder) => {
		folder.folders.sort((left, right) => left.name.localeCompare(right.name));
		folder.files.sort((left, right) => fileName(left.path).localeCompare(fileName(right.path)));
		for (const child of folder.folders) sortFolder(child);
	};
	sortFolder(root);
	return root;
});

const allFolderPaths = computed(() => {
	const paths: string[] = [];
	const collect = (folder: ExplorerFolder) => {
		paths.push(folder.path);
		for (const child of folder.folders) collect(child);
	};
	collect(projectTree.value);
	return paths;
});
const knownFolderPaths = new Set<string>();
watch(allFolderPaths, paths => {
	const available = new Set(paths);
	const next = new Set([...expandedFolders.value].filter(path => available.has(path)));
	for (const path of paths) {
		if (!knownFolderPaths.has(path)) next.add(path);
	}
	expandedFolders.value = next;
	knownFolderPaths.clear();
	for (const path of paths) knownFolderPaths.add(path);
}, { immediate: true });

const visibleTree = computed<ExplorerFolder | undefined>(() => {
	const query = normalizePath(search.value).toLowerCase();
	if (!query) return projectTree.value;
	const filterFolder = (folder: ExplorerFolder): ExplorerFolder | undefined => {
		const folders = folder.folders.map(filterFolder).filter((child): child is ExplorerFolder => child !== undefined);
		const files = folder.files.filter(file => normalizePath(file.path).toLowerCase().includes(query));
		if (folder.path !== "." && folder.path.toLowerCase().includes(query)) return { ...folder, folders, files };
		if (!folders.length && !files.length) return undefined;
		return { ...folder, folders, files };
	};
	return filterFolder(projectTree.value);
});

function toTreeItem(folder: ExplorerFolder): ExplorerTreeItem {
	const children: ExplorerTreeItem[] = [
		...folder.folders.map(toTreeItem),
		...folder.files.map(file => ({ key: `file:${file.path}`, kind: "file" as const, path: file.path, name: fileName(file.path), file }))
	];
	return { key: `folder:${folder.path}`, kind: "folder", path: folder.path, name: folder.name, children: children.length ? children : undefined };
}

const visibleTreeItems = computed(() => visibleTree.value && (props.files.length || props.folders.length) ? [toTreeItem(visibleTree.value)] : []);
const visibleTreeKeys = computed(() => {
	const keys: string[] = [];
	const collect = (items: ExplorerTreeItem[]) => {
		for (const item of items) {
			keys.push(item.key);
			if (item.children) collect(item.children);
		}
	};
	collect(visibleTreeItems.value);
	return keys;
});
watch(visibleTreeKeys, keys => {
	const available = new Set(keys);
	selectedTreeItems.value = selectedTreeItems.value.filter(item => available.has(item.key));
	if (selectionAnchorKey.value && !available.has(selectionAnchorKey.value)) selectionAnchorKey.value = null;
});
watch(() => props.deleteCompletedRevision, () => {
	deleteDialogOpen.value = false;
	deleteDialogPaths.value = [];
	void nextTick(() => {
		if (menuInvoker.value?.isConnected) menuInvoker.value.focus();
		else document.querySelector<HTMLElement>(".explorer-actions-trigger")?.focus();
	});
});
const expandedTreeKeys = computed({
	get() {
		if (!search.value) return [...expandedFolders.value].map(path => `folder:${path}`);
		const keys: string[] = [];
		const collect = (item: ExplorerTreeItem) => {
			if (item.kind !== "folder") return;
			keys.push(item.key);
			for (const child of item.children ?? []) collect(child);
		};
		for (const item of visibleTreeItems.value) collect(item);
		return keys;
	},
	set(keys: string[]) {
		if (search.value) return;
		expandedFolders.value = new Set(keys.filter(key => key.startsWith("folder:")).map(key => key.slice("folder:".length)));
	}
});

function treeItemKey(item: ExplorerTreeItem): string {
	return item.key;
}

function treeItemChildren(item: ExplorerTreeItem): ExplorerTreeItem[] | undefined {
	return item.children;
}

function handleTreeSelect(event: TreeItemSelectEvent<ExplorerTreeItem>, visibleOrder: ExplorerTreeItem[]) {
	const item = event.detail.value;
	if (!item) return;
	event.preventDefault();

	const originalEvent = event.detail.originalEvent;
	if (originalEvent.target instanceof HTMLElement && originalEvent.target.closest("input, textarea, select, [contenteditable='true']")) return;
	const isSelected = selectedTreeItems.value.some(selected => selected.key === item.key);
	focusedTreeItemKey.value = item.key;
	if (originalEvent.shiftKey) {
		const anchorIndex = visibleOrder.findIndex(candidate => candidate.key === selectionAnchorKey.value);
		const itemIndex = visibleOrder.findIndex(candidate => candidate.key === item.key);
		if (anchorIndex >= 0 && itemIndex >= 0) {
			const start = Math.min(anchorIndex, itemIndex);
			const end = Math.max(anchorIndex, itemIndex);
			selectedTreeItems.value = visibleOrder.slice(start, end + 1);
		}
		else {
			selectedTreeItems.value = [item];
			selectionAnchorKey.value = item.key;
		}
	}
	else if (originalEvent.ctrlKey || originalEvent.metaKey) {
		selectedTreeItems.value = isSelected
			? selectedTreeItems.value.filter(selected => selected.key !== item.key)
			: [...selectedTreeItems.value, item];
		selectionAnchorKey.value = item.key;
	}
	else {
		selectedTreeItems.value = [item];
		selectionAnchorKey.value = item.key;
	}

	if (item?.kind === "file" && item.file) emit("open", item.file.path);
}

function selectTreeItemForContextMenu(item: ExplorerTreeItem) {
	focusedTreeItemKey.value = item.key;
	if (selectedTreeItems.value.some(selected => selected.key === item.key)) return;
	selectedTreeItems.value = [item];
	selectionAnchorKey.value = item.key;
}

function showTreeMenu(event: MouseEvent | KeyboardEvent, item: ExplorerTreeItem) {
	selectTreeItemForContextMenu(item);
	if (item.kind === "file") showMenu(event, "file", item.file?.path ?? item.path, item.file?.kind);
	else showMenu(event, "folder", item.path);
}

function onTreeKeydown(event: KeyboardEvent, item: ExplorerTreeItem) {
	if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) showTreeMenu(event, item);
}

function isEditable(kind: ProjectFile["kind"] | undefined): boolean {
	return kind === "amx" || kind === "csv" || kind === "json" || kind === "css";
}

function isGeneratedOutput(kind: ProjectFile["kind"] | undefined): boolean {
	return kind === "html-output" || kind === "pdf-output" || kind === "docx-output";
}

function showMenu(event: MouseEvent | KeyboardEvent, kind: ExplorerMenu["kind"], path?: string, fileKind?: ProjectFile["kind"]) {
	event.preventDefault();
	const target = event.currentTarget;
	if (!(target instanceof HTMLElement)) return;
	const bounds = target.getBoundingClientRect();
	const pointer = event instanceof MouseEvent && event.type === "contextmenu";
	menuInvoker.value = target;
	menu.value = { kind, path, fileKind, x: pointer ? event.clientX : bounds.left, y: pointer ? event.clientY : bounds.bottom };
	newSubmenuOpen.value = false;
	void nextTick(() => document.querySelector<HTMLElement>(".explorer-menu [role='menuitem']")?.focus());
}

function showActions(event: MouseEvent) {
	if (menu.value?.kind === "actions") {
		menu.value = null;
		return;
	}
	showMenu(event, "actions");
}

function beginItemDrag(event: DragEvent, item: ExplorerTreeItem) {
	if (!event.dataTransfer || (item.kind === "folder" && item.path === ".")) { event.preventDefault(); return; }
	if (!selectedTreeItems.value.some(selected => selected.key === item.key)) {
		selectedTreeItems.value = [item];
		selectionAnchorKey.value = item.key;
		focusedTreeItemKey.value = item.key;
	}
	const paths = selectedOperationPaths();
	if (!paths.length) { event.preventDefault(); return; }
	event.dataTransfer.effectAllowed = "move";
	event.dataTransfer.setData("application/x-openamx-project-items", JSON.stringify(paths));
}

function allowItemDrop(event: DragEvent) {
	if (!event.dataTransfer?.types.includes("application/x-openamx-project-items")) return;
	event.preventDefault();
	event.dataTransfer.dropEffect = "move";
}

function dropItemsOnFolder(event: DragEvent, folder: string) {
	if (!event.dataTransfer?.types.includes("application/x-openamx-project-items")) return;
	event.preventDefault();
	let paths: unknown;
	try {
		paths = JSON.parse(event.dataTransfer.getData("application/x-openamx-project-items"));
	}
	catch {
		emit("invalidDrop", "The dragged project items could not be read.");
		return;
	}
	if (!Array.isArray(paths) || !paths.every(path => typeof path === "string")) {
		emit("invalidDrop", "The dragged project items could not be read.");
		return;
	}
	emit("moveItems", paths, folderPath(folder));
}

function rejectItemDrop(event: DragEvent) {
	if (!event.dataTransfer?.types.includes("application/x-openamx-project-items")) return;
	event.preventDefault();
	emit("invalidDrop", "Drop project items onto a folder.");
}

function beginRename(path: string) {
	const normalized = folderPath(path);
	const root = toTreeItem(projectTree.value);
	const find = (item: ExplorerTreeItem): ExplorerTreeItem | undefined => {
		if (folderPath(item.path) === normalized) return item;
		for (const child of item.children ?? []) {
			const match = find(child);
			if (match) return match;
		}
		return undefined;
	};
	const item = find(root);
	if (!item || (item.kind === "folder" && item.path === ".")) return;
	editingTreeItemKey.value = item.key;
	editingTreeItemPath.value = item.path;
	editingExtension.value = item.kind === "file" ? itemExtension(item.path) : "";
	editingValue.value = editableBaseName(item);
	closeMenu();
	void nextTick(() => {
		const input = document.querySelector<HTMLInputElement>(".explorer-inline-rename");
		input?.focus();
		input?.select();
	});
}

function beginRenameActive() {
	const path = activeExplorerItemPath();
	if (path) beginRename(path);
}

function finishRename(save: boolean) {
	if (save && editingTreeItemPath.value) {
		const name = `${editingValue.value.trim()}${editingExtension.value}`;
		const originalName = fileName(editingTreeItemPath.value);
		if (name && name !== originalName) emit("renameProjectItem", editingTreeItemPath.value, name);
	}
	editingTreeItemKey.value = null;
	editingTreeItemPath.value = "";
	editingValue.value = "";
	editingExtension.value = "";
}

function startDeleteConfirmation() {
	const paths = selectedOperationPaths();
	if (!paths.length) return;
	deleteDialogPaths.value = paths;
	deleteDialogOpen.value = true;
	emit("deleteDialogOpened");
	closeMenu();
	void nextTick(() => document.querySelector<HTMLButtonElement>(".explorer-delete-actions button:not(:disabled)")?.focus());
}

function cancelDeleteConfirmation() {
	if (props.deleteBusy) return;
	deleteDialogOpen.value = false;
	deleteDialogPaths.value = [];
	void nextTick(() => {
		if (menuInvoker.value?.isConnected) menuInvoker.value.focus();
		else document.querySelector<HTMLElement>(".explorer-actions-trigger")?.focus();
	});
}

function confirmDelete() {
	if (!props.deleteBusy && deleteDialogPaths.value.length) {
		emit("deleteItems", deleteDialogPaths.value, !!props.deleteWarning);
	}
}

function onDeleteDialogKeydown(event: KeyboardEvent) {
	if (event.key === "Escape") {
		event.preventDefault();
		cancelDeleteConfirmation();
		return;
	}
	if (event.key !== "Tab") return;
	const buttons = [...(event.currentTarget as HTMLElement).querySelectorAll<HTMLButtonElement>("button:not(:disabled)")];
	const first = buttons[0];
	const last = buttons.at(-1);
	if (event.shiftKey && document.activeElement === first) {
		event.preventDefault();
		last?.focus();
	}
	else if (!event.shiftKey && document.activeElement === last) {
		event.preventDefault();
		first?.focus();
	}
}

function copyOrCutSelection(mode: "copy" | "cut") {
	const paths = selectedOperationPaths();
	if (!paths.length) return;
	if (mode === "cut") emit("cutItems", paths);
	else emit("copyItems", paths);
}

function pasteSelection() {
	if (props.clipboardPaths.length) emit("pasteItems", pasteDestinationFolder());
}

function revealSelection() {
	const paths = selectedActionPaths();
	if (paths.length) emit("revealProjectItems", paths);
}

function copySelectionPaths() {
	const paths = selectedActionPaths();
	if (paths.length) emit("copyProjectPaths", paths);
}

function onExplorerKeydown(event: KeyboardEvent) {
	const target = event.target;
	if (target instanceof HTMLElement && (target.isContentEditable || ["input", "textarea", "select"].includes(target.tagName.toLowerCase()))) return;
	if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
	const key = event.key.toLowerCase();
	if (key === "x" || key === "c") {
		if (!selectedOperationPaths().length) return;
		event.preventDefault();
		event.stopPropagation();
		copyOrCutSelection(key === "x" ? "cut" : "copy");
	}
	else if (key === "v" && props.clipboardPaths.length) {
		event.preventDefault();
		event.stopPropagation();
		pasteSelection();
	}
}

defineExpose({ beginRenameActive });

function closeMenu(restoreFocus = false) {
	menu.value = null;
	newSubmenuOpen.value = false;
	if (restoreFocus) menuInvoker.value?.focus();
}

function onWindowPointerDown(event: PointerEvent) {
	const target = event.target;
	if (target instanceof Element && target.closest(".explorer-menu, .explorer-actions-trigger")) return;
	closeMenu();
}

function onMenuKeydown(event: KeyboardEvent) {
	if (event.key === "Escape") {
		event.stopPropagation();
		closeMenu(true);
		return;
	}
	const items = [...(event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>("[role='menuitem']:not([disabled])")];
	const current = items.indexOf(document.activeElement as HTMLElement);
	let next = current;
	if (event.key === "ArrowDown") next = (current + 1) % items.length;
	else if (event.key === "ArrowUp") next = (current - 1 + items.length) % items.length;
	else if (event.key === "Home") next = 0;
	else if (event.key === "End") next = items.length - 1;
	else return;
	event.preventDefault();
	items[next]?.focus();
}

onMounted(() => window.addEventListener("pointerdown", onWindowPointerDown, true));
onUnmounted(() => window.removeEventListener("pointerdown", onWindowPointerDown, true));
</script>

<template>
	<aside class="explorer" :class="{ 'explorer-minimized': collapsed }" aria-label="Project explorer" @keydown="onExplorerKeydown">
		<div v-if="collapsed" class="explorer-rail">
			<button class="explorer-rail-control" type="button" aria-label="Expand project explorer" title="Expand project explorer" @click="emit('toggleExplorerCollapsed', false)"><PanelLeftOpen :size="16" aria-hidden="true" /></button>
			<button class="explorer-rail-control" type="button" aria-label="Graph view" title="Graph view" :aria-pressed="graphMode" @click="emit('toggleGraphView')"><Network :size="16" aria-hidden="true" /></button>
			<button class="explorer-rail-control explorer-actions-trigger" type="button" aria-label="Project Files" title="Project Files" aria-haspopup="menu" :aria-expanded="menu?.kind === 'actions'" @click="showActions"><Ellipsis :size="16" aria-hidden="true" /></button>
		</div>
		<template v-else>
		<div class="explorer-header">
			<div class="section-heading"><span>PROJECT</span><span :aria-label="`${folders.length} folders, ${files.length} files`">{{ folders.length }}/{{ files.length }}</span></div>
			<div class="explorer-actions" role="toolbar" aria-label="Project explorer actions">
				<button class="graph-view-toggle explorer-toolbar-button" type="button" aria-label="Graph view" title="Graph view" :aria-pressed="graphMode" @click="emit('toggleGraphView')"><Network :size="15" aria-hidden="true" /></button>
				<button class="explorer-actions-trigger explorer-toolbar-button" type="button" aria-label="Project Files" title="Project Files" aria-haspopup="menu" :aria-expanded="menu?.kind === 'actions'" @click="showActions"><Ellipsis :size="16" aria-hidden="true" /></button>
				<button class="explorer-collapse-toggle explorer-toolbar-button" type="button" aria-label="Minimize project explorer" title="Minimize project explorer" @click="emit('toggleExplorerCollapsed', true)"><PanelLeftClose :size="15" aria-hidden="true" /></button>
			</div>
		</div>
		<label class="explorer-search"><Search :size="14" aria-hidden="true" /><input id="project-search" v-model="search" aria-label="Search project files" placeholder="Search files"></label>
		<TreeRoot v-if="visibleTreeItems.length" v-model="selectedTreeItems" v-model:expanded="expandedTreeKeys" :multiple="true" class="explorer-tree" :items="visibleTreeItems" :get-key="treeItemKey" :get-children="treeItemChildren" aria-label="Project files" v-slot="{ flattenItems }">
			<TreeItem
				v-for="flattened in flattenItems"
				:key="flattened._id"
				:value="flattened.value"
				:level="flattened.level"
				:class="[flattened.value.kind, { selected: flattened.value.kind === 'file' && workbench.active?.endsWith(flattened.value.file?.path ?? ''), 'cut-item': isClipboardCut(flattened.value.path) }]"
				:aria-label="flattened.value.kind === 'folder' ? (flattened.value.path === '.' ? 'Root Folder' : `${flattened.value.path}, folder actions`) : `${flattened.value.name} ${flattened.value.file?.kind ?? ''}`"
				:aria-current="flattened.value.kind === 'file' && workbench.active?.endsWith(flattened.value.file?.path ?? '') ? 'page' : undefined"
				:draggable="!(flattened.value.kind === 'folder' && flattened.value.path === '.')"
				@select="handleTreeSelect($event, flattenItems.map(item => item.value))"
				@contextmenu="showTreeMenu($event, flattened.value)"
				@focus="focusedTreeItemKey = flattened.value.key"
				@keydown="onTreeKeydown($event, flattened.value)"
				@dragstart="beginItemDrag($event, flattened.value)"
				@dragover="flattened.value.kind === 'folder' ? allowItemDrop($event) : $event.preventDefault()"
				@drop="flattened.value.kind === 'folder' ? dropItemsOnFolder($event, flattened.value.path) : rejectItemDrop($event)"
			>
				<template #default="{ isExpanded }">
					<div class="explorer-tree-row" :style="{ paddingLeft: `${(flattened.level - 1) * 14 + 4}px` }">
						<template v-if="flattened.value.kind === 'folder'">
							<ChevronDown v-if="flattened.value.children && isExpanded" class="explorer-tree-chevron" :size="13" aria-hidden="true" />
							<ChevronRight v-else-if="flattened.value.children" class="explorer-tree-chevron" :size="13" aria-hidden="true" />
							<span v-else class="explorer-tree-chevron-spacer"></span>
							<FolderOpen v-if="isExpanded" class="explorer-tree-icon" :size="15" aria-hidden="true" />
							<Folder v-else class="explorer-tree-icon" :size="15" aria-hidden="true" />
							<input
								v-if="editingTreeItemKey === flattened.value.key"
								v-model="editingValue"
								class="explorer-inline-rename"
								:aria-label="`Rename ${flattened.value.name}`"
								@keydown.enter.stop.prevent="finishRename(true)"
								@keydown.esc.stop.prevent="finishRename(false)"
								@blur="finishRename(true)"
								@click.stop
							>
							<span v-else class="explorer-tree-name">{{ flattened.value.name }}</span>
						</template>
						<template v-else>
							<span class="explorer-tree-chevron-spacer"></span><FileIcon class="explorer-tree-icon" :size="14" aria-hidden="true" />
							<input
								v-if="editingTreeItemKey === flattened.value.key"
								v-model="editingValue"
								class="explorer-inline-rename"
								:aria-label="`Rename ${flattened.value.name}`"
								@keydown.enter.stop.prevent="finishRename(true)"
								@keydown.esc.stop.prevent="finishRename(false)"
								@blur="finishRename(true)"
								@click.stop
							>
							<span v-else class="explorer-tree-name">{{ flattened.value.name }}</span><small>{{ flattened.value.file?.kind }}</small>
						</template>
					</div>
				</template>
			</TreeItem>
		</TreeRoot>
		<p v-if="!files.length && !folders.length" class="muted">No supported project files yet.</p>
		<p v-else-if="search && !visibleTreeItems.length" class="muted">No matching files or folders.</p>
		</template>
		<div v-if="menu" class="explorer-menu" :style="menuStyle" :aria-label="menu.kind === 'actions' ? 'Project Files' : `${menu.path} actions`" role="menu" @keydown="onMenuKeydown">
			<template v-if="menu.kind === 'actions'">
				<button type="button" role="menuitem" aria-haspopup="menu" :aria-expanded="newSubmenuOpen" @click="newSubmenuOpen = !newSubmenuOpen">New</button>
				<div v-if="newSubmenuOpen" class="explorer-submenu" role="menu" aria-label="New project item">
					<button type="button" role="menuitem" @click="emit('createFile', 'amx', '.'); closeMenu()">AMX file</button>
					<button type="button" role="menuitem" @click="emit('createFile', 'csv', '.'); closeMenu()">CSV file</button>
					<button type="button" role="menuitem" @click="emit('createFile', 'json', '.'); closeMenu()">JSON file</button>
					<button type="button" role="menuitem" @click="emit('createFile', 'css', '.'); closeMenu()">CSS file</button>
				</div>
				<button type="button" role="menuitem" @click="emit('createFolder', '.'); closeMenu()">New folder</button>
				<button type="button" role="menuitem" :disabled="!canMoveActive" @click="emit('duplicateActive'); closeMenu()">Duplicate active file</button>
				<button type="button" role="menuitem" :disabled="!canMoveActive" @click="beginRenameActive()">Rename active file</button>
				<button type="button" role="menuitem" @click="emit('pickOpen'); closeMenu()">Open file</button>
				<button type="button" role="menuitem" @click="emit('manageTrash'); closeMenu()">Manage Trash</button>
				<div class="explorer-menu-divider" role="separator"></div>
				<button type="button" role="menuitem" :disabled="!selectedOperationPaths().length" @click="copyOrCutSelection('cut'); closeMenu()">Cut selection</button>
				<button type="button" role="menuitem" :disabled="!selectedOperationPaths().length" @click="copyOrCutSelection('copy'); closeMenu()">Copy selection</button>
				<button type="button" role="menuitem" :disabled="!clipboardPaths.length" @click="pasteSelection(); closeMenu()">Paste</button>
				<button type="button" role="menuitem" :disabled="!selectedOperationPaths().length" @click="startDeleteConfirmation()">Delete selection to Trash</button>
				<button type="button" role="menuitem" :disabled="!selectedActionPaths().length" @click="revealSelection(); closeMenu()">Reveal selection</button>
				<button type="button" role="menuitem" :disabled="!selectedActionPaths().length" @click="copySelectionPaths(); closeMenu()">Copy Path</button>
			</template>
			<template v-else-if="menu.kind === 'file' && menu.path">
				<button v-if="!isGeneratedOutput(menu.fileKind)" type="button" role="menuitem" @click="emit('open', menu.path!); closeMenu()">Open</button>
				<button v-if="isGeneratedOutput(menu.fileKind)" type="button" role="menuitem" @click="emit('openNativeProjectItem', menu.path!); closeMenu()">Open externally</button>
				<template v-if="isEditable(menu.fileKind)">
					<button type="button" role="menuitem" @click="emit('duplicateFile', menu.path!); closeMenu()">Duplicate</button>
				</template>
				<button type="button" role="menuitem" @click="beginRename(menu.path!)">Rename</button>
				<div class="explorer-menu-divider" role="separator"></div>
				<button type="button" role="menuitem" :disabled="!selectedOperationPaths().length" @click="copyOrCutSelection('cut'); closeMenu()">Cut selection</button>
				<button type="button" role="menuitem" :disabled="!selectedOperationPaths().length" @click="copyOrCutSelection('copy'); closeMenu()">Copy selection</button>
				<button type="button" role="menuitem" :disabled="!clipboardPaths.length" @click="pasteSelection(); closeMenu()">Paste</button>
				<button type="button" role="menuitem" :disabled="!selectedOperationPaths().length" @click="startDeleteConfirmation()">Delete selection to Trash</button>
				<button type="button" role="menuitem" :disabled="!selectedActionPaths().length" @click="revealSelection(); closeMenu()">Reveal selection</button>
				<button type="button" role="menuitem" :disabled="!selectedActionPaths().length" @click="copySelectionPaths(); closeMenu()">Copy Path</button>
			</template>
			<template v-else-if="menu.kind === 'folder' && menu.path">
				<template v-if="menu.path === '.'">
					<button type="button" role="menuitem" @click="emit('createFile', 'amx', '.'); closeMenu()">New AMX file</button>
					<button type="button" role="menuitem" @click="emit('createFile', 'csv', '.'); closeMenu()">New CSV file</button>
					<button type="button" role="menuitem" @click="emit('createFile', 'json', '.'); closeMenu()">New JSON file</button>
					<button type="button" role="menuitem" @click="emit('createFile', 'css', '.'); closeMenu()">New CSS file</button>
					<button type="button" role="menuitem" @click="emit('createFolder', '.'); closeMenu()">New folder</button>
				</template>
				<template v-else>
					<button type="button" role="menuitem" @click="emit('createFile', 'amx', menu.path!); closeMenu()">New AMX file</button>
					<button type="button" role="menuitem" @click="emit('createFile', 'csv', menu.path!); closeMenu()">New CSV file</button>
					<button type="button" role="menuitem" @click="emit('createFile', 'json', menu.path!); closeMenu()">New JSON file</button>
					<button type="button" role="menuitem" @click="emit('createFile', 'css', menu.path!); closeMenu()">New CSS file</button>
					<button type="button" role="menuitem" @click="emit('createFolder', menu.path!); closeMenu()">New folder</button>
					<button type="button" role="menuitem" @click="beginRename(menu.path!)">Rename</button>
				</template>
				<div class="explorer-menu-divider" role="separator"></div>
				<button v-if="menu.path !== '.'" type="button" role="menuitem" :disabled="!selectedOperationPaths().length" @click="copyOrCutSelection('cut'); closeMenu()">Cut selection</button>
				<button v-if="menu.path !== '.'" type="button" role="menuitem" :disabled="!selectedOperationPaths().length" @click="copyOrCutSelection('copy'); closeMenu()">Copy selection</button>
				<button type="button" role="menuitem" :disabled="!clipboardPaths.length" @click="pasteSelection(); closeMenu()">Paste</button>
				<button v-if="menu.path !== '.'" type="button" role="menuitem" :disabled="!selectedOperationPaths().length" @click="startDeleteConfirmation()">Delete selection to Trash</button>
				<button type="button" role="menuitem" :disabled="!selectedActionPaths().length" @click="revealSelection(); closeMenu()">Reveal selection</button>
				<button type="button" role="menuitem" :disabled="!selectedActionPaths().length" @click="copySelectionPaths(); closeMenu()">Copy Path</button>
			</template>
		</div>
		<div v-if="deleteDialogOpen" class="explorer-delete-backdrop">
			<section class="explorer-delete-dialog" role="dialog" aria-modal="true" aria-labelledby="explorer-delete-title" aria-describedby="explorer-delete-description" @keydown="onDeleteDialogKeydown">
				<h2 id="explorer-delete-title">Move selected items to Trash?</h2>
				<p id="explorer-delete-description">Selected folders are moved with all their contents.</p>
				<ul class="explorer-delete-items">
					<li v-for="path in deleteDialogPaths" :key="path">
						{{ fileName(path) }}<span v-if="isFolderPath(path)"> (folder and all contents)</span>
					</li>
				</ul>
				<p v-if="deleteWarning" class="explorer-delete-warning" role="alert">{{ deleteWarning }}</p>
				<p v-if="deleteError" class="explorer-delete-error" role="alert">{{ deleteError }}</p>
				<div class="explorer-delete-actions">
					<button type="button" :disabled="deleteBusy" @click="cancelDeleteConfirmation">Cancel</button>
					<button type="button" :disabled="deleteBusy" @click="confirmDelete">
						{{ deleteWarning ? "Confirm import impact and move to Trash" : "Move to Trash" }}
					</button>
				</div>
			</section>
		</div>
	</aside>
</template>