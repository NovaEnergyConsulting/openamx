import * as path from "node:path";
import * as vscode from "vscode";

interface ManagedLanguageClient extends vscode.Disposable {
	start(): Promise<void>;
	stop(): Promise<void>;
}

interface LanguageClientApi {
	LanguageClient: new (
		id: string,
		name: string,
		serverOptions: { run: unknown; debug: unknown },
		clientOptions: {
			documentSelector: Array<{ language: string }>;
			synchronize: { fileEvents: vscode.FileSystemWatcher };
		}
	) => ManagedLanguageClient;
	TransportKind: { stdio: number };
}

const { LanguageClient, TransportKind } = require("vscode-languageclient/node") as LanguageClientApi;

export function createAmxLanguageClient(context: vscode.ExtensionContext): ManagedLanguageClient {
	const serverModule = context.asAbsolutePath(path.join("dist", "server.js"));
	const watcher = vscode.workspace.createFileSystemWatcher("**/*.amx");
	context.subscriptions.push(watcher);
	return new LanguageClient(
		"openamx",
		"OpenAMX Language Server",
		{
			run: { module: serverModule, transport: TransportKind.stdio },
			debug: { module: serverModule, transport: TransportKind.stdio }
		},
		{
			documentSelector: [{ language: "amx" }],
			synchronize: { fileEvents: watcher }
		}
	);
}