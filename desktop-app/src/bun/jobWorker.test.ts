import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import JSZip from "jszip";
import { createTypeScriptGraphResult, isBoundedTypeScriptGraphResult, MAX_TRANSPILE_GRAPH_BYTES, MAX_TRANSPILE_MODULES, type WorkerJobMessage, type WorkerJobRequest } from "./jobProtocol";

async function runWorkerRequest(request: WorkerJobRequest): Promise<WorkerJobMessage> {
	const worker = new Worker(new URL("./jobWorker.ts", import.meta.url).href);
	let timeout: ReturnType<typeof setTimeout> | undefined;
	try {
		return await Promise.race([
			new Promise<WorkerJobMessage>((resolve, reject) => {
				worker.addEventListener("message", event => {
					const message = event.data as WorkerJobMessage;
					if (message.kind === "complete" || message.kind === "failed") resolve(message);
				});
				worker.addEventListener("error", event => reject(new Error(event.message)), { once: true });
				worker.postMessage(request);
			}),
			new Promise<never>((_, reject) => {
				timeout = setTimeout(() => reject(new Error(`Worker ${request.operation} job timed out.`)), 15000);
			})
		]);
	} finally {
		if (timeout) clearTimeout(timeout);
		worker.terminate();
	}
}

function readS136Fixture(name: string): string {
	return readFileSync(new URL(`../../../tests/fixtures/${name}`, import.meta.url), "utf8");
}

test("desktop worker matches S136 fixture values for evaluation-dependent jobs", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-s136-worker-values-"));
	const entryPath = join(root, "report.amx");
	const source = readS136Fixture("s136-evaluation.amx");
	writeFileSync(entryPath, source);
	let jobId = 1360;
	const request = (operation: WorkerJobRequest["operation"]): WorkerJobRequest => ({
		kind: "start", jobId: jobId++, operation, entryPath, entryText: source,
		projectRoot: root, sourceOverlay: [], inputMappings: [], validation: "aggregate",
		...(operation === "html" ? { htmlDestinationPath: join(root, "report.html") } : {}),
		...(operation === "pdf" ? { pdfDestinationPath: join(root, "report.pdf") } : {}),
		...(operation === "docx" ? { docxDestinationPath: join(root, "report.docx") } : {}),
		...(operation === "export-data" ? { dataOutput: { name: "parityValue", format: "json" as const } } : {})
	});

	try {
		const run = await runWorkerRequest(request("run"));
		expect(run.kind).toBe("complete");
		if (run.kind !== "complete" || run.result.kind !== "run") throw new Error("Expected worker run result.");
		expect(run.result.summary.values).toEqual([
			{ name: "prior", value: 5 },
			{ name: "doubled", value: 10 },
			{ name: "finalValue", value: 15 },
			{ name: "parityValue", value: 15 }
		]);

		const preview = await runWorkerRequest(request("preview"));
		expect(preview.kind).toBe("complete");
		if (preview.kind !== "complete" || preview.result.kind !== "preview") throw new Error("Expected worker preview result.");
		expect(preview.result.html).toContain("The evaluated result is 15.");

		const html = await runWorkerRequest(request("html"));
		expect(html.kind).toBe("complete");
		if (html.kind !== "complete" || html.result.kind !== "export" || html.result.format !== "html") throw new Error("Expected worker HTML result.");
		expect(html.result.data).toContain("The evaluated result is 15.");

		const exported = await runWorkerRequest(request("export-data"));
		expect(exported.kind).toBe("complete");
		if (exported.kind !== "complete" || exported.result.kind !== "export" || exported.result.format !== "json") throw new Error("Expected worker data export.");
		expect(JSON.parse(exported.result.data)).toBe(15);

		const discovered = await runWorkerRequest(request("discover-outputs"));
		expect(discovered.kind).toBe("complete");
		if (discovered.kind !== "complete" || discovered.result.kind !== "output-discovery") throw new Error("Expected worker output discovery.");
		expect(discovered.result.outputs.map(output => output.name)).toContain("parityValue");
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
}, 15_000);

