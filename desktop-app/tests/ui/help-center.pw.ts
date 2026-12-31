import { expect, test, type Page, type TestInfo } from "@playwright/test";

const expectedTopicIds = [
	"getting-started", "starters", "language", "language-v0.12", "language-v0.13", "language-v0.14", "language-v0.16", "language-v0.27", "language-v0.9", "documents",
	"project-explorer", "commands", "workbench-layout", "data", "preview-export", "recovery", "diagnostics", "release-notes"
];
const expectedSearchTerms = [
	["getting-started", "welcome first project starter create open"],
	["starters", "example templates hello asset management operation note guided guide journey numbered offline"],
	["language", "language syntax code fence markdown let type function import export input record table chart cli"],
	["language-v0.13", "language v0.13 diagram animated animation time canvas crank slider battery resistor line rectangle circle text arrow playback scrub loop AMXD PDF DOCX accessibility offline"],
	["language-v0.14", "language v0.14 is type check structural record enum list optional nullable measurement dimension PI E sin cos tan asin acos atan sinh cosh tanh asinh acosh atanh ln log exp len trim left right format Unicode code points locale grouping percent currency AMXSL001 AMXSL002 AMXSL003 AMXSL004 AMXSL005 AMXSL006"],
	["language-v0.16", "language v0.16 function body function bodies statements braced expression body return AMXF4001 AMXF4002 AMX3002 AMX3006 lexical local scope parameter list copy deep nested array loop fallback"],
	["language-v0.27", "language v0.27 numerical API native an array matrix broadcasting dtype measurement Complex FFT random Generator seeded transpiler TypeScript allclose"],
	["language-v0.12", "language v0.12 record inheritance extends override effective fields enum enumeration primitive values braced if expression statement return AMX3011 AMX3021"],
	["language-v0.9", "v0.9 migration record constructor equals = colon annotation string escape interpolation list index dimension unit measurement conversion JSON CSV"],
	["documents", "active tab import source editor save intelligence rename"],
	["project-explorer", "project explorer search folders files create AMX CSV JSON CSS duplicate move rename drag drop multi-select selection keyboard cut copy paste clipboard context menu Trash restore reveal copy path graph view node relationships imports exports inputs outputs minimize collapse restore"],
	["commands", "commands command palette Ctrl Shift P Cmd keyboard search select up down enter return escape shortcut"],
	["workbench-layout", "workbench layout resize splitter panels explorer editor context preview inputs runtime bottom run cancel progress details results diagnostics export focus"],
	["data", "csv json external private mapping schema validation"],
	["preview-export", "run preview cancel stale html offline interactive charts legend zoom static pdf data table docx json csv"],
	["recovery", "conflict autosave crash restore discard recovery"],
	["diagnostics", "logs export privacy path secret credential source input"],
	["release-notes", "version changes release notes feature"]
];

async function openHelp(page: Page, width: number, height: number) {
	await page.setViewportSize({ width, height });
	await page.goto("/");
	await page.locator("button[aria-label='Help and shortcuts']").click();
	await expect(page.getByRole("dialog", { name: "Help and shortcuts" })).toBeVisible();
}

async function dialogBounds(page: Page) {
	return page.locator(".help-dialog").evaluate(element => {
		const { x, y, width, height } = element.getBoundingClientRect();
		return { x, y, width, height };
	});
}

async function captureHelp(page: Page, testInfo: TestInfo, name: string) {
	await page.screenshot({ path: testInfo.outputPath(name), animations: "disabled", style: "#fail-next-preview { display: none !important; }" });
}

