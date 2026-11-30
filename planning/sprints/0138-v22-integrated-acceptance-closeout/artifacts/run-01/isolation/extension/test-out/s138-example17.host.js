"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const vscode = require("vscode");

suite("S138 Extension Host", () => {
  test("S138 example 17 has no false OpenAMX diagnostic and TS analysis stays static-only", async () => {
    const examplePath = "C:/Users/gamez/Programming/openamx/examples/17_TypeScript_Blocks.amx";
    const extension = vscode.extensions.all.find(item =>
      item.packageJSON.name === "openamx-vscode" && item.packageJSON.publisher === "EngineersTools"
    );
    assert.ok(extension, "OpenAMX extension is not loaded in the Extension Development Host");
    await extension.activate();

    const example = await vscode.workspace.openTextDocument(vscode.Uri.file(examplePath));
    await vscode.window.showTextDocument(example);
    await new Promise(resolve => setTimeout(resolve, 300));
    const allExampleDiagnostics = vscode.languages.getDiagnostics(example.uri);
    const openAmxExampleDiagnostics = allExampleDiagnostics.filter(item => item.source === "OpenAMX");
    const exampleDiagnosticSummary = allExampleDiagnostics.map(item => ({
      source: item.source,
      code: String(item.code ?? ""),
      message: item.message,
      line: item.range.start.line + 1,
      column: item.range.start.character + 1
    }));
    console.log("S138_EXAMPLE17_DIAGNOSTICS=" + JSON.stringify(exampleDiagnosticSummary));
    assert.equal(openAmxExampleDiagnostics.length, 0, JSON.stringify(exampleDiagnosticSummary));

    const staticOnly = await vscode.workspace.openTextDocument({
      language: "amx",
      content: ["```ts", "throw 'S138_EXTENSION_SENTINEL';", "```"].join("\n")
    });
    await vscode.window.showTextDocument(staticOnly);
    await new Promise(resolve => setTimeout(resolve, 300));
    const staticDiagnostics = vscode.languages.getDiagnostics(staticOnly.uri);
    const openAmxStaticDiagnostics = staticDiagnostics.filter(item => item.source === "OpenAMX");
    console.log("S138_STATIC_ONLY_DIAGNOSTICS=" + JSON.stringify(staticDiagnostics.map(item => ({
      source: item.source,
      code: String(item.code ?? ""),
      message: item.message
    }))));
    assert.equal(openAmxStaticDiagnostics.length, 0);
    assert.ok(!staticDiagnostics.some(item => String(item.code) === "AMX3025" || item.message.includes("S138_EXTENSION_SENTINEL")));
  });
});