test("desktop worker serializes S136 mixed-language PDF and DOCX reports", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-s136-worker-reports-"));
	const entryPath = join(root, "report.amx");
	const source = readS136Fixture("s136-evaluation.amx");
	writeFileSync(entryPath, source);
	const base = { kind: "start" as const, entryPath, entryText: source, projectRoot: root, sourceOverlay: [], inputMappings: [], validation: "aggregate" as const };

	try {
		const pdf = await runWorkerRequest({ ...base, jobId: 1365, operation: "pdf", pdfDestinationPath: join(root, "report.pdf") });
		expect(pdf.kind).toBe("complete");
		if (pdf.kind !== "complete" || pdf.result.kind !== "export" || pdf.result.format !== "pdf") throw new Error("Expected worker PDF report.");
		const pdfDocument = await getDocument({ data: new Uint8Array(pdf.result.data), useSystemFonts: true, disableFontFace: true }).promise;
		const pdfText = (await pdfDocument.getPage(1)).getTextContent();
		expect((await pdfText).items.map(item => "str" in item ? item.str : "").join(" ")).toContain("15");

		const docx = await runWorkerRequest({ ...base, jobId: 1366, operation: "docx", docxDestinationPath: join(root, "report.docx") });
		expect(docx.kind).toBe("complete");
		if (docx.kind !== "complete" || docx.result.kind !== "export" || docx.result.format !== "docx") throw new Error("Expected worker DOCX report.");
		const archive = await JSZip.loadAsync(docx.result.data);
		const documentXml = await archive.file("word/document.xml")?.async("string") ?? "";
		expect(documentXml).toContain("15");
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
});

test("desktop worker preserves S136 preflight and first runtime failure locations", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-s136-worker-failures-"));
	const entryPath = join(root, "failure.amx");
	const staticSource = readS136Fixture("s136-static-failure.amx");
	const runtimeSource = readS136Fixture("s136-runtime-failure.amx");
	writeFileSync(entryPath, staticSource);
	const base = { kind: "start" as const, jobId: 1367, entryPath, projectRoot: root, sourceOverlay: [], inputMappings: [], validation: "aggregate" as const };

	try {
		const staticFailure = await runWorkerRequest({ ...base, operation: "run", entryText: staticSource });
		expect(staticFailure.kind).toBe("failed");
		if (staticFailure.kind !== "failed") throw new Error("Expected static preflight failure.");
		const staticLine = staticSource.split("\n").findIndex(line => line.includes("const invalid")) + 1;
		expect(staticFailure.diagnostics[0]).toMatchObject({ code: "TS2322", line: staticLine });
		expect(staticFailure.diagnostics[0].message).not.toContain("S136_STATIC_SENTINEL");
		expect(staticFailure.diagnostics[0].file?.toLowerCase()).toBe(entryPath.toLowerCase());

		const runtimeFailure = await runWorkerRequest({ ...base, jobId: 1368, operation: "run", entryText: runtimeSource });
		expect(runtimeFailure.kind).toBe("failed");
		if (runtimeFailure.kind !== "failed") throw new Error("Expected runtime failure.");
		const runtimeLine = runtimeSource.split("\n").findIndex(line => line.includes("S136_RUNTIME_SENTINEL")) + 1;
		expect(runtimeFailure.diagnostics[0]).toMatchObject({ code: "AMX3025", line: runtimeLine });
		expect(runtimeFailure.diagnostics[0].message).toContain("S136_RUNTIME_SENTINEL");
		expect(runtimeFailure.diagnostics[0].message).not.toContain("S136_LATER_RUNTIME_SENTINEL");
		expect(runtimeFailure.diagnostics[0].file?.toLowerCase()).toBe(entryPath.toLowerCase());
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
});

