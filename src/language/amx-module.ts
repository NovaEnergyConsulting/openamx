import {
  EmptyFileSystem,
  createDefaultCoreModule,
  createDefaultSharedCoreModule,
  inject
} from 'langium';
import { AMXGeneratedModule, openamxGeneratedSharedModule } from './generated/module.js';
import type { Model } from './generated/ast.js';

const shared = inject(
  createDefaultSharedCoreModule({ fileSystemProvider: EmptyFileSystem.fileSystemProvider }),
  openamxGeneratedSharedModule
);
const services = inject(createDefaultCoreModule({ shared }), AMXGeneratedModule);
shared.ServiceRegistry.register(services);

export function parseAmxBlock(text: string) {
  return services.parser.LangiumParser.parse<Model>(text);
}