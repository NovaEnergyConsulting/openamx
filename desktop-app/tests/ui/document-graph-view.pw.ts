import { expect, test } from "@playwright/test";

type GraphCall = {
	operation: string;
	maxRequestTime?: number;
	graph?: { positions: Record<string, { x: number; y: number }>; viewport: { x: number; y: number; zoom: number } };
	expectedRevision?: string;
};
type GraphHarnessWindow = Window & {
	__openamxHarnessSnapshot: () => {
		activePath: string | null;
		explorerCalls: Array<{ operation: string; path?: string; action?: string }>;
		projectGraphCalls: GraphCall[];
		previewInvalidationMaxRequestTime?: number;
		projectGraphState?: { positions: Record<string, { x: number; y: number }>; viewport: { x: number; y: number; zoom: number } };
		explorerCollapsed: boolean;
		explorerWidth: number;
	};
};

async function graphSnapshot(page: import("@playwright/test").Page) {
	return page.evaluate(() => (window as GraphHarnessWindow).__openamxHarnessSnapshot());
}

async function openGraph(page: import("@playwright/test").Page, scenario = "project-graph-view") {
	await page.goto(`/?scenario=${scenario}`);
	await expect(page.getByRole("button", { name: "Graph view" })).toHaveCount(0);
	await page.getByRole("button", { name: "Open project" }).click();
	const toggle = page.getByRole("button", { name: "Graph view" });
	await expect(toggle).toHaveAttribute("aria-pressed", "false");
	await toggle.click();
	if (scenario === "graph-empty") {
		await expect(page.getByText("This project has no graph nodes.")).toBeVisible();
	} else if (scenario !== "graph-rpc-failure") {
		await expect(page.getByRole("region", { name: "Project graph canvas" })).toBeVisible();
	}
	return toggle;
}

test("graph view replaces both document panes and supports keyboard and external navigation", async ({ page }) => {
	const toggle = await openGraph(page);
	const actions = page.locator(".explorer-actions").getByRole("button");
	await expect(actions).toHaveCount(3);
	await expect(actions.nth(0)).toHaveAttribute("aria-label", "Graph view");
	await expect(actions.nth(1)).toHaveAttribute("aria-label", "Project Files");
	await expect(actions.nth(2)).toHaveAttribute("aria-label", "Minimize project explorer");
	await expect(toggle).toHaveAttribute("aria-pressed", "true");
	await expect(page.locator(".editor-pane")).toHaveCount(0);
	await expect(page.locator(".preview-pane")).toHaveCount(0);
	await expect(page.locator(".explorer")).toBeVisible();
	await expect(page.getByText("imports", { exact: true })).toBeVisible();
	await expect(page.locator(".vue-flow__node")).toHaveCount(4);
	await expect(page.locator('.vue-flow__node[data-id^="endpoint"]')).toHaveCount(0);
	await expect(page.getByRole("button", { name: "Open data.csv, data.csv" })).toBeVisible();
	await expect(page.getByText("data input", { exact: true })).toBeVisible();

	await page.getByRole("button", { name: "Open externally preview.html, reports/preview.html" }).click();
	await expect.poll(async () => (await graphSnapshot(page)).explorerCalls.at(-1)).toEqual({
		operation: "openProjectItem",
		path: "reports/preview.html",
		action: "open"
	});
	await expect(toggle).toHaveAttribute("aria-pressed", "true");

	const report = page.getByRole("button", { name: "Open Sprint 042 report, report.amx" });
	await report.focus();
	await page.keyboard.press("Enter");
	await expect(toggle).toHaveAttribute("aria-pressed", "false");
	await expect.poll(async () => (await graphSnapshot(page)).activePath).toMatch(/report\.amx$/);

	await toggle.click();
	await expect(page.getByRole("region", { name: "Project graph canvas" })).toBeVisible();
	const second = page.getByRole("button", { name: "Open Second fixture, second.amx" });
	await second.focus();
	await page.keyboard.press("Space");
	await expect(toggle).toHaveAttribute("aria-pressed", "false");
	await expect.poll(async () => (await graphSnapshot(page)).activePath).toMatch(/second\.amx$/);
});

