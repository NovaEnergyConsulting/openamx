import {
  EmptyFileSystem,
  URI,
  createDefaultCoreModule,
  createDefaultSharedCoreModule,
  inject,
  type LangiumDocument
} from 'langium';
import { AMXGeneratedModule, openamxGeneratedSharedModule } from './generated/module.js';
import { openamxAstReflection } from './generated/ast.js';
import type { Model } from './generated/ast.js';
import { createAmxTypirServices } from './amx-typir.js';
import type { SourceLocation } from '../ast/types.js';

const shared = inject(
  createDefaultSharedCoreModule({ fileSystemProvider: EmptyFileSystem.fileSystemProvider }),
  openamxGeneratedSharedModule
);
const services = inject(createDefaultCoreModule({ shared }), AMXGeneratedModule);
shared.ServiceRegistry.register(services);
export const amxTypir = createAmxTypirServices(shared, services, new openamxAstReflection());

let analysisDocumentSequence = 0;
const analysisDocumentMetadata = new WeakMap<LangiumDocument<Model>, AmxLangiumDocumentMetadata>();

export interface AmxLangiumDocumentMetadata {
  moduleIdentity: string;
  blockIndex: number;
  sourceStart: SourceLocation;
}

export function createAmxLangiumDocument(
  text: string,
  metadata: AmxLangiumDocumentMetadata
): LangiumDocument<Model> {
  const uri = URI.parse(`memory:///openamx-analysis-${++analysisDocumentSequence}.amx`);
  const document = shared.workspace.LangiumDocumentFactory.fromString<Model>(text, uri);
  analysisDocumentMetadata.set(document, metadata);
  return document;
}

export function getAmxLangiumDocumentMetadata(
  document: LangiumDocument<Model>
): AmxLangiumDocumentMetadata | undefined {
  return analysisDocumentMetadata.get(document);
}

export function parseAmxBlock(text: string) {
  return services.parser.LangiumParser.parse<Model>(text);
}