test("bundled help keeps stable topics, local search, registry shortcuts, routing, and app-owned actions", async ({ page }) => {
	const externalRequests: string[] = [];
	page.on("request", request => {
		if (new URL(request.url()).origin !== "http://127.0.0.1:4183") externalRequests.push(request.url());
	});
	await openHelp(page, 1440, 900);
	const topicButtons = page.locator(".help-topics [data-topic-id]");
	await expect(topicButtons).toHaveCount(expectedTopicIds.length);
	await expect(topicButtons.evaluateAll(elements => elements.map(element => element.getAttribute("data-topic-id")))).resolves.toEqual(expectedTopicIds);
	await expect(page.locator(".help-release h3")).toHaveText("Release notes · V0.21.1");

	const search = page.getByRole("searchbox", { name: "Search help and commands" });
	await search.fill("imports");
	await expect(page.locator(".help-topics [data-topic-id='language']")).toBeVisible();
	await expect(page.locator(".help-topics [data-topic-id='documents']")).toBeVisible();
	for (const [id, terms] of expectedSearchTerms) {
		await search.fill(terms);
		await expect(page.locator(`.help-topics [data-topic-id='${id}']`), `${id} search terms`).toBeVisible();
	}
	await search.fill("project explorer");
	const explorerTopic = page.locator(".help-topics [data-topic-id='project-explorer']");
	await explorerTopic.click();
	await expect(page.locator(".help-content")).toContainText("project files and folders");
	await expect(page.locator(".help-content")).toContainText("Drag selected files or folders onto a folder or the project root to move them. Rename a file or folder from its context menu");
	await search.fill("command palette");
	const commandsTopic = page.locator(".help-topics [data-topic-id='commands']");
	await commandsTopic.click();
	await expect(page.locator(".help-content")).toContainText("Ctrl+Shift+P on Windows/Linux");
	await expect(page.locator(".help-content")).toContainText("Use Up/Down");
	await search.fill("workbench layout");
	const layoutTopic = page.locator(".help-topics [data-topic-id='workbench-layout']");
	await layoutTopic.click();
	await expect(page.locator(".help-content")).toContainText("remembered separately for each project");
	await expect(page.locator(".help-content")).toContainText("Runtime panel stays along the bottom");
	await search.fill("v0.21.1");
	const releaseTopic = page.locator(".help-topics [data-topic-id='release-notes']");
	await releaseTopic.click();
	await expect(page.locator(".help-content")).toContainText("V0.21.1 - Language, TypeScript, and desktop update improvements");
	await expect(page.locator(".help-content")).toContainText("initial live preview when activated");
	await expect(page.locator(".help-content")).toContainText("stable desktop update checks at startup and on request");
	await expect(page.locator(".help-content")).toContainText("V0.20 installations need a normal V0.21 installer upgrade");
	await search.fill("transpilation TypeScript");
	await expect(page.locator(".help-topics [data-topic-id='language']")).toBeVisible();
	await page.locator(".help-topics [data-topic-id='language']").click();
	await expect(page.locator(".help-content")).toContainText("generated TypeScript is not executed");
	await search.fill("offline");
	const previewTopic = page.locator(".help-topics [data-topic-id='preview-export']");
	await previewTopic.click();
	await expect(page.locator(".help-content")).toContainText("PDF charts are static");
	await expect(page.locator(".help-content")).toContainText("PDF charts are static with complete data tables");
	await search.fill("measurement conversion");
	const v09Topic = page.locator(".help-topics [data-topic-id='language-v0.9']");
	const v012Topic = page.locator(".help-topics [data-topic-id='language-v0.12']");
	await search.fill("effective fields");
	await expect(v012Topic).toBeVisible();
	await v012Topic.click();
	await expect(page.locator(".help-content")).toContainText("does not make the child assignable to its parent");
	await expect(page.locator(".help-content")).toContainText("numbering starts at 1");
	await expect(page.locator(".help-content")).toContainText("explicit value return on every path");
	await expect(page.locator(".help-content")).toContainText("Branch declarations stay local");
	await search.fill("loop");
	const v013Topic = page.locator(".help-topics [data-topic-id='language-v0.13']");
	await expect(v013Topic).toBeVisible();
	await v013Topic.click();
	await expect(page.locator(".help-content")).toContainText("start paused at the interval's lower bound");
	await expect(page.locator(".help-content")).toContainText("PDF titles and descriptions are visible and searchable");
	await expect(page.locator(".help-content")).toContainText("no screen-reader, minimum-host, or cross-platform qualification");
	await search.fill("code points");
	const v014Topic = page.locator(".help-topics [data-topic-id='language-v0.14']");
	await expect(v014Topic).toBeVisible();
	await v014Topic.click();
	await expect(page.locator(".help-content")).toContainText("A valid mismatch returns false");
	await expect(page.locator(".help-content")).toContainText("dimensionless Measurements");
	await expect(page.locator(".help-content")).toContainText("Unicode 15.1 White_Space");
	await expect(page.locator(".help-content")).toContainText("exact syntax, diagnostics, and limits");
	await search.fill("function body");
	const v016Topic = page.locator(".help-topics [data-topic-id='language-v0.16']");
	await expect(v016Topic).toBeVisible();
	await v016Topic.click();
	await expect(page.locator(".help-content")).toContainText("AMXF4001 marks missing return at the closing brace");
	await expect(page.locator(".help-content")).toContainText("independent recursive array copy");
	await expect(page.locator(".help-content")).toContainText("docs/language-spec-v0.16.md");
	await expect(page.locator(".help-content")).toContainText("examples/15_Function_Bodies.amx");
	await search.fill("measurement conversion");
	await expect(v09Topic).toBeVisible();
	await v09Topic.click();
	await expect(page.locator(".help-content")).toContainText("Record constructor fields use =");
	await expect(page.locator(".help-content")).toContainText("List indexes are 1-based");
	await search.fill("Ctrl/Cmd+S");
	await expect(page.locator(".help-shortcuts")).toContainText("Save active tab");
	await expect(page.locator(".help-shortcuts")).toContainText("Ctrl/Cmd+S");
	await expect(search).toHaveValue("Ctrl/Cmd+S");
	await search.fill("");
	await page.keyboard.press("Escape");

	await page.keyboard.press("Control+Shift+P");
	await page.getByRole("textbox", { name: "Search commands" }).fill("Release notes");
	await page.getByRole("dialog", { name: "Commands" }).getByRole("button", { name: "Release notes" }).click();
	await expect(page.locator(".help-topics [data-topic-id='release-notes']")).toHaveAttribute("aria-current", "page");

	await page.goto("/?help-section=language");
	await expect(page.locator(".help-topics [data-topic-id='language']")).toHaveAttribute("aria-current", "page");
	await page.goto("/?help-section=not-a-topic");
	await expect(page.locator(".help-topics [data-topic-id='getting-started']")).toHaveAttribute("aria-current", "page");

	await page.goto("/");
	await page.locator("button[aria-label='Help and shortcuts']").click();
	await page.getByRole("button", { name: "Create a project with Hello OpenAMX" }).click();
	await expect(page.getByRole("dialog", { name: "Help and shortcuts" })).toHaveCount(0);
	await expect(page.getByRole("status")).toContainText("Created a starter project");

	await page.locator("button[aria-label='Help and shortcuts']").click();
	const startersTopic = page.locator(".help-topics [data-topic-id='starters']");
	await startersTopic.click();
	await expect(page.locator(".help-content")).toContainText("numbered 00-15 guide");
	const starterItems = page.locator(".starter-list .starter-item");
	await expect(starterItems).toHaveCount(3);
	await expect(starterItems.nth(0)).toContainText("Hello OpenAMX");
	await expect(starterItems.nth(1)).toContainText("Operations note");
	await expect(starterItems.nth(2)).toContainText("OpenAMX learning guide");
	await expect(starterItems.nth(2).getByRole("button", { name: "Create guided project" })).toBeVisible();
	await page.keyboard.press("Escape");

	await page.locator("button[aria-label='Help and shortcuts']").click();
	await page.locator(".help-topics [data-topic-id='diagnostics']").click();
	const downloadPromise = page.waitForEvent("download");
	await page.getByRole("button", { name: "Download diagnostic summary" }).click();
	const download = await downloadPromise;
	expect(download.suggestedFilename()).toBe("openamx-diagnostic-summary.json");
	expect(externalRequests).toEqual([]);
});