test("graph generation uses an extended per-request RPC timeout", async ({ page }) => {
	await openGraph(page);
	const graphCall = (await graphSnapshot(page)).projectGraphCalls.find(call => call.operation === "getProjectGraph");
	expect(graphCall?.maxRequestTime).toBe(15_000);
});

test("graph view gives preview cleanup an extended per-request RPC timeout", async ({ page }) => {
	await page.goto("/?scenario=project-graph-view");
	await page.getByRole("button", { name: "Open project" }).click();
	await expect(page.locator(".preview-pane iframe")).toBeVisible();
	await expect(page.frameLocator(".preview-pane iframe").locator("body")).toContainText("Current preview");
	await page.getByRole("button", { name: "Graph view" }).click();
	await expect(page.getByRole("region", { name: "Project graph canvas" })).toBeVisible();
	await expect.poll(async () => (await graphSnapshot(page)).previewInvalidationMaxRequestTime).toBe(15_000);
});

test("graph state saves dragged node positions and viewport through revision-aware RPC", async ({ page }) => {
	await openGraph(page);
	const node = page.locator('.vue-flow__node[data-id="file-second"]');
	const bounds = await node.boundingBox();
	if (!bounds) throw new Error("The second graph node has no visible bounds.");
	await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
	await page.mouse.down();
	await page.mouse.move(bounds.x + bounds.width / 2 + 60, bounds.y + bounds.height / 2 + 40, { steps: 6 });
	await page.mouse.up();

	await expect.poll(async () => {
		const calls = (await graphSnapshot(page)).projectGraphCalls.filter(call => call.operation === "setProjectGraphState");
		return calls.some(call => call.graph?.positions["file-second"] !== undefined);
	}).toBe(true);

	const latestSave = (await graphSnapshot(page)).projectGraphCalls
		.filter(call => call.operation === "setProjectGraphState")
		.at(-1);
	expect(latestSave?.expectedRevision).toBeDefined();
	expect(latestSave?.graph?.viewport.zoom).toBeGreaterThan(0);
	await expect.poll(async () => (await graphSnapshot(page)).projectGraphState?.positions["file-second"]).toBeDefined();
	const savedTransform = await node.evaluate(element => (element as HTMLElement).style.transform);
	await page.getByRole("button", { name: "Graph view" }).click();
	await page.getByRole("button", { name: "Graph view" }).click();
	await expect(page.getByRole("region", { name: "Project graph canvas" })).toBeVisible();
	await expect.poll(async () => node.evaluate(element => (element as HTMLElement).style.transform)).toBe(savedTransform);
});

test("legacy endpoint positions do not create non-file graph nodes", async ({ page }) => {
	await openGraph(page, "graph-legacy-endpoint-position");
	await expect(page.locator(".vue-flow__node")).toHaveCount(4);
	await expect(page.locator('.vue-flow__node[data-id^="endpoint"]')).toHaveCount(0);
});

test("graph request and saved-state failures are reported distinctly from an empty graph", async ({ page }) => {
	const graphToggle = await openGraph(page, "graph-rpc-failure");
	await expect(page.getByRole("alert")).toContainText("Simulated graph request failure.");
	await expect(page.getByRole("region", { name: "Project graph canvas" })).toHaveCount(0);
	await expect(page.getByText("This project has no graph nodes.")).toHaveCount(0);
	await expect(graphToggle).toHaveAttribute("aria-pressed", "true");

	await page.goto("/?scenario=graph-state-failure");
	await page.getByRole("button", { name: "Open project" }).click();
	await page.getByRole("button", { name: "Graph view" }).click();
	await expect(page.getByRole("region", { name: "Project graph canvas" })).toBeVisible();
	await expect(page.getByRole("alert")).toContainText("Saved graph state could not be loaded: Simulated graph-state load failure.");
});

