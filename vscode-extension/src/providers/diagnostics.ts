import * as vscode from 'vscode';
import { AmxError } from '../../../src/diagnostics/errors';
import { parseFrontMatter } from '../../../src/parser/parseFrontMatter';
import { analyzeEditorDocument, EditorIssue } from './moduleAnalysis';

type EntryDiagnostics = Map<string, vscode.Diagnostic[]>;

const publishedByEntry = new WeakMap<vscode.DiagnosticCollection, Map<string, EntryDiagnostics>>();

export function createDiagnostics(): vscode.DiagnosticCollection {
  return vscode.languages.createDiagnosticCollection('openamx');
}

export function updateDiagnostics(
  collection: vscode.DiagnosticCollection,
  document: vscode.TextDocument
): void {
  if (document.languageId !== 'amx') return;

  const entryKey = document.uri.toString();
  const published = publishedByEntry.get(collection) ?? new Map<string, EntryDiagnostics>();
  publishedByEntry.set(collection, published);
  clearEntryDiagnostics(collection, published, entryKey);

  if (parseFrontMatter(document.getText()).error) {
    return;
  }

  try {
    const entryFile = document.uri.scheme === 'file' ? document.uri.fsPath : undefined;
    analyzeEditorDocument(document.getText(), entryFile);
  } catch (error) {
    publishErrorDiagnostics(collection, document, error);
  }
}

export function publishErrorDiagnostics(
  collection: vscode.DiagnosticCollection,
  document: vscode.TextDocument,
  error: unknown
): void {
  const entryKey = document.uri.toString();
  const published = publishedByEntry.get(collection) ?? new Map<string, EntryDiagnostics>();
  publishedByEntry.set(collection, published);
  clearEntryDiagnostics(collection, published, entryKey);

  const issues: readonly EditorIssue[] = error instanceof AmxError && error.diagnostics?.length
    ? error.diagnostics
    : [error as EditorIssue];
  const byTarget = new Map<string, vscode.Diagnostic[]>();
  for (const issue of issues) {
    const targetUri = issue.file ? vscode.Uri.file(issue.file) : document.uri;
    const targetDocument = targetUri.toString() === document.uri.toString()
      ? document
      : vscode.workspace.textDocuments.find(item => item.uri.toString() === targetUri.toString());
    const line = Math.max(0, (issue.line ?? 1) - 1);
    const column = Math.max(0, (issue.column ?? 1) - 1);
    const lineLength = targetDocument && line < targetDocument.lineCount
      ? targetDocument.lineAt(line).text.length
      : column + 1;
    const position = new vscode.Position(line, Math.min(column, lineLength));
    const range = new vscode.Range(position, new vscode.Position(line, Math.min(column + 1, lineLength)));
    const diagnostic = new vscode.Diagnostic(range, issue.message, vscode.DiagnosticSeverity.Error);
    diagnostic.code = issue.code;
    diagnostic.source = 'OpenAMX';
    const targetKey = targetUri.toString();
    const targetDiagnostics = byTarget.get(targetKey) ?? [];
    targetDiagnostics.push(diagnostic);
    byTarget.set(targetKey, targetDiagnostics);
  }
  published.set(entryKey, byTarget);
  publishTargets(collection, published, byTarget.keys());
}

export function clearDiagnosticsForDocument(
  collection: vscode.DiagnosticCollection,
  document: vscode.TextDocument
): void {
  const published = publishedByEntry.get(collection);
  if (published) clearEntryDiagnostics(collection, published, document.uri.toString());
}

function clearEntryDiagnostics(
  collection: vscode.DiagnosticCollection,
  published: Map<string, EntryDiagnostics>,
  entryKey: string
): void {
  const previous = published.get(entryKey);
  if (!previous) return;
  published.delete(entryKey);
  publishTargets(collection, published, previous.keys());
}

function publishTargets(
  collection: vscode.DiagnosticCollection,
  published: Map<string, EntryDiagnostics>,
  targetKeys: Iterable<string>
): void {
  for (const targetKey of targetKeys) {
    const merged = new Map<string, { diagnostic: vscode.Diagnostic; count: number }>();
    for (const outputs of published.values()) {
      const ownerDiagnostics = new Map<string, { diagnostic: vscode.Diagnostic; count: number }>();
      for (const diagnostic of outputs.get(targetKey) ?? []) {
        const key = JSON.stringify([
          diagnostic.code, diagnostic.message, diagnostic.source, diagnostic.severity,
          diagnostic.range.start.line, diagnostic.range.start.character,
          diagnostic.range.end.line, diagnostic.range.end.character
        ]);
        const item = ownerDiagnostics.get(key);
        if (item) item.count++;
        else ownerDiagnostics.set(key, { diagnostic, count: 1 });
      }
      for (const [key, item] of ownerDiagnostics) {
        const existing = merged.get(key);
        if (!existing) merged.set(key, item);
        else existing.count = Math.max(existing.count, item.count);
      }
    }
    const diagnostics = [...merged.values()].flatMap(({ diagnostic, count }) =>
      Array.from({ length: count }, () => diagnostic)
    );
    const targetUri = vscode.Uri.parse(targetKey);
    if (diagnostics.length) collection.set(targetUri, diagnostics);
    else collection.delete(targetUri);
  }
}