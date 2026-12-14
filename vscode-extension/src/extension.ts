import * as vscode from 'vscode';
import { createAmxLanguageClient } from './lsp/client';
let languageClient: ReturnType<typeof createAmxLanguageClient> | undefined;

export async function activate(context: vscode.ExtensionContext): Promise<void> {
  languageClient = createAmxLanguageClient(context);
  context.subscriptions.push(languageClient);
  await languageClient.start();
}

export async function deactivate(): Promise<void> {
  await languageClient?.stop();
  languageClient = undefined;
}