import { afterEach, describe, expect, it } from "bun:test";
import { lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { isAbsolute, join, relative, sep } from "node:path";
import { buildProjectGraph } from "./projectGraph";
import { createDesktopService } from "./desktopService";
import type { ProjectFile, ProjectGraphState } from "../shared/rpc";

let root: string | undefined;

afterEach(() => {
	if (root) rmSync(root, { recursive: true, force: true });
	root = undefined;
});

function createProject(): string {
	root = mkdtempSync(join(tmpdir(), "openamx-project-graph-"));
	mkdirSync(join(root, ".openamx"));
	writeFileSync(join(root, ".openamx", "project.json"), JSON.stringify({ version: 1, inputs: {} }));
	return realpathSync(root);
}

function buildGraph(
	projectRoot: string,
	files: ProjectFile[],
	sourceOverlay = new Map<string, string>(),
	inputMappings: string[] = []
) {
	return buildProjectGraph({
		root: projectRoot,
		files,
		sourceOverlay,
		inputMappings,
		isAllowedFile(file) {
			try {
				const metadata = lstatSync(file);
				if (metadata.isSymbolicLink() || !metadata.isFile()) return false;
				const canonical = realpathSync(file);
				const path = relative(projectRoot, canonical);
				return path !== ".." && !path.startsWith(`..${sep}`) && !isAbsolute(path);
			} catch {
				return false;
			}
		},
		readText(file, limit) {
			const text = readFileSync(file, "utf8");
			if (text.length > limit) throw new Error("Text limit exceeded.");
			return text;
		}
	});
}

describe("project graph construction", () => {
	it("keeps all listed file kinds and derives bounded AMX nodes and directed relationships from overlays", () => {
		const projectRoot = createProject();
		const mainPath = join(projectRoot, "main.amx");
		const overlayText = [
			"# Unsaved title",
			`${"😀".repeat(240)}Z`,
			"```amx",
			'import { Row } from "./model.amx"',
			"input rows: Row[]",
			"export let result: Number = 1",
			"```"
		].join("\n");
		writeFileSync(mainPath, "# Disk title\nDisk text\n");
		writeFileSync(join(projectRoot, "model.amx"), "```amx\nexport type Row {\n  amount: Number\n}\n```");
		writeFileSync(join(projectRoot, "rows.csv"), "amount\n1\n");
		writeFileSync(join(projectRoot, "settings.json"), "{}");
		writeFileSync(join(projectRoot, "style.css"), "body { color: black; }");
		writeFileSync(join(projectRoot, "report.html"), "<html></html>");
		writeFileSync(join(projectRoot, "report.pdf"), Buffer.from([0, 1, 2]));
		writeFileSync(join(projectRoot, "report.docx"), Buffer.from([3, 4, 5]));
		writeFileSync(join(projectRoot, ".openamx", "project.json"), JSON.stringify({
			version: 1,
			inputs: { rows: "rows.csv" }
		}));

		const files: ProjectFile[] = [
			{ path: "main.amx", kind: "amx" },
			{ path: "model.amx", kind: "amx" },
			{ path: "rows.csv", kind: "csv" },
			{ path: "settings.json", kind: "json" },
			{ path: "style.css", kind: "css" },
			{ path: "report.html", kind: "html-output" },
			{ path: "report.pdf", kind: "pdf-output" },
			{ path: "report.docx", kind: "docx-output" }
		];
		const graph = buildGraph(projectRoot, files, new Map([[mainPath, overlayText]]));
		const mainNode = graph.nodes.find(node => node.kind === "file" && node.path === "main.amx");

		expect(graph.nodes.filter(node => node.kind === "file")).toHaveLength(files.length);
		expect(mainNode?.kind).toBe("file");
		if (mainNode?.kind !== "file") throw new Error("Main project file node was not returned.");
		expect(mainNode.title).toBe("Unsaved title");
		expect(mainNode.snippet).toBe(`${"😀".repeat(240)}...`);
		expect(Array.from(mainNode.snippet ?? "")).toHaveLength(243);
		expect(graph.nodes.find(node => node.kind === "file" && node.path === "report.pdf")).toMatchObject({
			kind: "file",
			title: "report.pdf",
			fileKind: "pdf-output"
		});
		expect(graph.issues).toEqual([]);
		expect(graph.edges).toContainEqual(expect.objectContaining({
			source: "file:main.amx",
			target: "file:model.amx",
			relationship: "import"
		}));
		expect(graph.edges).toContainEqual(expect.objectContaining({
			source: "file:rows.csv",
			target: "file:main.amx",
			relationship: "data-input",
			label: "Input rows"
		}));
		expect(graph.edges.some(edge => edge.source === "file:main.amx" && edge.relationship === "data-output")).toBe(true);
		expect(graph.edges.some(edge => edge.source === "file:main.amx" && edge.relationship === "export")).toBe(true);
		expect(graph.edges.some(edge => edge.source === "file:model.amx" && edge.relationship === "export" && edge.label === "Export Row")).toBe(true);
		expect(JSON.stringify(graph)).not.toContain("export let result");
	});

	it("represents private and per-run inputs as path-free endpoints", () => {
		const projectRoot = createProject();
		const mainPath = join(projectRoot, "main.amx");
		const privatePath = join(tmpdir(), "openamx-private-input.csv");
		writeFileSync(mainPath, `# Input report\nMapped file: ${privatePath}\n\n\`\`\`amx\ninput rows: Number[]\n\`\`\``);
		const graph = buildGraph(projectRoot, [{ path: "main.amx", kind: "amx" }], new Map(), [`rows=${privatePath}`]);

		const mainNode = graph.nodes.find(node => node.kind === "file" && node.path === "main.amx");
		expect(mainNode?.kind === "file" ? mainNode.snippet : undefined).toContain("[path]");
		expect(graph.nodes).toContainEqual(expect.objectContaining({
			kind: "endpoint",
			endpointKind: "input",
			label: "Input rows"
		}));
		expect(graph.edges).toContainEqual(expect.objectContaining({
			source: expect.stringMatching(/^endpoint:input:[a-f0-9]{64}$/),
			target: "file:main.amx",
			relationship: "data-input"
		}));
		expect(JSON.stringify(graph)).not.toContain(privatePath);
	});

	it("preserves malformed and cyclic files while isolating invalid import edges", () => {
		const projectRoot = createProject();
		writeFileSync(join(projectRoot, "a.amx"), '```amx\nimport { b } from "./b.amx"\nexport let a: Number = 1\n```');
		writeFileSync(join(projectRoot, "b.amx"), '```amx\nimport { a } from "./a.amx"\nexport let b: Number = 1\n```');
		writeFileSync(join(projectRoot, "broken.amx"), "---\ninvalid: [\n---\n# Broken");
		writeFileSync(join(projectRoot, "missing.amx"), '```amx\nimport { Missing } from "./absent.amx"\n```');
		writeFileSync(join(projectRoot, "bad-name.amx"), '```amx\nimport { Missing } from "./no-export.amx"\n```');
		writeFileSync(join(projectRoot, "no-export.amx"), "```amx\nlet value: Number = 1\n```");
		const files: ProjectFile[] = [
			{ path: "a.amx", kind: "amx" },
			{ path: "b.amx", kind: "amx" },
			{ path: "broken.amx", kind: "amx" },
			{ path: "missing.amx", kind: "amx" },
			{ path: "bad-name.amx", kind: "amx" },
			{ path: "no-export.amx", kind: "amx" }
		];

		const graph = buildGraph(projectRoot, files);
		expect(graph.nodes.filter(node => node.kind === "file")).toHaveLength(files.length);
		expect(graph.issues.some(issue => issue.code === "document-parse" && issue.path === "broken.amx")).toBe(true);
		expect(graph.issues.some(issue => issue.code === "import-cycle")).toBe(true);
		expect(graph.issues.some(issue => issue.code === "import-unresolved" && issue.path === "missing.amx")).toBe(true);
		expect(graph.issues.some(issue => issue.code === "import-unresolved" && issue.path === "bad-name.amx")).toBe(true);
		expect(graph.edges.filter(edge => edge.relationship === "import")).toHaveLength(1);
	});

	it("localizes the 101-module analysis bound to the importing document", () => {
		const projectRoot = createProject();
		const files: ProjectFile[] = [];
		for (let index = 0; index < 102; index++) {
			const path = `module-${index}.amx`;
			files.push({ path, kind: "amx" });
			const importLine = index < 101 ? `import { T${index + 1} } from "./module-${index + 1}.amx"\n` : "";
			writeFileSync(join(projectRoot, path), `\`\`\`amx\n${importLine}export type T${index} {\n  value: Number\n}\n\`\`\``);
		}

		const graph = buildGraph(projectRoot, files);
		expect(graph.nodes.filter(node => node.kind === "file")).toHaveLength(102);
		expect(graph.issues.some(issue => issue.code === "module-limit" && issue.path === "module-0.amx")).toBe(true);
	});

	it("returns an explicit graph limit error when project inventory exceeds explorer bounds", async () => {
		const projectRoot = createProject();
		for (let index = 0; index < 5001; index++) {
			writeFileSync(join(projectRoot, `file-${String(index).padStart(4, "0")}.amx`), "");
		}

		const response = await createDesktopService(projectRoot).request.getProjectGraph();
		expect(response.ok).toBe(false);
		if (!response.ok) {
			expect(response.error.code).toBe("DESKTOP_GRAPH_LIMIT");
			expect(response.error.message).toMatch(/inventory exceeds/);
		}
	});

	it("serves graph nodes through the typed desktop RPC", async () => {
		const projectRoot = createProject();
		writeFileSync(join(projectRoot, "report.amx"), "# Project report\nOpening text.\n");
		const response = await createDesktopService(projectRoot).request.getProjectGraph();

		expect(response.ok).toBe(true);
		if (response.ok) {
			expect(response.nodes).toContainEqual(expect.objectContaining({
				kind: "file",
				path: "report.amx",
				title: "Project report"
			}));
			expect(response.edges).toEqual([]);
		}
	});

	it("persists graph state by revision and preserves existing project settings", async () => {
		const projectRoot = createProject();
		const configurationPath = join(projectRoot, ".openamx", "project.json");
		writeFileSync(configurationPath, JSON.stringify({
			version: 1,
			inputs: { rows: "data/rows.csv" },
			report: { organization: "North" }
		}));
		const service = createDesktopService(projectRoot);
		const initial = await service.request.getProjectGraphState();
		expect(initial.ok).toBe(true);
		if (!initial.ok) throw new Error(initial.error.message);
		expect(initial.graph).toBeUndefined();

		const graph: ProjectGraphState = {
			positions: { "file:report.amx": { x: 120, y: 240 } },
			viewport: { x: -10, y: 30, zoom: 1.5 }
		};
		const saved = await service.request.setProjectGraphState({ graph, expectedRevision: initial.revision });
		expect(saved.ok).toBe(true);
		if (!saved.ok) throw new Error(saved.error.message);
		expect(saved.graph).toEqual(graph);
		const persisted = JSON.parse(readFileSync(configurationPath, "utf8"));
		expect(persisted.inputs).toEqual({ rows: "data/rows.csv" });
		expect(persisted.report).toEqual({ organization: "North" });
		expect(persisted.graph).toEqual(graph);

		const loaded = await service.request.getProjectGraphState();
		expect(loaded).toEqual({ ok: true, graph, revision: saved.revision });
		const stale = await service.request.setProjectGraphState({ graph, expectedRevision: initial.revision });
		expect(stale.ok).toBe(false);
		const bytes = readFileSync(configurationPath, "utf8");
		const invalidGraph = { ...graph, viewport: { ...graph.viewport, zoom: 5 } };
		const invalid = await service.request.setProjectGraphState({ graph: invalidGraph, expectedRevision: saved.revision });
		expect(invalid.ok).toBe(false);
		expect(readFileSync(configurationPath, "utf8")).toBe(bytes);
	});

	it("reports missing active project without exposing a filesystem path", async () => {
		const response = await createDesktopService().request.getProjectGraph();
		expect(response.ok).toBe(false);
		if (!response.ok) expect(response.error.message).toBe("Open a project before requesting its graph.");
	});
});