test("trusted worker runs AMX and returns bounded path-free progress and result", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-job-worker-"));
	const entryPath = join(root, "report.amx");
	writeFileSync(entryPath, "```amx\nexport let total: Number = 2 + 3\n```\n");
	const worker = new Worker(new URL("./jobWorker.ts", import.meta.url).href);
	const messages: WorkerJobMessage[] = [];
	let resolveComplete!: (message: WorkerJobMessage) => void;
	let rejectFailure!: (error: Error) => void;
	const completed = new Promise<WorkerJobMessage>((resolve, reject) => {
		resolveComplete = resolve;
		rejectFailure = reject;
	});
	worker.addEventListener("message", event => {
		const message = event.data as WorkerJobMessage;
		messages.push(message);
		if (message.kind === "complete") resolveComplete(message);
		if (message.kind === "failed") rejectFailure(new Error(message.diagnostics[0]?.message ?? "Worker failed."));
	});
	worker.addEventListener("error", event => rejectFailure(new Error(event.message)));

	try {
		const request: WorkerJobRequest = {
			kind: "start", jobId: 41, operation: "run", entryPath,
			entryText: "```amx\nexport let total: Number = 2 + 3\n```\n",
			projectRoot: root, sourceOverlay: [], inputMappings: [], validation: "aggregate"
		};
		worker.postMessage(request);
		const result = await Promise.race([
			completed,
			new Promise<never>((_, reject) => setTimeout(() => reject(new Error("worker job timed out")), 5000))
		]);
		expect(result.kind).toBe("complete");
		if (result.kind !== "complete") throw new Error("Expected worker completion.");
		expect(result.result).toEqual({ kind: "run", summary: { values: [{ name: "total", value: 5 }] }, diagnostics: [] });
		expect(messages[0]).toEqual({ kind: "progress", jobId: 41, stage: "loading-inputs" });
		expect(JSON.stringify(messages)).not.toContain(root);
		expect(JSON.stringify(messages).length).toBeLessThan(1024);
	} finally {
		worker.terminate();
		rmSync(root, { recursive: true, force: true });
	}
});

test("trusted worker resolves nested imports within the selected project root", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-job-import-root-"));
	const modelsDirectory = join(root, "src", "models");
	const entryDirectory = join(root, "src", "algorithms", "duval");
	mkdirSync(modelsDirectory, { recursive: true });
	mkdirSync(entryDirectory, { recursive: true });
	writeFileSync(join(modelsDirectory, "Units.amx"), "```amx\nexport type Concentration {\n  value: Number\n}\nexport let ppm: Number = 1\n```\n");
	const entryPath = join(entryDirectory, "DuvalTriangleOne.algorithm.amx");
	const source = "```amx\nimport { Concentration, ppm } from \"../../models/Units.amx\"\nlet concentration: Concentration = Concentration { value = ppm }\nexport let value: Number = concentration.value\n```\n";
	writeFileSync(entryPath, source);
	const worker = new Worker(new URL("./jobWorker.ts", import.meta.url).href);
	try {
		const completed = new Promise<WorkerJobMessage>((resolve, reject) => {
			worker.addEventListener("message", event => {
				const message = event.data as WorkerJobMessage;
				if (message.kind === "complete") resolve(message);
				if (message.kind === "failed") reject(new Error(message.diagnostics[0]?.message ?? "Worker failed."));
			});
			worker.addEventListener("error", event => reject(new Error(event.message)));
		});
		const request: WorkerJobRequest = {
			kind: "start", jobId: 43, operation: "run", entryPath, entryText: source,
			projectRoot: root, sourceOverlay: [], inputMappings: [], validation: "aggregate"
		};
		worker.postMessage(request);
		const result = await Promise.race([
			completed,
			new Promise<never>((_, reject) => setTimeout(() => reject(new Error("worker import job timed out")), 5000))
		]);
		expect(result.kind).toBe("complete");
		if (result.kind !== "complete") throw new Error("Expected worker completion.");
		expect(result.result).toEqual({ kind: "run", summary: { values: [{ name: "ppm", value: 1 }, { name: "concentration", value: "Record" }, { name: "value", value: 1 }] }, diagnostics: [] });
	} finally {
		worker.terminate();
		rmSync(root, { recursive: true, force: true });
	}
});