test("help frame stays viewport-bounded with fixed chrome and a scrollable body", async ({ page }, testInfo) => {
	for (const viewport of [
		{ width: 1024, height: 720, name: "1024x720" },
		{ width: 1440, height: 900, name: "1440x900" }
	]) {
		await openHelp(page, viewport.width, viewport.height);
		const dialog = page.locator(".help-dialog");
		const initial = await dialogBounds(page);
		expect(initial.x).toBeGreaterThanOrEqual(0);
		expect(initial.y).toBeGreaterThanOrEqual(0);
		expect(initial.x + initial.width).toBeLessThanOrEqual(viewport.width);
		expect(initial.y + initial.height).toBeLessThanOrEqual(viewport.height);
		expect(initial.width).toBeGreaterThanOrEqual(viewport.width * 0.75);
		expect(initial.width).toBeLessThanOrEqual(viewport.width * 0.81);
		expect(initial.height).toBeGreaterThanOrEqual(viewport.height * 0.75);
		expect(initial.height).toBeLessThanOrEqual(viewport.height * 0.81);

		const header = await page.locator(".help-header").boundingBox();
		const search = await page.locator(".help-search").boundingBox();
		const footer = await page.locator(".help-footer").boundingBox();
		const body = page.locator(".help-layout");
		const scrollMetrics = await body.evaluate(element => ({ scrollHeight: element.scrollHeight, clientHeight: element.clientHeight }));
		expect(scrollMetrics.scrollHeight).toBeGreaterThan(scrollMetrics.clientHeight);
		await captureHelp(page, testInfo, `sprint046-help-${viewport.name}.png`);
		await body.evaluate(element => { element.scrollTop = element.scrollHeight; });
		await expect.poll(() => body.evaluate(element => element.scrollTop)).toBeGreaterThan(0);
		const chromeBounds = async () => Promise.all([".help-header", ".help-search", ".help-footer"].map(selector => page.locator(selector).boundingBox()));
		const originalChrome = [header, search, footer];
		for (const [index, bounds] of (await chromeBounds()).entries()) expect(Math.abs(bounds!.y - originalChrome[index]!.y)).toBeLessThanOrEqual(1);

		const query = page.getByRole("searchbox", { name: "Search help and commands" });
		for (const term of ["recovery", "preview", "no-such-help-topic"]) {
			await query.fill(term);
			expect(await dialogBounds(page), `${viewport.name} after ${term}`).toEqual(initial);
			for (const [index, bounds] of (await chromeBounds()).entries()) expect(Math.abs(bounds!.y - originalChrome[index]!.y), `${viewport.name} chrome ${index} after ${term}`).toBeLessThanOrEqual(1);
		}
		if (viewport.name === "1024x720") console.log(`Help visual: ${viewport.name}; fixed frame ${Math.round(initial.width)}x${Math.round(initial.height)}; body ${scrollMetrics.clientHeight}px viewport / ${scrollMetrics.scrollHeight}px content.`);
		await page.goto("about:blank");
	}
});
