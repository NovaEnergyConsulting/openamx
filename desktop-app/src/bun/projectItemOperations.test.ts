import { describe, expect, it } from "bun:test";
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readlinkSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createDesktopService } from "./desktopService";

function fixture() {
	const root = mkdtempSync(join(tmpdir(), "openamx-project-items-"));
	mkdirSync(join(root, ".openamx"));
	writeFileSync(join(root, ".openamx", "project.json"), "{}\n");
	return root;
}

describe("project-item operations", () => {
	it("copies complete folder trees and keeps copied and moved AMX imports resolving", async () => {
		const root = fixture();
		mkdirSync(join(root, "modules", "nested"), { recursive: true });
		mkdirSync(join(root, "copies"));
		mkdirSync(join(root, "moved"));
		mkdirSync(join(root, "outside-folder"));
		writeFileSync(join(root, "outside.txt"), "outside\n");
		writeFileSync(join(root, "modules", "base.amx"), '```amx\nimport { factor } from "./nested/factor.amx"\nexport let base: Number = factor\n```\n');
		writeFileSync(join(root, "modules", "nested", "factor.amx"), "```amx\nexport let factor: Number = 2\n```\n");
		writeFileSync(join(root, "modules", "nested", ".hidden-data"), "hidden\n");
		writeFileSync(join(root, "modules", "nested", "unsupported.bin"), Buffer.from([0, 1, 2, 255]));
		const symlinkTarget = join("..", "..", "outside.txt");
		const directorySymlinkTarget = join("..", "..", "outside-folder");
		symlinkSync(symlinkTarget, join(root, "modules", "nested", "linked.txt"), "file");
		symlinkSync(directorySymlinkTarget, join(root, "modules", "nested", "linked-folder"), "dir");
		writeFileSync(join(root, "entry.amx"), '```amx\nimport { base } from "./modules/base.amx"\nexport let result: Number = base\n```\n');
		const service = createDesktopService(root);
		try {
			const copied = await service.request.copyProjectItems({ paths: ["modules"], destinationFolder: "copies" });
			expect(copied.ok).toBe(true);
			expect(readFileSync(join(root, "copies", "modules", "nested", ".hidden-data"), "utf8")).toBe("hidden\n");
			expect(readFileSync(join(root, "copies", "modules", "nested", "unsupported.bin"))).toEqual(Buffer.from([0, 1, 2, 255]));
			const copiedLink = join(root, "copies", "modules", "nested", "linked.txt");
			expect(lstatSync(copiedLink).isSymbolicLink()).toBe(true);
			expect(readlinkSync(copiedLink)).toBe(symlinkTarget);
			const copiedFolderLink = join(root, "copies", "modules", "nested", "linked-folder");
			expect(lstatSync(copiedFolderLink).isSymbolicLink()).toBe(true);
			expect(readlinkSync(copiedFolderLink)).toBe(directorySymlinkTarget);
			expect(readFileSync(join(root, "copies", "modules", "base.amx"), "utf8"))
				.toContain('../../modules/nested/factor.amx"');
			expect(readFileSync(join(root, "modules", "base.amx"), "utf8"))
				.toContain('"./nested/factor.amx"');

			await service.request.setAutosave({ enabled: false, delayMs: 500 });
			const sourcePath = join(root, "modules", "base.amx");
			const sourceText = readFileSync(sourcePath, "utf8");
			await service.request.openDocument({ path: sourcePath });
			await service.request.updateBuffer({ text: `${sourceText}# unsaved\n` });
			const dirtySourceMove = await service.request.moveProjectItems({ paths: ["modules/base.amx"], destinationFolder: "moved" });
			expect(dirtySourceMove.ok).toBe(false);
			expect(existsSync(sourcePath)).toBe(true);
			expect(existsSync(join(root, "moved", "base.amx"))).toBe(false);
			await service.request.closeTab({ path: sourcePath, action: "discard" });

			const importerPath = join(root, "entry.amx");
			const importerText = readFileSync(importerPath, "utf8");
			await service.request.openDocument({ path: importerPath });
			await service.request.updateBuffer({ text: `${importerText}# unsaved\n` });
			const dirtyImporterMove = await service.request.moveProjectItems({ paths: ["modules/base.amx"], destinationFolder: "moved" });
			expect(dirtyImporterMove.ok).toBe(false);
			expect(existsSync(sourcePath)).toBe(true);
			expect(existsSync(join(root, "moved", "base.amx"))).toBe(false);
			await service.request.closeTab({ path: importerPath, action: "discard" });

			await service.request.openDocument({ path: importerPath });
			writeFileSync(importerPath, `${importerText}# changed on disk\n`);
			const conflictedImporterMove = await service.request.moveProjectItems({ paths: ["modules/base.amx"], destinationFolder: "moved" });
			expect(conflictedImporterMove.ok).toBe(false);
			if (!conflictedImporterMove.ok) expect(conflictedImporterMove.error.code).toBe("DESKTOP_CONFLICT");
			expect(existsSync(sourcePath)).toBe(true);
			expect(existsSync(join(root, "moved", "base.amx"))).toBe(false);
			writeFileSync(importerPath, importerText);
			await service.request.closeTab({ path: importerPath, action: "discard" });

			await service.request.openDocument({ path: importerPath });
			await service.request.openDocument({ path: sourcePath });
			const moved = await service.request.moveProjectItems({ paths: ["modules/base.amx"], destinationFolder: "moved" });
			if (!moved.ok) throw new Error(moved.error.message);
			expect(moved.ok).toBe(true);
			expect(moved.state.active).toBe(join(root, "moved", "base.amx"));
			expect(existsSync(join(root, "modules", "base.amx"))).toBe(false);
			expect(readFileSync(join(root, "moved", "base.amx"), "utf8"))
				.toContain('"../modules/nested/factor.amx"');
			expect(readFileSync(join(root, "entry.amx"), "utf8"))
				.toContain('"./moved/base.amx"');
			const updatedImporter = await service.request.selectTab({ path: importerPath });
			expect(updatedImporter.ok).toBe(true);
			if (updatedImporter.ok) expect(updatedImporter.document.text).toContain('"./moved/base.amx"');

			const movedFolder = await service.request.moveProjectItems({
				paths: ["modules", "modules/nested/factor.amx"],
				destinationFolder: "moved"
			});
			expect(movedFolder.ok).toBe(true);
			expect(existsSync(join(root, "modules"))).toBe(false);
			expect(readFileSync(join(root, "moved", "modules", "nested", ".hidden-data"), "utf8")).toBe("hidden\n");
			expect(readlinkSync(join(root, "moved", "modules", "nested", "linked.txt"))).toBe(symlinkTarget);
			expect(readlinkSync(join(root, "moved", "modules", "nested", "linked-folder"))).toBe(directorySymlinkTarget);
			expect(readFileSync(join(root, "moved", "base.amx"), "utf8"))
				.toContain('"./modules/nested/factor.amx"');
		} finally {
			rmSync(root, { recursive: true, force: true });
		}
	});

	it("supports every visible file kind and basename-only rename", async () => {
		const root = fixture();
		mkdirSync(join(root, "copies"));
		mkdirSync(join(root, "reports"));
		const contents = new Map<string, string | Buffer>([
			["example.amx", "```amx\nlet value: Number = 1\n```\n"],
			["records.csv", "name,value\nalpha,1\n"],
			["settings.json", "{\"value\":1}\n"],
			["theme.css", "body { color: navy; }\n"],
			["report.html", "<html></html>\n"],
			["report.pdf", Buffer.from([37, 80, 68, 70, 0])],
			["report.docx", Buffer.from([80, 75, 3, 4, 0])]
		]);
		for (const [name, content] of contents) writeFileSync(join(root, name), content);
		const service = createDesktopService(root);
		try {
			const copied = await service.request.copyProjectItems({ paths: [...contents.keys()], destinationFolder: "copies" });
			expect(copied.ok).toBe(true);
			for (const [name, content] of contents) expect(readFileSync(join(root, "copies", name))).toEqual(Buffer.from(content));

			writeFileSync(join(root, "reports", "draft.pdf"), Buffer.from([37, 80, 68, 70]));
			const wrongExtension = await service.request.renameProjectItem({ path: "reports/draft.pdf", name: "final.docx" });
			expect(wrongExtension.ok).toBe(false);
			expect(existsSync(join(root, "reports", "draft.pdf"))).toBe(true);
			const renamed = await service.request.renameProjectItem({ path: "reports/draft.pdf", name: "final.pdf" });
			expect(renamed.ok).toBe(true);
			expect(existsSync(join(root, "reports", "final.pdf"))).toBe(true);
			const folderRenamed = await service.request.renameProjectItem({ path: "reports", name: "archive" });
			expect(folderRenamed.ok).toBe(true);
			expect(existsSync(join(root, "archive", "final.pdf"))).toBe(true);
		} finally {
			rmSync(root, { recursive: true, force: true });
		}
	});

	it("rejects unsafe and colliding batches before changing any selected item", async () => {
		const root = fixture();
		mkdirSync(join(root, "folders", "nested"), { recursive: true });
		mkdirSync(join(root, "copies"));
		mkdirSync(join(root, "existing"));
		writeFileSync(join(root, "folders", "nested", "value.csv"), "value\n1\n");
		writeFileSync(join(root, "source.csv"), "source\n");
		writeFileSync(join(root, "existing", "source.csv"), "keep\n");
		const service = createDesktopService(root);
		try {
			const unsafe = await service.request.copyProjectItems({ paths: ["source.csv", "../outside.csv"], destinationFolder: "copies" });
			expect(unsafe.ok).toBe(false);
			expect(existsSync(join(root, "copies", "source.csv"))).toBe(false);
			expect(readFileSync(join(root, "source.csv"), "utf8")).toBe("source\n");

			const collision = await service.request.copyProjectItems({ paths: ["source.csv"], destinationFolder: "existing" });
			expect(collision.ok).toBe(false);
			expect(readFileSync(join(root, "existing", "source.csv"), "utf8")).toBe("keep\n");

			const tooMany = await service.request.copyProjectItems({ paths: Array(101).fill("source.csv"), destinationFolder: "copies" });
			expect(tooMany.ok).toBe(false);
			expect(existsSync(join(root, "copies", "source.csv"))).toBe(false);
			const longPath = await service.request.renameProjectItem({ path: "x".repeat(1025), name: "renamed" });
			expect(longPath.ok).toBe(false);
			const alternateStreamPath = await service.request.renameProjectItem({ path: "source.csv:stream", name: "renamed.csv" });
			expect(alternateStreamPath.ok).toBe(false);
			const longName = await service.request.renameProjectItem({ path: "source.csv", name: `${"x".repeat(252)}.csv` });
			expect(longName.ok).toBe(false);
			expect(readFileSync(join(root, "source.csv"), "utf8")).toBe("source\n");

			mkdirSync(join(root, "left"));
			mkdirSync(join(root, "right"));
			writeFileSync(join(root, "left", "duplicate.csv"), "left\n");
			writeFileSync(join(root, "right", "duplicate.csv"), "right\n");
			const duplicateTargets = await service.request.copyProjectItems({
				paths: ["left/duplicate.csv", "right/duplicate.csv"],
				destinationFolder: "copies"
			});
			expect(duplicateTargets.ok).toBe(false);
			expect(existsSync(join(root, "copies", "duplicate.csv"))).toBe(false);

			const rootOperation = await service.request.renameProjectItem({ path: "", name: "renamed" });
			expect(rootOperation.ok).toBe(false);
			const metadataOperation = await service.request.trashProjectItems({ paths: [".openamx"], confirmOutboundImports: true });
			expect(metadataOperation.ok).toBe(false);

			writeFileSync(join(root, "unsafe.amx"), '```amx\nimport { external } from "../outside.amx"\nexport let value: Number = external\n```\n');
			const unsafeImportMove = await service.request.moveProjectItems({ paths: ["unsafe.amx"], destinationFolder: "copies" });
			expect(unsafeImportMove.ok).toBe(false);
			expect(existsSync(join(root, "unsafe.amx"))).toBe(true);
			expect(existsSync(join(root, "copies", "unsafe.amx"))).toBe(false);

			writeFileSync(join(root, "real.csv"), "real\n");
			symlinkSync("real.csv", join(root, "alias.csv"), "file");
			const symlinkSource = await service.request.copyProjectItems({ paths: ["alias.csv"], destinationFolder: "copies" });
			expect(symlinkSource.ok).toBe(false);
			expect(existsSync(join(root, "copies", "alias.csv"))).toBe(false);

			const selfMove = await service.request.moveProjectItems({ paths: ["folders"], destinationFolder: "folders/nested" });
			expect(selfMove.ok).toBe(false);
			expect(existsSync(join(root, "folders", "nested", "value.csv"))).toBe(true);

			const overlapping = await service.request.copyProjectItems({
				paths: ["folders", "folders/nested/value.csv"],
				destinationFolder: "copies"
			});
			expect(overlapping.ok).toBe(true);
			expect(readFileSync(join(root, "copies", "folders", "nested", "value.csv"), "utf8")).toBe("value\n1\n");
		} finally {
			rmSync(root, { recursive: true, force: true });
		}
	});

	it("rejects subtree and AMX scan limits before mutation", async () => {
		const root = fixture();
		mkdirSync(join(root, "bulk"));
		mkdirSync(join(root, "copies"));
		mkdirSync(join(root, "destination"));
		writeFileSync(join(root, "small.amx"), "```amx\nlet value: Number = 1\n```\n");
		for (let index = 0; index < 10_001; index++) writeFileSync(join(root, "bulk", `item-${index}.bin`), "");
		const service = createDesktopService(root);
		try {
			const largeCopy = await service.request.copyProjectItems({ paths: ["bulk"], destinationFolder: "copies" });
			expect(largeCopy.ok).toBe(false);
			if (!largeCopy.ok) expect(largeCopy.error.message).toContain("10000-entry limit");
			expect(existsSync(join(root, "copies", "bulk"))).toBe(false);

			const largeScanMove = await service.request.moveProjectItems({ paths: ["small.amx"], destinationFolder: "destination" });
			expect(largeScanMove.ok).toBe(false);
			if (!largeScanMove.ok) expect(largeScanMove.error.message).toContain("10000-entry project scan limit");
			expect(existsSync(join(root, "small.amx"))).toBe(true);
			expect(existsSync(join(root, "destination", "small.amx"))).toBe(false);

			rmSync(join(root, "bulk"), { recursive: true, force: true });
			writeFileSync(join(root, "large.amx"), "x".repeat(2_000_001));
			const overLimitAmx = await service.request.moveProjectItems({ paths: ["large.amx"], destinationFolder: "destination" });
			expect(overLimitAmx.ok).toBe(false);
			if (!overLimitAmx.ok) expect(overLimitAmx.error.message).toContain("2000000-character");
			expect(existsSync(join(root, "large.amx"))).toBe(true);
			expect(existsSync(join(root, "destination", "large.amx"))).toBe(false);
		} finally {
			rmSync(root, { recursive: true, force: true });
		}
	});

	it("protects imports and restores complete folder and legacy file Trash entries", async () => {
		const root = fixture();
		mkdirSync(join(root, "bundle", "nested"), { recursive: true });
		writeFileSync(join(root, "bundle", "main.amx"), '```amx\nimport { dependency } from "../dependency.amx"\nexport let value: Number = dependency\n```\n');
		writeFileSync(join(root, "bundle", "nested", ".hidden"), "hidden\n");
		writeFileSync(join(root, "bundle", "nested", "unsupported.bin"), Buffer.from([9, 8, 7]));
		writeFileSync(join(root, "dependency.amx"), "```amx\nexport let dependency: Number = 3\n```\n");
		symlinkSync("../../dependency.amx", join(root, "bundle", "nested", "dependency-link.amx"), "file");
		writeFileSync(join(root, "legacy.csv"), "value\n1\n");
		const service = createDesktopService(root);
		try {
			await service.request.openDocument({ path: join(root, "bundle", "main.amx") });
			const needsConfirmation = await service.request.trashProjectItems({ paths: ["bundle"] });
			expect(needsConfirmation.ok).toBe(false);
			if (!needsConfirmation.ok) expect(needsConfirmation.error.code).toBe("DESKTOP_CONFIRMATION_REQUIRED");
			expect(existsSync(join(root, "bundle", "main.amx"))).toBe(true);

			writeFileSync(join(root, "entry.amx"), '```amx\nimport { value } from "./bundle/main.amx"\nexport let result: Number = value\n```\n');
			const inbound = await service.request.trashProjectItems({ paths: ["bundle"], confirmOutboundImports: true });
			expect(inbound.ok).toBe(false);
			if (!inbound.ok) expect(inbound.error.code).toBe("DESKTOP_IMPORT_DEPENDENCY");
			expect(existsSync(join(root, "bundle", "main.amx"))).toBe(true);
			unlinkSync(join(root, "entry.amx"));

			const trashed = await service.request.trashProjectItems({ paths: ["bundle"], confirmOutboundImports: true });
			expect(trashed.ok).toBe(true);
			if (trashed.ok) {
				expect(trashed.state.active).toBeUndefined();
				expect(trashed.state.tabs.some(tab => tab.path === join(root, "bundle", "main.amx"))).toBe(false);
			}
			const folderTrash = await service.request.listTrash();
			expect(folderTrash.ok).toBe(true);
			if (!folderTrash.ok) throw new Error(folderTrash.error.message);
			const folderItem = folderTrash.items.find(item => item.path === "bundle");
			expect(folderItem).toMatchObject({ itemType: "folder", kind: "folder" });
			if (!folderItem) throw new Error("Folder Trash entry was not listed.");
			const collisionFolder = join(root, "bundle");
			mkdirSync(collisionFolder);
			const collisionRestore = await service.request.restoreTrash({ id: folderItem.id });
			expect(collisionRestore.ok).toBe(false);
			expect((await service.request.listTrash()).ok).toBe(true);
			rmSync(collisionFolder, { recursive: true, force: true });

			const restored = await service.request.restoreTrash({ id: folderItem.id });
			expect(restored.ok).toBe(true);
			expect(readFileSync(join(root, "bundle", "nested", ".hidden"), "utf8")).toBe("hidden\n");
			expect(readFileSync(join(root, "bundle", "nested", "unsupported.bin"))).toEqual(Buffer.from([9, 8, 7]));
			expect(lstatSync(join(root, "bundle", "nested", "dependency-link.amx")).isSymbolicLink()).toBe(true);

			const legacyDelete = await service.request.deleteProjectFile({ path: "legacy.csv" });
			expect(legacyDelete.ok).toBe(true);
			const legacyTrash = await service.request.listTrash();
			expect(legacyTrash.ok).toBe(true);
			if (!legacyTrash.ok) throw new Error(legacyTrash.error.message);
			const legacyItem = legacyTrash.items.find(item => item.path === "legacy.csv");
			expect(legacyItem).toMatchObject({ itemType: "file", kind: "csv" });
			if (!legacyItem) throw new Error("Legacy file Trash entry was not listed.");
			expect((await service.request.restoreTrash({ id: legacyItem.id })).ok).toBe(true);
			expect(readFileSync(join(root, "legacy.csv"), "utf8")).toBe("value\n1\n");
		} finally {
			rmSync(root, { recursive: true, force: true });
		}
	});
});