test("trusted worker transpires the active graph overlays without evaluating generated code", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-job-transpile-"));
	const entryPath = join(root, "report.amx");
	const dependencyPath = join(root, "library.amx");
	const diskEntry = "```amx\nimport { value } from \"./library.amx\"\nexport let total: Number = value\n```\n";
	const diskDependency = "```amx\nexport let value: Number = 1\n```\n";
	const entryOverlay = "```amx\nimport { value } from \"./library.amx\"\nlet emptyValues: Number[] = []\nlet invalidAtRuntime: Number = min(emptyValues)\nexport let total: Number = value + 2\n```\n";
	const dependencyOverlay = "```amx\nexport let value: Number = 40\n```\n";
	writeFileSync(entryPath, diskEntry);
	writeFileSync(dependencyPath, diskDependency);
	const worker = new Worker(new URL("./jobWorker.ts", import.meta.url).href);
	try {
		const completed = new Promise<WorkerJobMessage>((resolve, reject) => {
			worker.addEventListener("message", event => {
				const message = event.data as WorkerJobMessage;
				if (message.kind === "complete" || message.kind === "failed") resolve(message);
			});
			worker.addEventListener("error", event => reject(new Error(event.message)));
		});
		worker.postMessage({
			kind: "start", jobId: 71, operation: "transpile", entryPath, entryText: entryOverlay,
			projectRoot: root, sourceOverlay: [[dependencyPath, dependencyOverlay]], inputMappings: [], validation: "aggregate"
		} satisfies WorkerJobRequest);
		const message = await Promise.race([
			completed,
			new Promise<never>((_, reject) => setTimeout(() => reject(new Error("worker transpile job timed out")), 5000))
		]);
		if (message.kind === "failed") throw new Error(message.diagnostics[0]?.message ?? "Worker transpile job failed.");
		expect(message.kind).toBe("complete");
		if (message.kind !== "complete" || message.result.kind !== "typescript-graph") throw new Error("Expected a TypeScript graph result.");
		expect(message.result.moduleCount).toBe(2);
		expect(message.result.bytes).toBeGreaterThan(0);
		expect(message.result.payloadBytes).toBeLessThanOrEqual(32_000_000);
		expect(message.result.graph.modules.map(module => module.outputPath)).toEqual(["library.ts", "report.ts"]);
		expect(message.result.graph.modules.find(module => module.outputPath === "library.ts")?.sourcePath).toBe(dependencyPath);
		const entryCode = message.result.graph.modules.find(module => module.outputPath === "report.ts")?.code ?? "";
		expect(entryCode).toContain("emptyValues");
		expect(entryCode).toContain("min");
		expect(readFileSync(entryPath, "utf8")).toBe(diskEntry);
		expect(readFileSync(dependencyPath, "utf8")).toBe(diskDependency);
	} finally {
		worker.terminate();
		rmSync(root, { recursive: true, force: true });
	}
});

test("worker graph payload validation enforces module and UTF-8 transfer limits", () => {
	const module = { moduleId: "main.ts", sourcePath: "/project/main.amx", outputPath: "main.ts", code: "export const value = 1;" };
	const graph = { ok: true as const, entryModuleId: "main.ts", modules: [module] };
	const bounded = createTypeScriptGraphResult(graph);
	expect(isBoundedTypeScriptGraphResult(bounded)).toBe(true);
	expect(bounded.moduleCount).toBe(1);
	expect(bounded.payloadBytes).toBeLessThanOrEqual(MAX_TRANSPILE_GRAPH_BYTES);
	expect(bounded.payloadBytes).toBe(Buffer.byteLength(JSON.stringify(bounded), "utf8"));
	expect(isBoundedTypeScriptGraphResult({ ...bounded, extra: true })).toBe(false);
	expect(isBoundedTypeScriptGraphResult({ ...bounded, moduleCount: 2 })).toBe(false);
	expect(() => createTypeScriptGraphResult({ ...graph, modules: Array.from({ length: MAX_TRANSPILE_MODULES + 1 }, (_, index) => ({
		...module, moduleId: `module-${index}.ts`, outputPath: `module-${index}.ts`
	})) })).toThrow("100-module limit");
	expect(() => createTypeScriptGraphResult({ ...graph, modules: [{ ...module, code: "x".repeat(MAX_TRANSPILE_GRAPH_BYTES) }] }))
		.toThrow("32000000-byte limit");
});

