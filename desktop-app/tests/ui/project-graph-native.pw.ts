import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium, expect, test, type Page } from "@playwright/test";

type GraphPosition = { x: number; y: number };
type GraphState = {
	positions: Record<string, GraphPosition>;
	viewport: { x: number; y: number; zoom: number };
};
type RpcResponse<T> = ({ ok: true } & T) | { ok: false; error: { message: string } };
type GraphRpc = {
	request: {
		openProject(params: { path: string }): Promise<RpcResponse<Record<string, unknown>>>;
		openDocument(params: { path: string }): Promise<RpcResponse<Record<string, unknown>>>;
		getProjectGraph(): Promise<RpcResponse<{
			nodes: Array<{ id: string }>;
			edges: unknown[];
			issues: Array<{ code: string }>;
		}>>;
		getProjectGraphState(): Promise<RpcResponse<{ graph?: GraphState; revision: string }>>;
		setProjectGraphState(params: { graph: GraphState; expectedRevision: string }): Promise<RpcResponse<{
			graph: GraphState;
			revision: string;
		}>>;
	};
};
type GraphOperation = "getProjectGraph" | "getProjectGraphState" | "setProjectGraphState";
type GraphOperationEvidence =
	| { operation: "getProjectGraph"; durationMs: number; ok: true; nodeIds: string[]; edgeCount: number; issueCodes: string[] }
	| { operation: "getProjectGraphState"; durationMs: number; ok: true; graph?: GraphState; revision: string }
	| { operation: "setProjectGraphState"; durationMs: number; ok: true; graph: GraphState; revision: string }
	| { operation: GraphOperation; durationMs: number; ok: false; error: string };
type VueRoot = HTMLElement & { _vnode?: { component?: { props?: { rpc?: GraphRpc } } } };

const repositoryRoot = resolve(import.meta.dirname, "../../..");

function sanitizeMessage(message: string, directory: string): string {
	return message.replaceAll(directory, "[test-temp]");
}

async function openSyntheticProject(page: Page, projectRoot: string, reportPath: string): Promise<{ ok: true } | { ok: false; error: string }> {
	return page.locator("#app").evaluate(async (element, paths) => {
		const rpc = (element as VueRoot)._vnode?.component?.props?.rpc;
		if (!rpc?.request.openProject || !rpc.request.openDocument) throw new Error("The native desktop RPC bridge is unavailable.");
		const project = await rpc.request.openProject({ path: paths.projectRoot });
		if (!project.ok) return { ok: false, error: project.error.message.replaceAll(paths.projectRoot, "[synthetic-project]") };
		const document = await rpc.request.openDocument({ path: paths.reportPath });
		if (!document.ok) return { ok: false, error: document.error.message.replaceAll(paths.projectRoot, "[synthetic-project]") };
		return { ok: true };
	}, { projectRoot, reportPath });
}

async function observeGraphRpc(
	page: Page,
	projectRoot: string,
	operation: GraphOperation,
	params?: { graph: GraphState; expectedRevision: string }
): Promise<GraphOperationEvidence> {
	return page.locator("#app").evaluate(async (element, input): Promise<GraphOperationEvidence> => {
		const rpc = (element as VueRoot)._vnode?.component?.props?.rpc;
		if (!rpc) throw new Error("The native desktop RPC bridge is unavailable.");
		const startedAt = performance.now();
		const durationMs = () => Math.round((performance.now() - startedAt) * 100) / 100;
		const safeError = (message: string) => message.replaceAll(input.projectRoot, "[synthetic-project]");
		try {
			if (input.operation === "getProjectGraph") {
				const result = await rpc.request.getProjectGraph();
				if (!result.ok) return { operation: input.operation, durationMs: durationMs(), ok: false, error: safeError(result.error.message) };
				return {
					operation: input.operation,
					durationMs: durationMs(),
					ok: true,
					nodeIds: result.nodes.map(node => node.id),
					edgeCount: result.edges.length,
					issueCodes: result.issues.map(issue => issue.code)
				};
			}
			if (input.operation === "getProjectGraphState") {
				const result = await rpc.request.getProjectGraphState();
				if (!result.ok) return { operation: input.operation, durationMs: durationMs(), ok: false, error: safeError(result.error.message) };
				return {
					operation: input.operation,
					durationMs: durationMs(),
					ok: true,
					graph: result.graph,
					revision: result.revision
				};
			}
			if (!input.params) throw new Error("State-save parameters were not supplied.");
			const result = await rpc.request.setProjectGraphState(input.params);
			if (!result.ok) return { operation: input.operation, durationMs: durationMs(), ok: false, error: safeError(result.error.message) };
			return {
				operation: input.operation,
				durationMs: durationMs(),
				ok: true,
				graph: result.graph,
				revision: result.revision
			};
		} catch (error) {
			return {
				operation: input.operation,
				durationMs: durationMs(),
				ok: false,
				error: safeError(error instanceof Error ? error.message : String(error))
			};
		}
	}, { operation, projectRoot, params });
}

