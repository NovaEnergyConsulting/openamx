import { expect, test } from "@playwright/test";

test("Windows separators group nested project files and preserve RPC paths", async ({ page }) => {
	await page.goto("/");
	await page.evaluate(() => {
		(window as Window & { __setWindowsExplorerPathFixture: (enabled: boolean) => void }).__setWindowsExplorerPathFixture(true);
	});
	await page.getByRole("button", { name: "Open project" }).click();

	const explorer = page.locator(".explorer");
	const root = explorer.getByRole("treeitem", { name: "Root Folder" });
	const libraries = explorer.getByRole("treeitem", { name: "libraries, folder actions" });
	const nestedFile = explorer.getByRole("treeitem", { name: "asset-management.amx amx" });
	const rootFile = explorer.getByRole("treeitem", { name: "report.amx amx" });
	await expect(root).toHaveAttribute("aria-expanded", "true");
	await expect(libraries).toHaveAttribute("aria-expanded", "true");
	await expect(libraries).toHaveAttribute("aria-level", "2");
	await expect(nestedFile).toHaveAttribute("aria-level", "3");
	await expect(rootFile).toHaveAttribute("aria-level", "2");
	expect(await explorer.locator(".file").allTextContents()).not.toContain("libraries\\asset-management.amx");

	await nestedFile.click();
	const snapshot = await page.evaluate(() =>
		(window as Window & { __openamxHarnessSnapshot: () => { lastOpenedPath: string } }).__openamxHarnessSnapshot()
	);
	expect(snapshot.lastOpenedPath).toBe("libraries\\asset-management.amx");
});
