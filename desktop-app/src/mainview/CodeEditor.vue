<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { basicSetup, EditorView } from "codemirror";
import { indentWithTab } from "@codemirror/commands";
import { autocompletion, startCompletion, type CompletionContext } from "@codemirror/autocomplete";
import { markdown } from "@codemirror/lang-markdown";
import { css, cssLanguage } from "@codemirror/lang-css";
import { foldService, HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { tags } from "@lezer/highlight";
import { Compartment, EditorSelection, EditorState, StateEffect, StateField } from "@codemirror/state";
import { Decoration, EditorView as CodeMirrorView, hoverTooltip, keymap, WidgetType } from "@codemirror/view";
import { openSearchPanel } from "@codemirror/search";
import type { EditorHighlightFact } from "../../../src/editor/highlighting";
import type { DesktopWorkspaceSymbol, TextAnalysis, TextDiagnostic } from "../shared/rpc";

type EditorSymbol = NonNullable<TextAnalysis["symbols"]>[number];
type EditorAction = NonNullable<TextAnalysis["actions"]>[number];
type EditorInlayHint = NonNullable<TextAnalysis["inlayHints"]>[number];
type EditorSignatureHelp = NonNullable<TextAnalysis["signatureHelp"]>;
type EditorFoldingFact = NonNullable<TextAnalysis["folding"]>[number];
const props = defineProps<{ path: string; text: string; revision?: number; wrapLines?: boolean; highlights?: EditorHighlightFact[]; inlayHints?: EditorInlayHint[]; signatureHelp?: EditorSignatureHelp; folding?: EditorFoldingFact[]; diagnostics?: TextDiagnostic[]; symbols?: EditorSymbol[]; actions?: EditorAction[]; complete?: (offset: number) => Promise<string[]>; findWorkspaceSymbols?: (query: string) => Promise<DesktopWorkspaceSymbol[]>; rename?: (offset: number, newName: string) => Promise<boolean> }>();
const emit = defineEmits<{ change: [text: string]; "cursor-position": [progress: number]; "cursor-offset": [offset: number]; navigate: [path: string, offset: number]; references: [items: EditorSymbol[]] }>();
const host = ref<HTMLElement | null>(null);
const renameInput = ref<HTMLInputElement | null>(null);
const renameTarget = ref<EditorSymbol | null>(null);
const renameValue = ref("");
const outlineOpen = ref(false);
const workspaceSymbolsOpen = ref(false);
const workspaceQuery = ref("");
const workspaceResults = ref<DesktopWorkspaceSymbol[]>([]);
const workspaceSearching = ref(false);
let workspaceSearchRequest = 0;
const states = new Map<string, EditorState>();
const scrollPositions = new Map<string, number>();
let editor: EditorView | undefined;
let applyingExternal = false;
let hasUnacknowledgedEdits = false;
const wrapping = new Compartment();
const language = new Compartment();
const completion = new Compartment();

function identityKey(identity: { file: string; from: number; to: number }): string {
	return `${identity.file}\0${identity.from}\0${identity.to}`;
}

const outlineEntries = computed(() => {
	const declarations = (props.symbols ?? []).filter(symbol => symbol.file === props.path && symbol.declaration);
	const byTarget = new Map(declarations.map(symbol => [identityKey(symbol.target), symbol]));
	const children = new Map<string, EditorSymbol[]>();
	for (const symbol of declarations) {
		if (!symbol.parent) continue;
		const parentKey = identityKey(symbol.parent);
		if (!byTarget.has(parentKey)) continue;
		const items = children.get(parentKey) ?? [];
		items.push(symbol);
		children.set(parentKey, items);
	}
	const roots = declarations
		.filter(symbol => !symbol.parent || !byTarget.has(identityKey(symbol.parent)))
		.sort((left, right) => left.from - right.from);
	return roots.map(symbol => ({
		symbol,
		children: (children.get(identityKey(symbol.target)) ?? []).sort((left, right) => left.from - right.from)
	}));
});

function cursorProgress(view: CodeMirrorView): number {
	const lineCount = view.state.doc.lines;
	return lineCount <= 1 ? 0 : (view.state.doc.lineAt(view.state.selection.main.head).number - 1) / (lineCount - 1);
}

function getCursorProgress() { return editor ? cursorProgress(editor) : 0; }

function scrollToProgress(progress: number) {
	if (!editor || !Number.isFinite(progress)) return;
	const maximum = Math.max(0, editor.scrollDOM.scrollHeight - editor.scrollDOM.clientHeight);
	editor.scrollDOM.scrollTop = Math.max(0, Math.min(1, progress)) * maximum;
}

function normalizedEditorText(text: string): string { return text.replace(/\r\n/g, "\n"); }
function sourceText(editorText: string): string {
	const separator = props.text.includes("\r\n") ? "\r\n" : "\n";
	return editorText.replace(/\n/g, separator);
}

function toEditorOffset(sourceOffset: number): number {
	const limit = Math.max(0, Math.min(sourceOffset, props.text.length));
	let editorOffset = 0;
	for (let index = 0; index < limit; index++, editorOffset++) {
		if (props.text[index] === "\r" && props.text[index + 1] === "\n") index++;
	}
	return editorOffset;
}

function toSourceOffset(editorOffset: number): number {
	const source = sourceText(editor?.state.doc.toString() ?? props.text);
	const target = Math.max(0, Math.min(editorOffset, editor?.state.doc.length ?? editorOffset));
	let sourceOffset = 0;
	let currentEditorOffset = 0;
	while (currentEditorOffset < target && sourceOffset < source.length) {
		if (source[sourceOffset] === "\r" && source[sourceOffset + 1] === "\n") sourceOffset += 2;
		else sourceOffset++;
		currentEditorOffset++;
	}
	return sourceOffset;
}

class InlayHintWidget extends WidgetType {
	constructor(private readonly label: string) { super(); }
	eq(other: InlayHintWidget) { return this.label === other.label; }
	toDOM() {
		const element = window.document.createElement("span");
		element.className = "amx-inlay-hint";
		element.textContent = this.label;
		return element;
	}
	ignoreEvent() { return true; }
}

const setEditorFacts = StateEffect.define<{ highlights: EditorHighlightFact[]; inlayHints: EditorInlayHint[]; diagnostics: TextDiagnostic[] }>();
const highlightField = StateField.define({
	create: () => Decoration.none,
	update(decorations, transaction) {
		decorations = decorations.map(transaction.changes);
		for (const effect of transaction.effects) {
			if (!effect.is(setEditorFacts)) continue;
			const marks = effect.value.highlights
				.map(fact => ({ from: toEditorOffset(fact.from), to: toEditorOffset(fact.to), kind: fact.kind }))
				.filter(fact => fact.from >= 0 && fact.to <= transaction.newDoc.length && fact.from < fact.to)
				.map(fact => Decoration.mark({ class: `amx-token amx-token-${fact.kind}` }).range(fact.from, fact.to));
			for (const item of effect.value.diagnostics) {
				if (!item.line || item.line < 1 || item.line > transaction.newDoc.lines) continue;
				const line = transaction.newDoc.line(item.line);
				const from = Math.min(line.to, line.from + Math.max(0, (item.column ?? 1) - 1));
				const to = Math.min(line.to, from + 1);
				if (from < to) marks.push(Decoration.mark({ class: "amx-diagnostic" }).range(from, to));
			}
			for (const hint of effect.value.inlayHints) {
				const from = toEditorOffset(hint.from);
				if (from >= 0 && from <= transaction.newDoc.length) {
					marks.push(Decoration.widget({ widget: new InlayHintWidget(hint.label), side: 1 }).range(from));
				}
			}
			decorations = Decoration.set(marks, true);
		}
		return decorations;
	},
	provide: field => EditorView.decorations.from(field)
});

function completionSource(context: CompletionContext) {
	if (!props.complete) return null;
	const word = context.matchBefore(/[A-Za-z_][A-Za-z0-9_]*/);
	if (!word && !context.explicit) return null;
	return props.complete(toSourceOffset(context.pos)).then(labels => ({
		from: word?.from ?? context.pos,
		options: labels.map(label => ({ label, type: "text" }))
	}));
}

function applyEditorFacts(highlights = props.highlights, diagnostics = props.diagnostics) {
	if (!editor || hasUnacknowledgedEdits || editor.state.doc.toString() !== normalizedEditorText(props.text)) return;
	editor.dispatch({ effects: setEditorFacts.of({ highlights: highlights ?? [], inlayHints: props.inlayHints ?? [], diagnostics: diagnostics ?? [] }) });
}

function symbolAt(offset: number): EditorSymbol | undefined {
	return props.symbols?.find(symbol => toEditorOffset(symbol.from) <= offset && offset < toEditorOffset(symbol.to));
}

function definitionAt(view: CodeMirrorView) {
	const symbol = symbolAt(view.state.selection.main.head);
	if (!symbol) return false;
	emit("navigate", symbol.target.file, symbol.target.from);
	return true;
}

function referencesAt(view: CodeMirrorView) {
	const symbol = symbolAt(view.state.selection.main.head);
	if (!symbol) return false;
	const references = props.symbols?.filter(item => item.target.file === symbol.target.file
		&& item.target.from === symbol.target.from && item.target.to === symbol.target.to) ?? [];
	emit("references", references);
	return true;
}

function beginRename(view: CodeMirrorView) {
	const symbol = symbolAt(view.state.selection.main.head);
	if (!symbol || !props.rename) return false;
	renameTarget.value = symbol;
	renameValue.value = symbol.name;
	void nextTick(() => renameInput.value?.focus());
	return true;
}

function cancelRename() { renameTarget.value = null; }

async function searchWorkspaceSymbols() {
	if (!props.findWorkspaceSymbols) return;
	const request = ++workspaceSearchRequest;
	workspaceSearching.value = true;
	try {
		const results = await props.findWorkspaceSymbols(workspaceQuery.value);
		if (request === workspaceSearchRequest) workspaceResults.value = results;
	} finally {
		if (request === workspaceSearchRequest) workspaceSearching.value = false;
	}
}

function navigateWorkspaceSymbol(symbol: DesktopWorkspaceSymbol) {
	workspaceSymbolsOpen.value = false;
	emit("navigate", symbol.file, symbol.from);
}

async function confirmRename() {
	const target = renameTarget.value;
	if (!target || !props.rename || !/^[A-Za-z][A-Za-z0-9_]*$/.test(renameValue.value)) return;
	if (await props.rename(target.from, renameValue.value)) renameTarget.value = null;
}


const extensions = [keymap.of([indentWithTab, { key: "F12", run: definitionAt }, { key: "Shift-F12", run: referencesAt }, { key: "F2", run: beginRename },
	{ key: "Ctrl-Space", run: startCompletion }, { key: "Cmd-Space", run: startCompletion }]),
	basicSetup, language.of(props.path.endsWith(".css") ? css() : markdown()), syntaxHighlighting(HighlightStyle.define([
		{ tag: tags.heading, color: "var(--shell-accent)", fontWeight: "bold" },
		{ tag: tags.link, color: "var(--shell-link)", textDecoration: "underline" },
		{ tag: tags.emphasis, fontStyle: "italic" },
		{ tag: tags.strong, fontWeight: "bold" },
		{ tag: tags.keyword, color: "var(--amx-token-keyword)" },
		{ tag: [tags.string, tags.number, tags.atom], color: "var(--amx-token-literal)" },
		{ tag: tags.comment, color: "var(--shell-muted)", fontStyle: "italic" },
		{ tag: tags.invalid, color: "var(--shell-danger)" }
	])), syntaxHighlighting(HighlightStyle.define([
		{ tag: [tags.tagName, tags.className, tags.labelName, tags.namespace, tags.attributeName], color: "var(--amx-token-type)" },
		{ tag: [tags.propertyName, tags.variableName], color: "var(--amx-token-field)" },
		{ tag: [tags.keyword, tags.modifier, tags.operatorKeyword], color: "var(--amx-token-keyword)" },
		{ tag: [tags.string, tags.number, tags.atom, tags.color, tags.unit], color: "var(--amx-token-literal)" },
		{ tag: tags.comment, color: "var(--shell-muted)", fontStyle: "italic" },
		{ tag: [tags.punctuation, tags.operator], color: "var(--shell-ink)" },
		{ tag: tags.invalid, color: "var(--shell-danger)" }
	], { scope: cssLanguage })), wrapping.of(props.wrapLines === false ? [] : EditorView.lineWrapping), highlightField,
	completion.of(autocompletion(props.path.endsWith(".css") ? {} : { override: [completionSource] })),
	foldService.of((state, _lineStart, lineEnd) => {
		if (hasUnacknowledgedEdits || state.doc.toString() !== normalizedEditorText(props.text)) return null;
		const range = props.folding?.find(fact => toEditorOffset(fact.from) <= lineEnd && toEditorOffset(fact.to) > lineEnd);
		return range ? { from: toEditorOffset(range.from), to: toEditorOffset(range.to) } : null;
	}),
	hoverTooltip((_view, position) => {
		const symbol = symbolAt(position);
		if (!symbol) return null;
		return { pos: symbol.from, end: symbol.to, create() {
			const dom = window.document.createElement("div");
			dom.className = "amx-symbol-tooltip";
			dom.textContent = symbol.detail + (symbol.origin ? `\nImported from ${symbol.origin.split(/[\\/]/).pop()}` : "");
			return { dom };
		} };
	}),
	EditorView.domEventHandlers({ mousedown(event, view) {
		if (!event.ctrlKey && !event.metaKey) return false;
		const position = view.posAtCoords({ x: event.clientX, y: event.clientY });
		if (position === null) return false;
		const symbol = symbolAt(position);
		if (!symbol) return false;
		emit("navigate", symbol.target.file, symbol.target.from);
		return true;
	} }),
	EditorView.contentAttributes.of(() => ({ "aria-label": props.path.endsWith(".css") ? "CSS source" : "OpenAMX source", spellcheck: "false" })), EditorView.updateListener.of(update => {
	if (update.docChanged && !applyingExternal) {
		hasUnacknowledgedEdits = true;
		emit("change", sourceText(update.state.doc.toString()));
	}
	if (update.selectionSet || update.docChanged) {
		emit("cursor-position", cursorProgress(update.view));
		emit("cursor-offset", toSourceOffset(update.state.selection.main.head));
	}
})];

function createState(text: string) {
	return EditorState.create({ doc: normalizedEditorText(text), extensions });
}

function replaceText(text: string) {
	text = normalizedEditorText(text);
	if (!editor || editor.state.doc.toString() === text) return;
	const current = editor.state.doc.toString();
	let prefix = 0;
	while (prefix < current.length && prefix < text.length && current[prefix] === text[prefix]) prefix++;
	let suffix = 0;
	while (suffix < current.length - prefix && suffix < text.length - prefix && current[current.length - suffix - 1] === text[text.length - suffix - 1]) suffix++;
	const scrollTop = editor.scrollDOM.scrollTop;
	const changeFrom = prefix;
	const changeTo = current.length - suffix;
	const insertedLength = text.length - prefix - suffix;
	const mapPosition = (position: number) => position <= changeFrom
		? position
		: position >= changeTo ? position + insertedLength - (changeTo - changeFrom) : changeFrom + insertedLength;
	const selection = EditorSelection.create(editor.state.selection.ranges.map(range =>
		EditorSelection.range(mapPosition(range.anchor), mapPosition(range.head)),
	), editor.state.selection.mainIndex);
	editor.dispatch({ changes: { from: changeFrom, to: changeTo, insert: text.slice(prefix, text.length - suffix) }, selection });
	editor.scrollDOM.scrollTop = scrollTop;
}

function focus() { editor?.focus(); }
function focusEditorOnForwardTab(event: KeyboardEvent) {
	if (event.shiftKey) return;
	event.preventDefault();
	focus();
}
function openSearch() { if (editor) { editor.focus(); openSearchPanel(editor); } }

function selectLocation(line: number, column: number) {
	if (!editor || !Number.isSafeInteger(line) || line < 1 || line > editor.state.doc.lines) return;
	const sourceLine = editor.state.doc.line(line);
	const offset = Math.min(sourceLine.to, sourceLine.from + Math.max(0, column - 1));
	editor.dispatch({ selection: { anchor: offset }, scrollIntoView: true });
	editor.focus();
}

function selectOffset(offset: number) {
	if (!editor || !Number.isSafeInteger(offset) || offset < 0 || offset > props.text.length) return;
	editor.dispatch({ selection: { anchor: toEditorOffset(offset) }, scrollIntoView: true });
	editor.focus();
}

function selectOutlineSymbol(symbol: EditorSymbol) { selectOffset(symbol.from); }

function getSelectionOffset() { return editor ? toSourceOffset(editor.state.selection.main.head) : undefined; }

function applyAction(action: EditorAction) {
	if (!editor || props.revision !== action.revision || editor.state.doc.toString() !== normalizedEditorText(props.text)
		|| editor.state.doc.sliceString(toEditorOffset(action.from), toEditorOffset(action.to)) !== action.expected) return;
	editor.dispatch({ changes: { from: toEditorOffset(action.from), to: toEditorOffset(action.to), insert: action.replacement } });
	editor.focus();
}

defineExpose({ focus, openSearch, replaceText, selectLocation, selectOffset, getSelectionOffset, getCursorProgress, scrollToProgress, applyAction });

onMounted(() => {
	editor = new EditorView({
		state: createState(props.text),
		parent: host.value!
	});
	editor.dispatch({ effects: setEditorFacts.of({ highlights: props.highlights ?? [], inlayHints: props.inlayHints ?? [], diagnostics: props.diagnostics ?? [] }) });
});

watch(() => [props.path, props.text, props.revision] as const, ([path, text], [oldPath]) => {
	if (!editor) return;
	if (path !== oldPath) {
		hasUnacknowledgedEdits = false;
		states.set(oldPath, editor.state);
		scrollPositions.set(oldPath, editor.scrollDOM.scrollTop);
		const saved = states.get(path);
		editor.setState(saved?.doc.toString() === text ? saved : createState(text));
		editor.dispatch({ effects: [
			wrapping.reconfigure(props.wrapLines === false ? [] : EditorView.lineWrapping),
			language.reconfigure(path.endsWith(".css") ? css() : markdown()),
			completion.reconfigure(autocompletion(path.endsWith(".css") ? {} : { override: [completionSource] }))
		] });
		editor.scrollDOM.scrollTop = scrollPositions.get(path) ?? 0;
		applyEditorFacts();
		return;
	}
	const incomingText = normalizedEditorText(text);
	if (editor.state.doc.toString() === incomingText) {
		hasUnacknowledgedEdits = false;
		applyEditorFacts();
		return;
	}
	if (hasUnacknowledgedEdits) return;
	applyingExternal = true;
	try {
		replaceText(text);
		hasUnacknowledgedEdits = false;
		applyEditorFacts();
	} finally { applyingExternal = false; }
});

watch(() => props.wrapLines, wrapLines => {
	if (editor) editor.dispatch({ effects: wrapping.reconfigure(wrapLines === false ? [] : EditorView.lineWrapping) });
});

watch(() => [props.highlights, props.inlayHints, props.diagnostics] as const, () => applyEditorFacts());

onUnmounted(() => { editor?.destroy(); editor = undefined; });
</script>

<template>
	<div v-if="path.endsWith('.amx')" class="editor-tools">
		<button class="editor-outline-toggle" type="button"
			:aria-expanded="outlineOpen" aria-controls="openamx-document-outline"
			@click="outlineOpen = !outlineOpen" @keydown.tab="focusEditorOnForwardTab">{{ outlineOpen ? "Hide outline" : "Show outline" }}</button>
		<button class="editor-outline-toggle" type="button"
			:aria-expanded="workspaceSymbolsOpen" aria-controls="openamx-workspace-symbols"
			@click="workspaceSymbolsOpen = !workspaceSymbolsOpen">Workspace symbols</button>
	</div>
	<div class="editor-workspace">
		<div ref="host" class="code-editor" :aria-label="path.endsWith('.css') ? 'CSS source editor' : 'OpenAMX source editor'"></div>
		<aside v-if="workspaceSymbolsOpen" id="openamx-workspace-symbols" class="editor-outline workspace-symbols" aria-label="Workspace symbols">
			<form class="workspace-symbol-search" @submit.prevent="searchWorkspaceSymbols">
				<input v-model="workspaceQuery" aria-label="Search workspace symbols" maxlength="256">
				<button type="submit" :disabled="workspaceSearching">Search</button>
			</form>
			<p v-if="workspaceSearching">Searching</p>
			<p v-else-if="!workspaceResults.length">No matching symbols.</p>
			<ul v-else>
				<li v-for="symbol in workspaceResults" :key="`${symbol.file}:${symbol.from}:${symbol.name}`">
					<button type="button" @click="navigateWorkspaceSymbol(symbol)">
						<span>{{ symbol.name }}</span><small>{{ symbol.kind }} · {{ symbol.file.split(/[\\/]/).pop() }}</small>
					</button>
				</li>
			</ul>
		</aside>
		<nav v-show="outlineOpen" id="openamx-document-outline" class="editor-outline" aria-label="Document outline">
			<strong>Document outline</strong>
			<ul v-if="outlineEntries.length">
				<li v-for="entry in outlineEntries" :key="identityKey(entry.symbol.target)">
					<button type="button" :aria-label="`Go to ${entry.symbol.kind} ${entry.symbol.name}`" @click="selectOutlineSymbol(entry.symbol)">
						<span>{{ entry.symbol.name }}</span><small>{{ entry.symbol.kind === 'binding' ? 'variable' : entry.symbol.kind }}</small>
					</button>
					<ul v-if="entry.children.length">
						<li v-for="child in entry.children" :key="identityKey(child.target)">
							<button type="button" :aria-label="`Go to ${child.kind} ${child.name}`" @click="selectOutlineSymbol(child)">
								<span>{{ child.name }}</span><small>{{ child.kind === 'binding' ? 'variable' : child.kind }}</small>
							</button>
						</li>
					</ul>
				</li>
			</ul>
			<p v-else>No symbols in this document.</p>
		</nav>
	</div>
	<div v-if="actions?.length" class="editor-code-actions" role="group" aria-label="Code actions">
		<button v-for="action in actions" :key="`${action.code}-${action.from}-${action.revision}`" type="button" @click="applyAction(action)">{{ action.title }}</button>
	</div>
	<div v-if="signatureHelp" class="editor-signature-help" role="status" aria-label="Signature help">
		<ul class="editor-signature-list" aria-label="Available signatures">
			<li
				v-for="(signature, index) in signatureHelp.signatures"
				:key="`${signature.label}-${index}`"
				:aria-current="index === signatureHelp.activeSignature ? 'true' : undefined"
			>
				<strong>{{ signature.label }}</strong>
				<span
					v-if="index === signatureHelp.activeSignature && signature.parameters[signatureHelp.activeParameter]"
					:aria-label="`Active parameter: ${signature.parameters[signatureHelp.activeParameter]}`"
					aria-current="true"
				>{{ signature.parameters[signatureHelp.activeParameter] }}</span>
			</li>
		</ul>
	</div>
	<form v-if="renameTarget" class="editor-rename" @submit.prevent="confirmRename" @keydown.esc.prevent="cancelRename">
		<label>Rename {{ renameTarget.name }} <input ref="renameInput" v-model="renameValue" aria-label="New symbol name" pattern="[A-Za-z][A-Za-z0-9_]*" maxlength="128"></label>
		<button type="submit">Apply</button><button type="button" @click="cancelRename">Cancel</button>
	</form>
</template>

<style scoped>
.editor-workspace { display: flex; flex: 1; min-width: 0; min-height: 0; }
.editor-outline { flex: 0 1 230px; width: 230px; max-width: 38%; min-width: 150px; overflow: auto; border-left: 1px solid var(--shell-line); padding: 8px; background: var(--shell-bg); color: var(--shell-ink); font: 11px "DM Sans", sans-serif; }
.editor-outline > strong { display: block; padding: 2px 4px 7px; }
.editor-outline ul { list-style: none; margin: 0; padding: 0; }
.editor-outline ul ul { padding-left: 12px; }
.editor-outline li { min-width: 0; }
.editor-outline li button { display: flex; width: 100%; min-height: 28px; align-items: center; justify-content: space-between; gap: 6px; border: 0; border-radius: 3px; padding: 4px; background: transparent; color: var(--shell-ink); text-align: left; font: 11px "DM Mono", monospace; }
.editor-outline li button:hover, .editor-outline li button:focus-visible { outline: 2px solid var(--shell-focus); outline-offset: -1px; background: var(--shell-raised); }
.editor-outline li button span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.editor-outline li button small { flex: 0 0 auto; color: var(--shell-muted); font: 9px "DM Sans", sans-serif; }
.editor-outline > p { margin: 4px; color: var(--shell-muted); }
.editor-outline-toggle { align-self: flex-end; min-height: 26px; margin: 4px 8px; padding: 3px 8px; border: 1px solid var(--shell-line); border-radius: 3px; background: var(--shell-surface); color: var(--shell-ink); font: 11px "DM Sans", sans-serif; }
.editor-outline-toggle:focus-visible { outline: 2px solid var(--shell-focus); outline-offset: 1px; }
.editor-tools { display: flex; justify-content: flex-end; }
.workspace-symbols { display: flex; flex-direction: column; gap: 6px; }
.workspace-symbol-search { display: flex; gap: 4px; }
.workspace-symbol-search input { width: 100%; min-width: 0; border: 1px solid var(--shell-line); border-radius: 3px; padding: 4px; background: var(--shell-surface); color: var(--shell-ink); }
.workspace-symbol-search button { border: 1px solid var(--shell-line); border-radius: 3px; padding: 3px 6px; background: var(--shell-surface); color: var(--shell-ink); }
.editor-signature-help { padding: 5px 8px; border-top: 1px solid var(--shell-line); background: var(--shell-bg); color: var(--shell-ink); font: 11px "DM Mono", monospace; }
.editor-signature-list { display: flex; flex-direction: column; gap: 4px; margin: 0; padding: 0; list-style: none; }
.editor-signature-list li { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; }
.editor-signature-list li[aria-current="true"] strong { color: var(--shell-accent); }
.editor-signature-help span { color: var(--shell-accent); }
@media (max-width: 760px) {
	.editor-outline { min-width: 110px; padding: 5px; }
	.editor-outline li button small { display: none; }
}
.code-editor :deep(.amx-token-keyword) { color: var(--amx-token-keyword); font-weight: 600; }
.code-editor :deep(.amx-token-declaration) { color: var(--amx-token-declaration); font-weight: 600; }
.code-editor :deep(.amx-token-reference) { color: var(--amx-token-reference); }
.code-editor :deep(.amx-token-field) { color: var(--amx-token-field); }
.code-editor :deep(.amx-token-type) { color: var(--amx-token-type); }
.code-editor :deep(.amx-token-literal) { color: var(--amx-token-literal); }
.code-editor :deep(.amx-diagnostic) { text-decoration: underline wavy #c33f49; text-underline-offset: 3px; }
.code-editor :deep(.amx-inlay-hint) { color: var(--shell-muted); font: inherit; opacity: .78; pointer-events: none; }
.editor-code-actions { display: flex; flex-wrap: wrap; gap: 6px; padding: 6px 8px; border-top: 1px solid var(--shell-line); background: var(--shell-bg); }
.editor-code-actions button { min-height: 28px; padding: 4px 8px; border: 1px solid var(--shell-line); border-radius: 3px; background: var(--shell-surface); color: var(--shell-ink); font: 11px "DM Sans", sans-serif; }
.editor-code-actions button:hover, .editor-code-actions button:focus-visible { outline: 2px solid var(--shell-focus); outline-offset: 1px; }
.editor-rename { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; padding: 7px 8px; border-top: 1px solid var(--shell-line); background: var(--shell-bg); color: var(--shell-ink); font: 11px "DM Sans", sans-serif; }
.editor-rename label { display: flex; flex: 1; min-width: 180px; align-items: center; gap: 7px; }
.editor-rename input { min-width: 0; flex: 1; min-height: 28px; padding: 4px 6px; border: 1px solid var(--shell-line); border-radius: 3px; background: var(--shell-surface); color: var(--shell-ink); font: 12px "DM Mono", monospace; }
.editor-rename button { min-height: 28px; padding: 4px 8px; border: 1px solid var(--shell-line); border-radius: 3px; background: var(--shell-surface); color: var(--shell-ink); font: 11px "DM Sans", sans-serif; }
</style>