test("native Graph RPC loads, saves, and restores graph state", async ({}, testInfo) => {
	const cdpUrl = process.env.OPENAMX_NATIVE_CDP_URL;
	if (!cdpUrl) throw new Error("OPENAMX_NATIVE_CDP_URL is required; this native Graph test does not skip or use the Vite harness.");
	const buildFolder = process.env.OPENAMX_ELECTROBUN_BUILD_FOLDER;
	if (!buildFolder) throw new Error("OPENAMX_ELECTROBUN_BUILD_FOLDER must identify the Sprint 0167 native test build.");
	const packageMetadata = JSON.parse(readFileSync(resolve(repositoryRoot, "desktop-app/package.json"), "utf8")) as { version?: unknown };
	if (typeof packageMetadata.version !== "string") throw new Error("Desktop package version metadata is unavailable.");
	const revision = execFileSync("git", ["rev-parse", "HEAD"], { cwd: repositoryRoot, encoding: "utf8" }).trim();
	const directory = mkdtempSync(join(tmpdir(), "openamx-sprint0167-graph-"));
	const projectRoot = join(directory, "sprint0167-project");
	const projectState = join(projectRoot, ".openamx");
	const reportPath = join(projectRoot, "report.amx");
	const secondaryPath = join(projectRoot, "secondary.amx");
	const operations: GraphOperationEvidence[] = [];
	let failure: string | undefined;
	let nodeCount: number | undefined;
	let movedNodeTransform: string | undefined;
	let reloadVerified = false;

	try {
		mkdirSync(projectState, { recursive: true });
		writeFileSync(join(projectState, "project.json"), '{"version":1,"inputs":{}}\n', "utf8");
		writeFileSync(reportPath, "# Sprint 0167 Graph report\n\n```amx\nlet answer: Number = 42\n```\n", "utf8");
		writeFileSync(secondaryPath, "# Graph secondary document\n\n```amx\nlet value: Number = 7\n```\n", "utf8");

		let browser;
		try {
			browser = await chromium.connectOverCDP(cdpUrl);
		} catch (error) {
			throw new Error(`Unable to connect to the Sprint 0167 WebView2 CDP endpoint: ${error instanceof Error ? error.message : String(error)}`);
		}
		const page = browser.contexts().flatMap(context => context.pages())
			.find(candidate => candidate.url().startsWith("views://mainview/"));
		if (!page) throw new Error("The Sprint 0167 WebView2 page at views://mainview/ was not found through CDP.");

		const opened = await openSyntheticProject(page, projectRoot, reportPath);
		if (!opened.ok) throw new Error(`Unable to open the synthetic project through native RPC: ${opened.error}`);
		await page.reload();
		await expect(page.locator("#app")).toBeVisible();
		const recentProject = page.getByRole("button").filter({ hasText: "sprint0167-project" }).first();
		await expect(recentProject).toBeVisible({ timeout: 10_000 });
		await recentProject.click();

		const graphLoad = await observeGraphRpc(page, projectRoot, "getProjectGraph");
		operations.push(graphLoad);
		if (!graphLoad.ok) throw new Error(`${graphLoad.operation} failed: ${graphLoad.error}`);
		if (graphLoad.operation !== "getProjectGraph") throw new Error("Graph load evidence returned the wrong operation.");
		expect(graphLoad.nodeIds).toEqual(["file:report.amx", "file:secondary.amx"]);
		expect(graphLoad.issueCodes).toEqual([]);

		const stateLoad = await observeGraphRpc(page, projectRoot, "getProjectGraphState");
		operations.push(stateLoad);
		if (!stateLoad.ok) throw new Error(`${stateLoad.operation} failed: ${stateLoad.error}`);
		if (stateLoad.operation !== "getProjectGraphState") throw new Error("Saved-state load evidence returned the wrong operation.");
		expect(stateLoad.revision).toBeTruthy();

		const graphToggle = page.getByRole("button", { name: "Graph view" });
		await expect(graphToggle).toBeVisible();
		await graphToggle.click();
		const canvas = page.getByRole("region", { name: "Project graph canvas" });
		await expect(canvas).toBeVisible({ timeout: 10_000 });
		await expect(page.locator(".project-graph-view [role='alert']")).toHaveCount(0);
		await expect(page.locator(".vue-flow__node")).toHaveCount(2);
		nodeCount = await page.locator(".vue-flow__node").count();

		const nodeId = "file:secondary.amx";
		const node = page.locator(`.vue-flow__node[data-id="${nodeId}"]`);
		const before = await node.boundingBox();
		if (!before) throw new Error("The synthetic secondary graph node has no visible bounds.");
		await page.mouse.move(before.x + before.width / 2, before.y + before.height / 2);
		await page.mouse.down();
		await page.mouse.move(before.x + before.width / 2 + 72, before.y + before.height / 2 + 48, { steps: 8 });
		await page.mouse.up();
		const after = await node.boundingBox();
		if (!after) throw new Error("The moved synthetic graph node has no visible bounds.");
		expect(Math.abs(after.x - before.x) + Math.abs(after.y - before.y)).toBeGreaterThan(20);
		movedNodeTransform = await node.evaluate(element => (element as HTMLElement).style.transform);

		let stateAfterDrag: Extract<GraphOperationEvidence, { operation: "getProjectGraphState"; ok: true }> | undefined;
		await expect.poll(async () => {
			const observation = await observeGraphRpc(page, projectRoot, "getProjectGraphState");
			operations.push(observation);
			if (observation.ok && observation.operation === "getProjectGraphState") stateAfterDrag = observation;
			return !!stateAfterDrag?.graph?.positions[nodeId];
		}, { timeout: 10_000, intervals: [100, 250, 500] }).toBe(true);
		if (!stateAfterDrag?.graph) throw new Error("The node drag did not persist graph state through native RPC.");
		const savedPosition = stateAfterDrag.graph.positions[nodeId];
		if (!savedPosition) throw new Error("The saved graph state omitted the moved node.");

		const stateSave = await observeGraphRpc(page, projectRoot, "setProjectGraphState", {
			graph: stateAfterDrag.graph,
			expectedRevision: stateAfterDrag.revision
		});
		operations.push(stateSave);
		if (!stateSave.ok) throw new Error(`${stateSave.operation} failed: ${stateSave.error}`);
		if (stateSave.operation !== "setProjectGraphState") throw new Error("State-save evidence returned the wrong operation.");
		expect(stateSave.graph.positions[nodeId]).toEqual(savedPosition);

		await graphToggle.click();
		await expect(canvas).toHaveCount(0);
		await graphToggle.click();
		await expect(canvas).toBeVisible({ timeout: 10_000 });
		await expect(page.locator(".project-graph-view [role='alert']")).toHaveCount(0);
		await expect(page.locator(".vue-flow__node")).toHaveCount(2);
		const reloadedTransform = await node.evaluate(element => (element as HTMLElement).style.transform);
		expect(reloadedTransform).toBe(movedNodeTransform);
		const stateReload = await observeGraphRpc(page, projectRoot, "getProjectGraphState");
		operations.push(stateReload);
		if (!stateReload.ok) throw new Error(`${stateReload.operation} failed: ${stateReload.error}`);
		if (stateReload.operation !== "getProjectGraphState") throw new Error("Reloaded-state evidence returned the wrong operation.");
		expect(stateReload.graph?.positions[nodeId]).toEqual(savedPosition);
		reloadVerified = true;
	} catch (error) {
		failure = sanitizeMessage(error instanceof Error ? error.message : String(error), directory);
		throw error;
	} finally {
		writeFileSync(testInfo.outputPath("graph-rpc-evidence.json"), `${JSON.stringify({
			build: { revision, packageVersion: packageMetadata.version, buildFolder },
			project: { fileCount: 2, nodeCount },
			operations,
			ui: { movedNodeId: "file:secondary.amx", movedNodeTransform, reloadVerified },
			failure
		}, null, 2)}\n`, "utf8");
		rmSync(directory, { recursive: true, force: true });
	}
});