test("worker rejects malformed and operation-incompatible graph requests", async () => {
	const runInvalidRequest = async (request: WorkerJobRequest) => {
		const worker = new Worker(new URL("./jobWorker.ts", import.meta.url).href);
		try {
			const completed = new Promise<WorkerJobMessage>((resolve, reject) => {
				worker.addEventListener("message", event => {
					const message = event.data as WorkerJobMessage;
					if (message.kind === "complete" || message.kind === "failed") resolve(message);
				});
				worker.addEventListener("error", event => reject(new Error(event.message)));
			});
			worker.postMessage(request);
			return await Promise.race([
				completed,
				new Promise<never>((_, reject) => setTimeout(() => reject(new Error("invalid worker request timed out")), 5000))
			]);
		} finally {
			worker.terminate();
		}
	};
	const base = {
		kind: "start" as const,
		jobId: 72,
		operation: "transpile" as const,
		entryPath: join(tmpdir(), "missing-entry.amx"),
		entryText: "```amx\n```\n",
		projectRoot: tmpdir(),
		sourceOverlay: [] as Array<[string, string]>,
		inputMappings: [] as string[],
		validation: "aggregate" as const
	};
	const incompatible = await runInvalidRequest({ ...base, dataOutput: { name: "result", format: "json" } });
	expect(incompatible.kind).toBe("failed");
	if (incompatible.kind !== "failed") throw new Error("Expected an operation-incompatible request to fail.");
	expect(incompatible.diagnostics[0]?.message).toContain("valid only for an export-data job");
	const malformed = await runInvalidRequest({ ...base, unexpectedField: true } as unknown as WorkerJobRequest);
	expect(malformed.kind).toBe("failed");
	if (malformed.kind !== "failed") throw new Error("Expected an extra-field request to fail.");
	expect(malformed.diagnostics[0]?.message).toContain("unsupported field");
});

test("trusted worker serializes only explicitly exported compatible data bindings", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-job-output-"));
	const entryPath = join(root, "report.amx");
	const source = "```amx\nexport let total: Number = 2 + 3\nlet privateTotal: Number = 9\n```\n";
	writeFileSync(entryPath, source);
	const worker = new Worker(new URL("./jobWorker.ts", import.meta.url).href);
	try {
		const completed = new Promise<WorkerJobMessage>((resolve, reject) => {
			worker.addEventListener("message", event => {
				const message = event.data as WorkerJobMessage;
				if (message.kind === "complete") resolve(message);
				if (message.kind === "failed") reject(new Error(message.diagnostics[0]?.message ?? "Worker failed."));
			});
			worker.addEventListener("error", event => reject(new Error(event.message)));
		});
		const request: WorkerJobRequest = {
			kind: "start", jobId: 42, operation: "export-data", entryPath, entryText: source,
			projectRoot: root, sourceOverlay: [], inputMappings: [], validation: "aggregate",
			dataOutput: { name: "total", format: "json" }
		};
		worker.postMessage(request);
		const result = await Promise.race([
			completed,
			new Promise<never>((_, reject) => setTimeout(() => reject(new Error("worker job timed out")), 5000))
		]);
		expect(result.kind).toBe("complete");
		if (result.kind !== "complete") throw new Error("Expected worker completion.");
		expect(result.result).toEqual({ kind: "export", format: "json", data: "5\n", bytes: 2, name: "total" });
		expect(JSON.stringify(result)).not.toContain("privateTotal");
	} finally {
		worker.terminate();
		rmSync(root, { recursive: true, force: true });
	}
});

