import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const tempRoot = mkdtempSync(join(tmpdir(), "openamx-s138-built-worker-"));
const entryPath = join(tempRoot, "entry.amx");
const bundlePath = process.env.OPENAMX_S138_WORKER_BUNDLE
  ? resolve(process.env.OPENAMX_S138_WORKER_BUNDLE)
  : resolve("planning/sprints/0138-v22-integrated-acceptance-closeout/artifacts/run-01/isolation/desktop/jobWorker.js");
let worker: Worker | undefined;

async function requestWorker(request: Record<string, unknown>): Promise<any> {
  worker = new Worker(pathToFileURL(bundlePath).href);
  try {
    const result = await Promise.race([
      new Promise<any>((resolveMessage, reject) => {
        worker!.addEventListener("message", event => {
          const message = event.data;
          if (message.kind === "complete" || message.kind === "failed") resolveMessage(message);
        });
        worker!.addEventListener("error", event => reject(new Error(event.message)), { once: true });
        worker!.postMessage(request);
      }),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error("Built worker request timed out.")), 15000))
    ]);
    return result;
  } finally {
    worker.terminate();
    worker = undefined;
  }
}

try {
  const bundle = readFileSync(bundlePath, "utf8");
  if (!bundle.includes("createProgram")) throw new Error("TypeScript compiler code is missing from the built worker.");

  const evaluationSource = [
    "```amx",
    "let base: Number = 4",
    "```",
    "```ts",
    "let adjusted: number = base + 3;",
    "adjusted += 1;",
    "```",
    "```amx",
    "adjusted += 2",
    "export let finalScore: Number = adjusted * 2",
    "```"
  ].join("\n");
  writeFileSync(entryPath, evaluationSource);
  const baseRequest = {
    kind: "start",
    jobId: 1381,
    entryPath,
    projectRoot: tempRoot,
    sourceOverlay: [],
    inputMappings: [],
    validation: "aggregate"
  };
  const runMessage = await requestWorker({ ...baseRequest, operation: "run", entryText: evaluationSource });
  if (runMessage.kind !== "complete" || runMessage.result.kind !== "run") {
    throw new Error(`Built worker evaluation failed: ${JSON.stringify(runMessage)}`);
  }
  const values = Object.fromEntries(runMessage.result.summary.values.map((item: { name: string; value: unknown }) => [item.name, item.value]));
  if (values.base !== 4 || values.adjusted !== 10 || values.finalScore !== 20) {
    throw new Error(`Built worker returned mismatched values: ${JSON.stringify(values)}`);
  }

  const transpileSource = ["```ts", "throw 'S138_TRANSPILER_SENTINEL';", "```"].join("\n");
  const transpileMessage = await requestWorker({
    ...baseRequest,
    jobId: 1382,
    operation: "transpile",
    entryText: transpileSource
  });
  if (transpileMessage.kind !== "complete" || transpileMessage.result.kind !== "typescript-graph") {
    throw new Error(`Built worker graph preparation failed: ${JSON.stringify(transpileMessage)}`);
  }
  const generatedCode = transpileMessage.result.graph.modules.map((module: { code: string }) => module.code).join("\n");
  if (!generatedCode.includes("S138_TRANSPILER_SENTINEL")) {
    throw new Error("The transpiled output omitted the TypeScript sentinel.");
  }

  console.log(JSON.stringify({ compilerIncluded: true, runValues: values, transpileSentinelEmitted: true, transpileExecuted: false }));
} finally {
  worker?.terminate();
  rmSync(tempRoot, { recursive: true, force: true });
}
