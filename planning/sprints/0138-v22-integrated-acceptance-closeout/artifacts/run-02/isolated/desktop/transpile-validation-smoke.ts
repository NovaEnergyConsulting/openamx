import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const tempRoot = mkdtempSync(join(tmpdir(), "openamx-s138-worker-validation-"));
const entryPath = join(tempRoot, "entry.amx");
const bundlePath = process.env.OPENAMX_S138_WORKER_BUNDLE
  ? resolve(process.env.OPENAMX_S138_WORKER_BUNDLE)
  : resolve("planning/sprints/0138-v22-integrated-acceptance-closeout/artifacts/run-02/isolated/desktop/jobWorker.js");
const source = [
  "```amx",
  "let count: Number = 1",
  "```",
  "```ts",
  "const checked: number = count + 1;",
  "throw 'S138_WORKER_TRANSPILER_SENTINEL';",
  "```",
  "```amx",
  "export let result: Number = checked",
  "```"
].join("\n");
let worker: Worker | undefined;

try {
  writeFileSync(entryPath, source);
  worker = new Worker(pathToFileURL(bundlePath).href);
  const message = await Promise.race([
    new Promise<any>((resolveMessage, reject) => {
      worker!.addEventListener("message", event => {
        const candidate = event.data;
        if (candidate.kind === "complete" || candidate.kind === "failed") resolveMessage(candidate);
      });
      worker!.addEventListener("error", event => reject(new Error(event.message)), { once: true });
      worker!.postMessage({
        kind: "start",
        jobId: 1382,
        operation: "transpile",
        entryPath,
        entryText: source,
        projectRoot: tempRoot,
        sourceOverlay: [],
        inputMappings: [],
        validation: "aggregate"
      });
    }),
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error("Worker transpile request timed out.")), 15000))
  ]);
  if (message.kind !== "complete" || message.result.kind !== "typescript-graph") {
    throw new Error(`Worker transpile failed: ${JSON.stringify(message)}`);
  }
  const generated = message.result.graph.modules.map((module: { code: string }) => module.code).join("\n");
  if (!generated.includes("__amxValidateValue")) throw new Error("Generated graph omitted TS bridge runtime validators.");
  if (!generated.includes("S138_WORKER_TRANSPILER_SENTINEL")) throw new Error("Generated graph omitted the TS throw sentinel.");
  console.log(JSON.stringify({ validatorEmitted: true, sentinelEmitted: true, sourceExecuted: false }));
} finally {
  worker?.terminate();
  rmSync(tempRoot, { recursive: true, force: true });
}