test("trusted worker keeps preview targets opaque and standalone HTML links relative to the final output", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-worker-html-links-"));
	const sourceDirectory = join(root, "source");
	const outputDirectory = join(root, "output");
	const entryPath = join(sourceDirectory, "report.amx");
	const companionPath = join(sourceDirectory, "companion.pdf");
	const source = "# Heading\n\n[Internal](#heading) [External](https://example.invalid/report) [Local](./companion.pdf)\n";
	mkdirSync(sourceDirectory);
	mkdirSync(outputDirectory);
	writeFileSync(entryPath, source);
	writeFileSync(companionPath, "local test target");
	const run = async (jobId: number, operation: "preview" | "html", htmlDestinationPath?: string) => {
		const worker = new Worker(new URL("./jobWorker.ts", import.meta.url).href);
		try {
			const wait = new Promise<WorkerJobMessage>((resolve, reject) => {
				const timer = setTimeout(() => reject(new Error(`worker HTML job ${jobId} timed out`)), 5000);
				const onMessage = (event: MessageEvent<WorkerJobMessage>) => {
					if (event.data.kind !== "complete" && event.data.kind !== "failed") return;
					clearTimeout(timer);
					worker.removeEventListener("message", onMessage);
					if (event.data.kind === "failed") reject(new Error(event.data.diagnostics[0]?.message ?? "Worker HTML operation failed."));
					else resolve(event.data);
				};
				worker.addEventListener("error", event => reject(new Error(event.message)), { once: true });
				worker.addEventListener("message", onMessage);
			});
			const request: WorkerJobRequest = {
				kind: "start", jobId, operation, entryPath, entryText: source,
				projectRoot: root, sourceOverlay: [], inputMappings: [], validation: "aggregate",
				...(htmlDestinationPath ? { htmlDestinationPath } : {})
			};
			worker.postMessage(request);
			return await wait;
		} finally {
			worker.terminate();
		}
	};
	try {
		const previewMessage = await run(51, "preview");
		expect(previewMessage.kind).toBe("complete");
		if (previewMessage.kind !== "complete" || previewMessage.result.kind !== "preview")
			throw new Error("Expected a preview worker result.");
		const preview = previewMessage.result;
		const ids = [...preview.html.matchAll(/data-openamx-target="([a-f0-9]{32})"/g)].map(match => match[1]);
		expect(ids).toHaveLength(2);
		expect(preview.previewToken).toMatch(/^[a-f0-9]{64}$/);
		expect(preview.targets[ids[0]]).toEqual({ kind: "external", href: "https://example.invalid/report" });
		expect(preview.targets[ids[1]]).toEqual({ kind: "local", path: "companion.pdf" });
		expect(preview.html).not.toContain("https://example.invalid/report");
		expect(preview.html).not.toContain(companionPath);

		const standaloneMessage = await run(52, "html", join(outputDirectory, "report.html"));
		expect(standaloneMessage.kind).toBe("complete");
		if (standaloneMessage.kind !== "complete" || standaloneMessage.result.kind !== "export")
			throw new Error("Expected a standalone HTML worker result.");
		expect(standaloneMessage.result.data).toContain('<a href="../source/companion.pdf">Local</a>');
		expect(standaloneMessage.result.data).toContain('<a href="#heading">Internal</a>');
		expect(standaloneMessage.result.data).toContain('href="https://example.invalid/report"');
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
});

