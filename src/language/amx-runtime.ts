import type { LangiumDocument } from 'langium';
import type { Model } from './generated/ast.js';

export interface AmxRuntimeModelContext {
  readonly documents: readonly LangiumDocument<Model>[];
}

const runtimeModelContexts = new WeakMap<object, AmxRuntimeModelContext>();

export function registerAmxRuntimeModels(
  owner: object,
  models: readonly LangiumDocument<Model>[]
): void {
  runtimeModelContexts.set(owner, { documents: [...models] });
}

export function getAmxRuntimeModelContext(
  owner: object
): AmxRuntimeModelContext | undefined {
  return runtimeModelContexts.get(owner);
}