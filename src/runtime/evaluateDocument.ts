import { OpenAmxDocument } from '../ast/types';
import { Environment } from './environment';
import { checkDocumentWithRuntimePlan } from '../typechecker/checkDocument';
import { evaluateDocumentNodesWithRuntimeModels, prepareTypeScriptBlocks } from './typescriptBridge';
import { evaluateNativeApiCall } from './nativeApiRuntime';

/**
 * Evaluate an OpenAmxDocument in source order.
 * - Only executable code-block statements are processed.
 * - All blocks share one environment and execute in document order.
 * - Narrative nodes and legacy top-level declarations are ignored.
 * Returns a plain object map of final variable bindings.
 */
export function evaluateDocument(
  doc: OpenAmxDocument,
  file?: string
): Record<string, unknown> {
  return evaluateDocumentEnvironment(doc, file).toObject();
}

/** Evaluate executable blocks once and return their shared final environment. */
export function evaluateDocumentEnvironment(doc: OpenAmxDocument, file?: string): Environment {
  const checked = checkDocumentWithRuntimePlan(doc, file);
  const prepared = prepareTypeScriptBlocks(checked.typescriptBlocks, file);
  const env = new Environment(new Map(), new Map(), {
    dimensions: checked.result.dimensions,
    units: checked.result.units,
    baseUnits: checked.result.baseUnits
  });
  env.setNativeCallExecutor(evaluateNativeApiCall);
  for (const [name, type] of checked.result.bindingTypes) env.bindingTypes.set(name, type);
  evaluateDocumentNodesWithRuntimeModels(doc, env, file, checked.typescriptBlocks, prepared, checked);

  return env;
}
