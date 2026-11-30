import { createHash } from "node:crypto";
import { access, copyFile, cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const runRoot = path.resolve("planning/sprints/0138-v22-integrated-acceptance-closeout/artifacts/run-01");
const repositoryRoot = path.resolve(".");
const extensionRoot = path.join(repositoryRoot, "vscode-extension");
const stagedExtension = path.join(runRoot, "isolation/extension/stage");
const outputPath = path.join(runRoot, "isolation/extension/openamx-vscode-s138.vsix");
const inspectionPath = path.join(runRoot, "raw/vsix-inspection.json");
const tempStageRoot = await mkdtemp(path.join(os.tmpdir(), "openamx-s138-vsix-"));
const stage = path.join(tempStageRoot, "extension");
const requireFromExtension = createRequire(path.join(extensionRoot, "package.json"));
const requireFromRoot = createRequire(path.join(repositoryRoot, "package.json"));
const vsce = requireFromExtension.resolve("@vscode/vsce/vsce");
const JSZip = requireFromRoot("jszip");

try {
  try {
    await access(outputPath);
    throw new Error(`Refusing to overwrite an existing S138 VSIX: ${outputPath}`);
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }

  await cp(stagedExtension, stage, { recursive: true, errorOnExist: true });
  await copyFile(path.join(repositoryRoot, "LICENSE.md"), path.join(stage, "LICENSE.md"));
  const args = [vsce, "package", "--no-dependencies", "--out", outputPath];
  const result = spawnSync("node", args, {
    cwd: stage,
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
    windowsHide: true
  });
  const commandOutput = [result.stdout ?? "", result.stderr ?? ""].join("");
  if (result.error) throw result.error;
  if (result.status !== 0) {
    await writeFile(inspectionPath, `COMMAND: node ${args.join(" ")}\nCWD: ${stage}\nEXIT: ${result.status}\n${commandOutput}`, "utf8");
    throw new Error(`VSIX package failed with exit code ${result.status}.`);
  }

  const bytes = await readFile(outputPath);
  const archive = await JSZip.loadAsync(bytes);
  const archiveBundle = archive.file("extension/dist/extension.js");
  if (!archiveBundle) throw new Error("VSIX is missing extension/dist/extension.js.");
  const bundle = await archiveBundle.async("nodebuffer");
  const sourceBundle = await readFile(path.join(stagedExtension, "dist/extension.js"));
  const packageFile = archive.file("extension/package.json");
  if (!packageFile) throw new Error("VSIX is missing extension/package.json.");
  const manifest = JSON.parse(await packageFile.async("string"));
  const compilerIncluded = bundle.includes(Buffer.from("createProgram"));
  const bundleMatchesStage = bundle.equals(sourceBundle);
  if (!compilerIncluded) throw new Error("VSIX extension bundle does not contain TypeScript compiler code.");
  if (!bundleMatchesStage) throw new Error("VSIX compiler bundle differs from the isolated Extension Host bundle.");

  const summary = {
    command: `node ${args.join(" ")}`,
    cwd: stage,
    nodeVersion: process.version,
    extensionVersion: manifest.version,
    vsixPath: outputPath,
    vsixBytes: bytes.length,
    vsixSha256: createHash("sha256").update(bytes).digest("hex"),
    bundleBytes: bundle.length,
    bundleSha256: createHash("sha256").update(bundle).digest("hex"),
    compilerIncluded,
    bundleMatchesStage,
    archiveFiles: Object.keys(archive.files).sort()
  };
  await writeFile(inspectionPath, `${JSON.stringify(summary, null, 2)}\n\n${commandOutput}`, "utf8");
  console.log(JSON.stringify(summary, null, 2));
} finally {
  await rm(tempStageRoot, { recursive: true, force: true });
}
