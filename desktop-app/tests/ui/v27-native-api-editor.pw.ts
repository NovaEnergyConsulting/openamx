import { expect, test, type Page } from "@playwright/test";

const sourceEditor = (page: Page) => page.getByRole("textbox", { name: "OpenAMX source" });

async function clickLastTextOccurrence(page: Page, value: string) {
	const point = await page.locator(".cm-content").evaluate((content, search) => {
		const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
		const nodes: Text[] = [];
		let combined = "";
		for (let node = walker.nextNode(); node; node = walker.nextNode()) {
			if (!(node instanceof Text)) continue;
			nodes.push(node);
			combined += node.data;
		}
		const from = combined.lastIndexOf(search);
		if (from < 0) throw new Error(`Could not find ${search} in the editor.`);
		const to = from + search.length;
		let offset = 0;
		let start: { node: Text; offset: number } | undefined;
		let end: { node: Text; offset: number } | undefined;
		for (const node of nodes) {
			const next = offset + node.data.length;
			if (!start && from >= offset && from < next) start = { node, offset: from - offset };
			if (to > offset && to <= next) { end = { node, offset: to - offset }; break; }
			offset = next;
		}
		if (!start || !end) throw new Error(`Could not locate ${search} in the editor text nodes.`);
		const range = document.createRange();
		range.setStart(start.node, start.offset);
		range.setEnd(end.node, end.offset);
		const bounds = range.getBoundingClientRect();
		return { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
	}, value);
	await page.mouse.click(point.x, point.y);
}

test("desktop CodeMirror presents native completions and every active signature overload", async ({ page }) => {
	const source = [
		"# V0.27 editor integration",
		"",
		"```amx",
		"let matrix = [[1]]",
		"let inverse = an.linalg.inv(matrix)",
		"let added = an.add([1], [2])",
		"```",
		""
	].join("\n");
	await page.goto("/");
	await page.getByRole("button", { name: "Open project" }).click();
	const editor = sourceEditor(page);
	await editor.fill(source);

	await clickLastTextOccurrence(page, "inv");
	await editor.press("Control+Space");
	const completionMenu = page.locator(".cm-tooltip-autocomplete");
	await expect(completionMenu).toContainText("inv");

	await editor.press("Escape");
	await expect(completionMenu).toBeHidden();
	await clickLastTextOccurrence(page, "[2]");
	const signatureHelp = page.locator(".editor-signature-help");
	await expect(signatureHelp).toBeVisible();
	await expect.poll(async () => signatureHelp.locator("li").count()).toBeGreaterThan(1);
	await expect(signatureHelp).toContainText("an.add(");
	await expect(signatureHelp.locator('li[aria-current="true"]')).toHaveCount(1);
	await expect(signatureHelp.locator('[aria-label^="Active parameter:"]')).toHaveCount(1);
	await expect(signatureHelp.locator('[aria-label^="Active parameter:"]')).toContainText("x2");
});
