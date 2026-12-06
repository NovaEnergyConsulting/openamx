import { describe, expect, it } from "bun:test";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createDesktopService } from "./desktopService";

describe("desktop recent-project workbench state", () => {
	it("persists explorer collapse independently for each project across service restart", async () => {
		const fixtureRoot = mkdtempSync(join(tmpdir(), "openamx-session-state-"));
		const sessionFile = join(fixtureRoot, "desktop-session.json");
		const firstRoot = join(fixtureRoot, "first");
		const secondRoot = join(fixtureRoot, "second");
		for (const root of [firstRoot, secondRoot]) {
			mkdirSync(join(root, ".openamx"), { recursive: true });
			writeFileSync(join(root, ".openamx", "project.json"), JSON.stringify({ version: 1, inputs: {} }));
			writeFileSync(join(root, "report.amx"), "# Session test\n");
		}

		try {
			const service = createDesktopService(undefined, undefined, sessionFile);
			service.setProjectRoot(firstRoot);
			const firstDocument = await service.request.openDocument({ path: join(firstRoot, "report.amx") });
			expect(firstDocument.ok).toBe(true);
			const firstState = await service.request.setPanelSizes({ explorerWidth: 224, previewWidth: 42, explorerCollapsed: true });
			expect(firstState.ok).toBe(true);

			service.setProjectRoot(secondRoot);
			const secondDocument = await service.request.openDocument({ path: join(secondRoot, "report.amx") });
			expect(secondDocument.ok).toBe(true);
			const secondState = await service.request.setPanelSizes({ explorerWidth: 268, previewWidth: 51, explorerCollapsed: false });
			expect(secondState.ok).toBe(true);

			const restarted = createDesktopService(undefined, undefined, sessionFile);
			const recents = await restarted.request.getRecents();
			expect(recents.ok).toBe(true);
			if (!recents.ok) throw new Error(recents.error.message);
			expect(recents.projects.find(project => project.root === firstRoot)).toMatchObject({
				explorerWidth: 224,
				previewWidth: 42,
				explorerCollapsed: true
			});
			expect(recents.projects.find(project => project.root === secondRoot)).toMatchObject({
				explorerWidth: 268,
				previewWidth: 51,
				explorerCollapsed: false
			});
			const savedSession = JSON.parse(readFileSync(sessionFile, "utf8")) as Array<{ root: string; explorerCollapsed?: boolean }>;
			expect(savedSession.find(project => project.root === firstRoot)?.explorerCollapsed).toBe(true);
			expect(savedSession.find(project => project.root === secondRoot)?.explorerCollapsed).toBe(false);
		} finally {
			rmSync(fixtureRoot, { recursive: true, force: true });
		}
	});
});
