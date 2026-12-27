<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { ChevronDown, ChevronRight, Ellipsis, File as FileIcon, Folder, FolderOpen, Network, PanelLeftClose, PanelLeftOpen, Search } from "@lucide/vue";
import { TreeItem, TreeRoot, type TreeItemSelectEvent } from "reka-ui";
import type { ProjectFile, WorkbenchState } from "../../shared/rpc";

type EditableKind = "amx" | "csv" | "json" | "css";
type ExplorerMenu = { kind: "actions" | "file" | "folder"; path?: string; fileKind?: ProjectFile["kind"]; x: number; y: number };
type ExplorerFolder = { path: string; name: string; folders: ExplorerFolder[]; files: ProjectFile[] };
type ExplorerTreeItem = { key: string; kind: "folder" | "file"; path: string; name: string; file?: ProjectFile; children?: ExplorerTreeItem[] };

const props = defineProps<{ files: ProjectFile[]; folders: string[]; workbench: WorkbenchState; canMoveActive: boolean; graphMode: boolean; collapsed: boolean }>();
const emit = defineEmits<{
	open: [path: string]; createFile: [kind: EditableKind, folder: string]; createFolder: [folder: string];
	duplicateActive: []; duplicateFile: [path: string]; moveActive: []; moveFile: [path: string]; deleteFile: [path: string];
	moveToFolder: [source: string, destination: string]; invalidDrop: [message: string];
	openNativeProjectItem: [path: string]; revealProjectItem: [path: string]; pickOpen: []; manageTrash: [];
	toggleGraphView: []; toggleExplorerCollapsed: [collapsed: boolean];
}>();
const search = ref("");
const menu = ref<ExplorerMenu | null>(null);
const newSubmenuOpen = ref(false);
const menuInvoker = ref<HTMLElement | null>(null);
const expandedFolders = ref(new Set<string>());
const menuStyle = computed(() => {
	if (!menu.value) return {};
	return {
		left: `${Math.max(8, Math.min(menu.value.x, window.innerWidth - 236))}px`,
		top: `${Math.max(8, Math.min(menu.value.y, window.innerHeight - 320))}px`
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

function handleTreeSelect(event: TreeItemSelectEvent<ExplorerTreeItem>) {
	const item = event.detail.value;
	if (item?.kind === "file" && item.file) emit("open", item.file.path);
}

function showTreeMenu(event: MouseEvent | KeyboardEvent, item: ExplorerTreeItem) {
	if (item.kind === "file") showMenu(event, "file", item.file?.path ?? item.path, item.file?.kind);
	else if (item.path !== ".") showMenu(event, "folder", item.path);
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

function beginFileDrag(event: DragEvent, path: string, kind: ProjectFile["kind"]) {
	if (!event.dataTransfer || !isEditable(kind)) { event.preventDefault(); return; }
	event.dataTransfer.effectAllowed = "move";
	event.dataTransfer.setData("application/x-openamx-project-file", path);
}

function allowFolderDrop(event: DragEvent) {
	if (!event.dataTransfer?.types.includes("application/x-openamx-project-file")) return;
	event.preventDefault();
	event.dataTransfer.dropEffect = "move";
}

function dropFileOnFolder(event: DragEvent, folder: string) {
	event.preventDefault();
	const source = event.dataTransfer?.getData("application/x-openamx-project-file");
	const file = props.files.find(candidate => candidate.path === source);
	if (!source || !file || !isEditable(file.kind)) {
		emit("invalidDrop", "Only editable project files can be moved by drag and drop.");
		return;
	}
	const normalizedSource = normalizePath(source);
	const name = normalizedSource.split("/").pop() ?? normalizedSource;
	const destination = folder === "." ? name : `${normalizePath(folder)}/${name}`;
	if (normalizedSource === normalizePath(destination)) {
		emit("invalidDrop", "The file is already in that folder.");
		return;
	}
	emit("moveToFolder", source, destination);
}

function rejectFileDrop(event: DragEvent) {
	if (!event.dataTransfer?.types.includes("application/x-openamx-project-file")) return;
	event.preventDefault();
	emit("invalidDrop", "Drop a project file onto a folder, not another file.");
}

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
	<aside class="explorer" :class="{ 'explorer-minimized': collapsed }" aria-label="Project explorer">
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
		<TreeRoot v-if="visibleTreeItems.length" v-model:expanded="expandedTreeKeys" class="explorer-tree" :items="visibleTreeItems" :get-key="treeItemKey" :get-children="treeItemChildren" aria-label="Project files" v-slot="{ flattenItems }">
			<TreeItem
				v-for="flattened in flattenItems"
				:key="flattened._id"
				:value="flattened.value"
				:level="flattened.level"
				:class="[flattened.value.kind, { selected: flattened.value.kind === 'file' && workbench.active?.endsWith(flattened.value.file?.path ?? '') }]"
				:aria-label="flattened.value.kind === 'folder' ? (flattened.value.path === '.' ? 'Root Folder' : `${flattened.value.path}, folder actions`) : `${flattened.value.name} ${flattened.value.file?.kind ?? ''}`"
				:aria-current="flattened.value.kind === 'file' && workbench.active?.endsWith(flattened.value.file?.path ?? '') ? 'page' : undefined"
				:draggable="flattened.value.kind === 'file' && !!flattened.value.file && isEditable(flattened.value.file.kind)"
				@select="handleTreeSelect"
				@contextmenu="showTreeMenu($event, flattened.value)"
				@keydown="onTreeKeydown($event, flattened.value)"
				@dragstart="flattened.value.file && beginFileDrag($event, flattened.value.file.path, flattened.value.file.kind)"
				@dragover="flattened.value.kind === 'folder' ? allowFolderDrop($event) : $event.preventDefault()"
				@drop="flattened.value.kind === 'folder' ? dropFileOnFolder($event, flattened.value.path) : rejectFileDrop($event)"
			>
				<template #default="{ isExpanded }">
					<div class="explorer-tree-row" :style="{ paddingLeft: `${(flattened.level - 1) * 14 + 4}px` }">
						<template v-if="flattened.value.kind === 'folder'">
							<ChevronDown v-if="flattened.value.children && isExpanded" class="explorer-tree-chevron" :size="13" aria-hidden="true" />
							<ChevronRight v-else-if="flattened.value.children" class="explorer-tree-chevron" :size="13" aria-hidden="true" />
							<span v-else class="explorer-tree-chevron-spacer"></span>
							<FolderOpen v-if="isExpanded" class="explorer-tree-icon" :size="15" aria-hidden="true" />
							<Folder v-else class="explorer-tree-icon" :size="15" aria-hidden="true" />
							<span class="explorer-tree-name">{{ flattened.value.name }}</span>
						</template>
						<template v-else>
							<span class="explorer-tree-chevron-spacer"></span><FileIcon class="explorer-tree-icon" :size="14" aria-hidden="true" />
							<span class="explorer-tree-name">{{ flattened.value.name }}</span><small>{{ flattened.value.file?.kind }}</small>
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
				<button type="button" role="menuitem" :disabled="!canMoveActive" @click="emit('moveActive'); closeMenu()">Rename / Move active file</button>
				<button type="button" role="menuitem" @click="emit('pickOpen'); closeMenu()">Open file</button>
				<button type="button" role="menuitem" @click="emit('manageTrash'); closeMenu()">Manage Trash</button>
			</template>
			<template v-else-if="menu.kind === 'file' && menu.path">
				<button v-if="!isGeneratedOutput(menu.fileKind)" type="button" role="menuitem" @click="emit('open', menu.path!); closeMenu()">Open</button>
				<button v-if="isGeneratedOutput(menu.fileKind)" type="button" role="menuitem" @click="emit('openNativeProjectItem', menu.path!); closeMenu()">Open externally</button>
				<template v-if="isEditable(menu.fileKind)">
					<button type="button" role="menuitem" @click="emit('duplicateFile', menu.path!); closeMenu()">Duplicate</button>
					<button type="button" role="menuitem" @click="emit('moveFile', menu.path!); closeMenu()">Rename / Move</button>
					<button type="button" role="menuitem" @click="emit('deleteFile', menu.path!); closeMenu()">Delete to Trash</button>
				</template>
				<button type="button" role="menuitem" @click="emit('revealProjectItem', menu.path!); closeMenu()">Reveal in system file manager</button>
			</template>
			<template v-else-if="menu.kind === 'folder' && menu.path">
				<button type="button" role="menuitem" @click="emit('createFile', 'amx', menu.path!); closeMenu()">New AMX file</button>
				<button type="button" role="menuitem" @click="emit('createFile', 'csv', menu.path!); closeMenu()">New CSV file</button>
				<button type="button" role="menuitem" @click="emit('createFile', 'json', menu.path!); closeMenu()">New JSON file</button>
				<button type="button" role="menuitem" @click="emit('createFile', 'css', menu.path!); closeMenu()">New CSS file</button>
				<button type="button" role="menuitem" @click="emit('createFolder', menu.path!); closeMenu()">New folder</button>
				<button type="button" role="menuitem" @click="emit('revealProjectItem', menu.path!); closeMenu()">Reveal in system file manager</button>
			</template>
		</div>
	</aside>
</template>