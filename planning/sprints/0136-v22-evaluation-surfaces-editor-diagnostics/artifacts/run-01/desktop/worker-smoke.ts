import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = mkdtempSync(join(tmpdir(), "openamx-s136-built-worker-"));
const entryPath = join(root, "report.amx");
const bundlePath = resolve("planning/sprints/0136-v22-evaluation-surfaces-editor-diagnostics/artifacts/run-01/desktop/jobWorker.js");
let worker: Worker | undefined;
try {
  const source = readFileSync("tests/fixtures/s136-evaluation.amx", "utf8");
  writeFileSync(entryPath, source);
  const bundle = readFileSync(bundlePath, "utf8");
  if (!bundle.includes("createProgram")) throw new Error("TypeScript compiler code is missing from the built worker.");
  worker = new Worker(pathToFileURL(bundlePath).href);
  const completed = new Promise<any>((resolveMessage, reject) => {
    worker!.addEventListener("message", event => {
      const message = event.data;
      if (message.kind === "complete" || message.kind === "failed") resolveMessage(message);
    });
    worker!.addEventListener("error", event => reject(new Error(event.message)), { once: true });
  });
  worker.postMessage({
    kind: "start",
    jobId: 1369,
    operation: "run",
    entryPath,
    entryText: source,
    projectRoot: root,
    sourceOverlay: [],
    inputMappings: [],
    validation: "aggregate"
  });
  const message = await Promise.race([
    completed,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error("Built worker smoke timed out.")), 15000))
  ]);
  if (message.kind !== "complete" || message.result.kind !== "run") {
    throw new Error(`Built worker failed: ${JSON.stringify(message)}`);
  }
  const values = Object.fromEntries(message.result.summary.values.map((item: { name: string; value: unknown }) => [item.name, item.value]));
  if (values.prior !== 5 || values.doubled !== 10 || values.finalValue !== 15 || values.parityValue !== 15) {
    throw new Error(`Built worker returned mismatched values: ${JSON.stringify(values)}`);
  }
  console.log(JSON.stringify({ kind: message.kind, result: message.result, compilerIncluded: true }));
} finally {
  worker?.terminate();
  rmSync(root, { recursive: true, force: true });
}
