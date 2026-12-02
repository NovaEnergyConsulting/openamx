import { expect, test, type Page } from "@playwright/test";

const sourceEditor = (page: Page) => page.getByRole("textbox", { name: "OpenAMX source" });
const lastAnalysis = (page: Page) => page.evaluate(() =>
	(window as Window & { __openamxHarnessSnapshot: () => { lastAnalysis?: { diagnostics: Array<{ code: string; line?: number; column?: number }>; symbols?: Array<{ name: string; declaration: boolean }> } } })
		.__openamxHarnessSnapshot().lastAnalysis
);

async function clickLastTextOccurrence(page: Page, value: string, control = false, occurrenceFromEnd = 0) {
	const point = await page.locator(".cm-content").evaluate((content, options: { value: string; occurrenceFromEnd: number }) => {
		const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
		const nodes: Text[] = [];
		let combined = "";
		for (let node = walker.nextNode(); node; node = walker.nextNode()) {
			if (!(node instanceof Text)) continue;
			nodes.push(node);
			combined += node.data;
		}
		const occurrences: number[] = [];
		for (let index = combined.indexOf(options.value); index >= 0; index = combined.indexOf(options.value, index + 1)) occurrences.push(index);
		const from = occurrences[occurrences.length - 1 - options.occurrenceFromEnd] ?? -1;
		if (from < 0) throw new Error(`Could not find ${options.value} in the editor.`);
		const to = from + options.value.length;
		let offset = 0;
		let start: { node: Text; offset: number } | undefined;
		let end: { node: Text; offset: number } | undefined;
		for (const node of nodes) {
			const next = offset + node.data.length;
			if (!start && from >= offset && from < next) start = { node, offset: from - offset };
			if (to > offset && to <= next) { end = { node, offset: to - offset }; break; }
			offset = next;
		}
		if (!start || !end) throw new Error(`Could not locate ${options.value} in the editor text nodes.`);
		const range = document.createRange();
		range.setStart(start.node, start.offset);
		range.setEnd(end.node, end.offset);
		const bounds = range.getBoundingClientRect();
		return { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
	}, { value, occurrenceFromEnd });
	if (control) await page.keyboard.down("Control");
	try { await page.mouse.click(point.x, point.y); }
	finally { if (control) await page.keyboard.up("Control"); }
}

async function selectedLine(page: Page) {
	return page.locator(".cm-content").evaluate(content => {
		const selection = window.getSelection();
		const anchor = selection?.anchorNode;
		const element = anchor instanceof Element ? anchor : anchor?.parentElement;
		return element?.closest(".cm-line")?.textContent ?? "";
	});
}

async function openWorkbench(page: Page, text: string) {
	await page.goto("/");
	await page.getByRole("button", { name: "Open project" }).click();
	const editor = sourceEditor(page);
	await editor.fill(text);
	return editor;
}

const validText = [
	"# V0.12 editor acceptance",
	"",
	"```amx",
	"type Identifier {",
	"  id: String",
	"}",
	"type Asset extends Identifier {",
	"  tag: String",
	"}",
	"enum Status = {",
	"  DRAFT,",
	"  ACTIVE",
	"}",
	'let asset: Asset = Asset { id = "A-1", tag = "pump" }',
	"let current: Status = Status.ACTIVE",
	"let selected: Status = if true {",
	"  return Status.ACTIVE",
	"} else {",
	"  return Status.DRAFT",
	"}",
	"```",
	""
].join("\n");

test("V0.12 syntax highlighting and enum-member navigation render in the desktop editor", async ({ page }) => {
	const editor = await openWorkbench(page, validText);
	await expect.poll(async () => page.locator(".amx-token-keyword").allTextContents()).toContain("extends");
	await expect.poll(async () => page.locator(".amx-token-declaration").allTextContents()).toContain("ACTIVE");
	await expect.poll(async () => page.locator(".amx-token-field").allTextContents()).toContain("id");
	await expect.poll(async () => page.locator(".amx-token-reference").allTextContents()).toContain("Status");
	await expect.poll(() => lastAnalysis(page)).toMatchObject({
		symbols: expect.arrayContaining([expect.objectContaining({ name: "ACTIVE", declaration: false })])
	});

	await clickLastTextOccurrence(page, "ACTIVE", true, 1);
	await expect.poll(() => selectedLine(page)).toBe("  ACTIVE");
});

test("V0.23 syntax renders parser-derived Complex and DateTime decorations only in AMX", async ({ page }) => {
	const text = [
		"Narrative mentions 5im, Complex, DateTimeUnit.days, and now().",
		"```js",
		"let inert = 5im + now()",
		"```",
		"```amx",
		"let complexValue: Complex = -5im + 2 + 3im",
		"let dateUnit: DateTimeUnit = DateTimeUnit.days",
		"let localNow = now()",
		"let localDate = createDateTime(1, 1, 2024)",
		'let elapsedDays = dateDiff("2024-01-01T00:00:00Z", "2024-01-02T00:00:00Z", DateTimeUnit.days)',
		'let nextMonth = addToDateTime("2024-01-31T00:00:00Z", 1, DateTimeUnit.months)',
		'let priorDay = subtractFromDateTime("2024-01-02T00:00:00Z", 1, DateTimeUnit.days)',
		"```",
		""
	].join("\n");
	await openWorkbench(page, text);

	await expect.poll(() => page.locator(".amx-token-literal").allTextContents()).toContain("5im");
	await expect.poll(() => page.locator(".amx-token-type").allTextContents()).toContain("Complex");
	await expect.poll(() => page.locator(".amx-token-type").allTextContents()).toContain("DateTimeUnit");
	await expect.poll(() => page.locator(".amx-token-keyword").allTextContents()).toContain("-");
	await expect.poll(() => page.locator(".amx-token-keyword").allTextContents()).toContain("+");
	await expect.poll(() => page.locator(".amx-token-field").allTextContents()).toContain("days");
	await expect.poll(() => page.locator(".amx-token-field").allTextContents()).toContain("months");
	for (const name of ["now", "createDateTime", "dateDiff", "addToDateTime", "subtractFromDateTime"])
		await expect.poll(() => page.locator(".amx-token-reference").allTextContents()).toContain(name);
	await expect(page.locator(".amx-token-literal").filter({ hasText: "5im" })).toHaveCount(1);
});

test("V0.12 enum-member completion is available in the desktop editor", async ({ page }) => {
	const closeFence = validText.lastIndexOf("```");
	const completionText = `${validText.slice(0, closeFence)}let selectedStatus: Status = Status.\n${validText.slice(closeFence)}`;
	const editor = await openWorkbench(page, completionText);
	await expect.poll(() => page.locator(".amx-diagnostic").count()).toBeGreaterThan(0);
	await clickLastTextOccurrence(page, "Status.");
	await expect.poll(() => selectedLine(page)).toContain("Status.");
	await editor.press("End");
	await expect(page.locator(".cm-editor.cm-focused")).toHaveCount(1);
	await page.keyboard.press("Control+Space");
	await expect(page.locator(".cm-tooltip-autocomplete")).toContainText("ACTIVE");
});

test("V0.12 duplicate enum diagnostics are marked at the offending member in the desktop editor", async ({ page }) => {
	const invalidText = [
		"```amx",
		"enum Status = {",
		"  ACTIVE,",
		"  ACTIVE",
		"}",
		"```",
		""
	].join("\n");
	await openWorkbench(page, invalidText);
	await expect.poll(() => lastAnalysis(page)).toMatchObject({ diagnostics: [{ code: "AMX3016", line: 4, column: 3 }] });
	const diagnostic = page.locator(".amx-diagnostic");
	await expect(diagnostic).toHaveCount(1);
	await expect(diagnostic).toHaveText("A");
	await expect.poll(() => diagnostic.evaluate(mark => mark.closest(".cm-line")?.textContent ?? "")).toBe("  ACTIVE");
});
