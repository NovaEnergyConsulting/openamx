import { createHash } from "node:crypto";
import { access, copyFile, cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../../../../");
const extension = path.join(root, "vscode-extension");
const stagedExtension = path.join(path.dirname(fileURLToPath(import.meta.url)), "extension");
const tempStageRoot = await mkdtemp(path.join(os.tmpdir(), "openamx-s136-vsix-"));
const stage = path.join(tempStageRoot, "extension");
const output = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "openamx-vscode-0.21.1-s136-final.vsix");
const log = path.join(path.dirname(fileURLToPath(import.meta.url)), "vsix-inspection-final.json");
const requireFromExtension = createRequire(path.join(extension, "package.json"));
const requireFromRoot = createRequire(path.join(root, "package.json"));
const vsce = requireFromExtension.resolve("@vscode/vsce/vsce");
const JSZip = requireFromRoot("jszip");

try {
   await access(output);
  throw new Error(`Refusing to overwrite existing VSIX: ${output}`);
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}

  try {
    await cp(stagedExtension, stage, { recursive: true, errorOnExist: true });
    await copyFile(path.join(extension, ".vscodeignore"), path.join(stage, ".vscodeignore"));
    const args = [vsce, "package", "--no-dependencies", "--out", output];
    const result = spawnSync("node", args, { cwd: stage, encoding: "utf8", maxBuffer: 8 * 1024 * 1024, windowsHide: true });
    const commandOutput = [result.stdout ?? "", result.stderr ?? ""].join("");
    if (result.error) throw result.error;
    if (result.status !== 0) {
      await writeFile(log, `COMMAND: node ${args.join(" ")}\nCWD: ${stage}\nEXIT: ${result.status}\n${commandOutput}`, "utf8");
      throw new Error(`VSIX package failed with exit code ${result.status}.`);
    }

    const bytes = await readFile(output);
    const archive = await JSZip.loadAsync(bytes);
    const bundleFile = archive.file("extension/dist/extension.js");
    if (!bundleFile) throw new Error("VSIX is missing extension/dist/extension.js.");
    const bundle = await bundleFile.async("nodebuffer");
    const packageFile = archive.file("extension/package.json");
    if (!packageFile) throw new Error("VSIX is missing extension/package.json.");
    const manifest = JSON.parse(await packageFile.async("string"));
    const compilerIncluded = bundle.includes(Buffer.from("createProgram"));
    if (!compilerIncluded) throw new Error("VSIX extension bundle does not contain TypeScript compiler code.");

    const summary = {
      command: `node ${args.join(" ")}`,
      cwd: stage,
      nodeVersion: process.version,
      extensionVersion: manifest.version,
      vsixPath: output,
      vsixBytes: bytes.length,
      vsixSha256: createHash("sha256").update(bytes).digest("hex"),
      bundleBytes: bundle.length,
      bundleSha256: createHash("sha256").update(bundle).digest("hex"),
      compilerIncluded,
      archiveFiles: Object.keys(archive.files).sort()
    };
    await writeFile(log, `${JSON.stringify(summary, null, 2)}\n\n${commandOutput}`, "utf8");
    console.log(JSON.stringify(summary, null, 2));
  } finally {
    await rm(tempStageRoot, { recursive: true, force: true });
  }