test("the minimized explorer keeps graph and Project Files controls reachable", async ({ page }) => {
	const toggle = await openGraph(page);
	await page.getByRole("button", { name: "Minimize project explorer" }).click();

	const expand = page.getByRole("button", { name: "Expand project explorer" });
	await expect(expand).toBeVisible();
	await expect(page.getByRole("button", { name: "Graph view" })).toHaveAttribute("aria-pressed", "true");
	const files = page.getByRole("button", { name: "Project Files", exact: true });
	await expect(files).toBeVisible();
	await files.click();
	await expect(page.getByRole("menu", { name: "Project Files" })).toBeVisible();
	await page.keyboard.press("Escape");
	await expect.poll(async () => (await graphSnapshot(page)).explorerCollapsed).toBe(true);

	await page.getByRole("button", { name: "Graph view" }).click();
	await expect(toggle).toHaveAttribute("aria-pressed", "false");
	await expect(expand).toBeVisible();
	await expect(files).toBeVisible();
	await expand.click();
	await expect(page.locator("#project-search")).toBeVisible();
	await expect.poll(async () => (await graphSnapshot(page)).explorerCollapsed).toBe(false);
	await expect.poll(async () => (await graphSnapshot(page)).explorerWidth).toBeGreaterThanOrEqual(160);
});

test("graph and explorer controls stay within narrow and wide workbench layouts", async ({ page }) => {
	await openGraph(page);
	await page.getByRole("button", { name: "Minimize project explorer" }).click();

	for (const width of [820, 1024, 1440]) {
		await page.setViewportSize({ width, height: 720 });
		await expect(page.getByRole("button", { name: "Graph view" })).toBeVisible();
		await expect(page.getByRole("button", { name: "Project Files", exact: true })).toBeVisible();
		await expect(page.locator(".project-graph-controls")).toBeVisible();
		const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
		expect(pageWidth).toBeLessThanOrEqual(width);
	}
});

test("Help Center explains graph navigation and explorer minimization", async ({ page }) => {
	await page.goto("/?help-section=project-explorer");
	const help = page.getByRole("dialog");
	await expect(help).toContainText("The compact icon toolbar provides Graph view and Project Files actions");
	await expect(help).toContainText("Graph view to explore document relationships");
	await expect(help).toContainText("press Enter/Space");
	await expect(help).toContainText("Minimize project explorer");
	await expect(help).toContainText("Expand project explorer");
});

test("empty graph and document graph issues have explicit accessible states", async ({ page }) => {
	await openGraph(page, "graph-empty");
	await expect(page.getByText("This project has no graph nodes.")).toBeVisible();
	await expect(page.getByRole("region", { name: "Project graph canvas" })).toHaveCount(0);

	const toggle = await openGraph(page, "graph-issue");
	const issues = page.getByRole("list", { name: "Project graph issues" });
	await expect(issues).toContainText("Simulated document analysis issue.");
	await issues.getByRole("button", { name: "Open affected file" }).click();
	await expect(toggle).toHaveAttribute("aria-pressed", "false");
});

test("graph entry centers the active document and fits the project when none is active", async ({ page }) => {
	await openGraph(page);
	const canvas = await page.locator(".project-graph-canvas").boundingBox();
	const active = await page.locator('.vue-flow__node[data-id="file-report"]').boundingBox();
	if (!canvas || !active) throw new Error("The active document node or graph canvas is not visible.");
	expect(Math.abs(active.x + active.width / 2 - (canvas.x + canvas.width / 2))).toBeLessThan(20);
	expect(Math.abs(active.y + active.height / 2 - (canvas.y + canvas.height / 2))).toBeLessThan(20);

	await openGraph(page, "graph-no-active");
	const fitCanvas = await page.locator(".project-graph-canvas").boundingBox();
	if (!fitCanvas) throw new Error("The project graph canvas is not visible.");
	for (const node of await page.locator(".vue-flow__node").all()) {
		const bounds = await node.boundingBox();
		if (!bounds) throw new Error("A project graph node has no visible bounds.");
		expect(bounds.x).toBeGreaterThanOrEqual(fitCanvas.x - 1);
		expect(bounds.y).toBeGreaterThanOrEqual(fitCanvas.y - 1);
		expect(bounds.x + bounds.width).toBeLessThanOrEqual(fitCanvas.x + fitCanvas.width + 1);
		expect(bounds.y + bounds.height).toBeLessThanOrEqual(fitCanvas.y + fitCanvas.height + 1);
	}
});