test("trusted worker renders shared diagram models into preview and standalone HTML", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-worker-diagram-"));
	const entryPath = join(root, "report.amx");
	const source = `# Mechanism

\`\`\`amx
diagram crank {
  title: "Crank"
  description: "A moving crank pin"
  width: 100
  height: 60
  time t from 0 to 1 duration 1
  circle pin {
    cx: 10 + 20 * t
    cy: 30
    r: 4
    stroke: "#263238"
    fill: "#F3B64B"
    lineWidth: 1
  }
}
\`\`\`
`;
	writeFileSync(entryPath, source);
	const run = async (jobId: number, operation: "preview" | "html", htmlDestinationPath?: string) => {
		const worker = new Worker(new URL("./jobWorker.ts", import.meta.url).href);
		try {
			const completed = new Promise<WorkerJobMessage>((resolve, reject) => {
				const timer = setTimeout(() => reject(new Error("diagram HTML worker job timed out")), 5000);
				worker.addEventListener("message", event => {
					const message = event.data as WorkerJobMessage;
					if (message.kind !== "complete" && message.kind !== "failed") return;
					clearTimeout(timer);
					if (message.kind === "failed") reject(new Error(message.diagnostics[0]?.message ?? "Diagram HTML worker failed."));
					else resolve(message);
				});
				worker.addEventListener("error", event => reject(new Error(event.message)), { once: true });
			});
			worker.postMessage({
				kind: "start", jobId, operation, entryPath, entryText: source,
				projectRoot: root, sourceOverlay: [], inputMappings: [], validation: "aggregate",
				...(htmlDestinationPath ? { htmlDestinationPath } : {})
			} satisfies WorkerJobRequest);
			return await completed;
		} finally {
			worker.terminate();
		}
	};
	try {
		const preview = await run(61, "preview");
		expect(preview.kind).toBe("complete");
		if (preview.kind !== "complete" || preview.result.kind !== "preview") throw new Error("Expected diagram preview output.");
		expect(preview.result.html).toContain('data-openamx-diagram="openamx-diagram-0"');
		expect(preview.result.html).not.toContain("allow-same-origin");
		expect(preview.result.previewToken).toMatch(/^[a-f0-9]{64}$/);

		const standalone = await run(62, "html", join(root, "report.html"));
		expect(standalone.kind).toBe("complete");
		if (standalone.kind !== "complete" || standalone.result.kind !== "export") throw new Error("Expected standalone diagram HTML.");
		expect(standalone.result.data).toContain('data-openamx-diagram="openamx-diagram-0"');
		expect(standalone.result.data).toContain('type="range" data-diagram-scrubber min="0" max="1" step="any" value="0"');
	} finally {
		rmSync(root, { recursive: true, force: true });
	}
});

test("trusted worker fails explicitly when rendered report HTML exceeds its limit", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-worker-diagram-size-"));
	const entryPath = join(root, "report.amx");
	const source = `# ${"&".repeat(1_700_000)}

\`\`\`amx
diagram bounded {
  title: "Bounded"
  description: "Output-size guard"
  width: 100
  height: 60
  time t from 0 to 1 duration 1
  circle point {
    cx: 10
    cy: 20
    r: 4
    stroke: "#263238"
    lineWidth: 1
  }
}
\`\`\`
`;
	writeFileSync(entryPath, source);
	const worker = new Worker(new URL("./jobWorker.ts", import.meta.url).href);
	try {
		const completed = new Promise<WorkerJobMessage>((resolve, reject) => {
			const timer = setTimeout(() => reject(new Error("oversized diagram HTML worker job timed out")), 15_000);
			worker.addEventListener("message", event => {
				const message = event.data as WorkerJobMessage;
				if (message.kind !== "complete" && message.kind !== "failed") return;
				clearTimeout(timer);
				resolve(message);
			});
			worker.addEventListener("error", event => reject(new Error(event.message)), { once: true });
		});
		worker.postMessage({
			kind: "start", jobId: 63, operation: "preview", entryPath, entryText: source,
			projectRoot: root, sourceOverlay: [], inputMappings: [], validation: "aggregate"
		} satisfies WorkerJobRequest);
		const result = await completed;
		expect(result.kind).toBe("failed");
		if (result.kind !== "failed") throw new Error("Expected an explicit rendered HTML size failure.");
		expect(result.diagnostics[0]).toMatchObject({
			code: "DESKTOP_JOB",
			message: expect.stringContaining("HTML output exceeds the 8000000-character limit")
		});
	} finally {
		worker.terminate();
		rmSync(root, { recursive: true, force: true });
	}
});

test("trusted worker rejects an invalid untyped program before returning a run result", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-job-invalid-"));
	const entryPath = join(root, "report.amx");
	const source = "```amx\nlet value = \"three\" + 1\n```\n";
	writeFileSync(entryPath, source);
	const worker = new Worker(new URL("./jobWorker.ts", import.meta.url).href);
	try {
		const completed = new Promise<WorkerJobMessage>((resolve, reject) => {
			worker.addEventListener("message", event => {
				const message = event.data as WorkerJobMessage;
				if (message.kind === "complete" || message.kind === "failed") resolve(message);
			});
			worker.addEventListener("error", event => reject(new Error(event.message)));
		});
		const request: WorkerJobRequest = {
			kind: "start", jobId: 43, operation: "run", entryPath, entryText: source,
			projectRoot: root, sourceOverlay: [], inputMappings: [], validation: "aggregate"
		};
		worker.postMessage(request);
		const result = await Promise.race([
			completed,
			new Promise<never>((_, reject) => setTimeout(() => reject(new Error("worker job timed out")), 5000))
		]);
		expect(result.kind).toBe("failed");
		if (result.kind !== "failed") throw new Error("Expected static-check failure.");
		expect(result.diagnostics[0]?.code).toBe("AMX3007");
	} finally {
		worker.terminate();
		rmSync(root, { recursive: true, force: true });
	}
});

test("trusted worker exports shared-model chart SVG in searchable PDF output", async () => {
	const root = mkdtempSync(join(tmpdir(), "openamx-worker-pdf-chart-"));
	const entryPath = join(root, "report.amx");
	mkdirSync(join(root, "companions"));
	writeFileSync(join(root, "companions", "asset one.txt"), "portable companion");
	const source = `# Worker chart report\n\n[companion](./companions/asset%20one.txt)\n\n\`\`\`amx\ntype Row {\n  label: String\n  value: Number\n}\nlet rows: Row[] = [Row { label = "First", value = -2 }, Row { label = "Second", value = 0 }]\nchart scores = bar(rows) {\n  title: "Static PDF chart"\n  description: "Shared model worker export"\n  category: label\n  series value as "Score"\n}\nshow scores\n\`\`\``;
	writeFileSync(entryPath, source);
	const worker = new Worker(new URL("./jobWorker.ts", import.meta.url).href);
	try {
		const completed = new Promise<WorkerJobMessage>((resolve, reject) => {
			worker.addEventListener("message", event => {
				const message = event.data as WorkerJobMessage;
				if (message.kind === "complete") resolve(message);
				if (message.kind === "failed") reject(new Error(message.diagnostics[0]?.message ?? "Worker PDF export failed."));
			});
			worker.addEventListener("error", event => reject(new Error(event.message)));
		});
		const request: WorkerJobRequest = {
			kind: "start", jobId: 44, operation: "pdf", entryPath, entryText: source,
			projectRoot: root, sourceOverlay: [], inputMappings: [], validation: "aggregate",
			pdfDestinationPath: join(root, "output", "report.pdf")
		};
		worker.postMessage(request);
		const result = await Promise.race([
			completed,
			new Promise<never>((_, reject) => setTimeout(() => reject(new Error("worker PDF export timed out")), 10000))
		]);
		expect(result.kind).toBe("complete");
		if (result.kind !== "complete" || result.result.kind !== "export" || result.result.format !== "pdf")
			throw new Error("Expected a worker PDF export result.");
		const data = new Uint8Array(result.result.data);
		expect(data[0]).toBe(0x25);
		const pdf = await getDocument({ data, useSystemFonts: true, disableFontFace: true }).promise;
		const pages: string[] = [];
		for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
			const page = await pdf.getPage(pageNumber);
			pages.push((await page.getTextContent()).items.map(item => "str" in item ? item.str : "").join(" "));
		}
		const text = pages.join(" ");
		expect(text).toContain("Worker chart report");
		expect(text).toContain("Static PDF chart");
		expect(text).toContain("Shared model worker export");
		expect(text).toContain("First");
		expect(text).toContain("Second");
		expect(text).toContain("Score");
		const annotations: { url?: string; unsafeUrl?: string }[] = [];
		for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
			annotations.push(...await (await pdf.getPage(pageNumber)).getAnnotations());
		}
		expect(annotations.some(annotation => annotation.url === "../companions/asset%20one.txt"
			|| annotation.unsafeUrl === "../companions/asset%20one.txt")).toBe(true);
	} finally {
		worker.terminate();
		rmSync(root, { recursive: true, force: true });
	}
});