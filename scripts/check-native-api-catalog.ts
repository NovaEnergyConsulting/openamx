import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'csv-parse/sync';
import * as ts from 'typescript';
import {
  NATIVE_MEASUREMENT_RULE_BY_PATH,
  NATIVE_MEASUREMENT_RULE_IDS,
  nativeApiResultShapeRuleFor,
  nativeMeasurementRuleForPath
} from '../src/numeric/nativeApi';
import type {
  NativeApiExclusion,
  NativeApiInventoryRow,
  NativeApiOperation,
  NativeApiOperationData,
  NativeApiParameter,
  NativeApiProvenance,
  NativeApiSignature,
  NativeApiValueCategory
} from '../src/numeric/nativeApi';

const inventoryPath = 'planning/sprints/0153-v27-numpy-ts-qualification/api-inventory.csv';
const packageFilesPath = 'planning/sprints/0153-v27-numpy-ts-qualification/evidence/numpy-ts-package-files.csv';
const packageIntegrity = 'sha512-ZhVAy86NHvUoxYS2Kbl2tOODXTXLafyuZG5TpvgGiv8H67ObS8v78RlQHqG5DBpv3tEWUhcd8kTgqBLnFXKjig==';
const catalogStart = '// BEGIN GENERATED CATALOG DATA';
const catalogEnd = '// END GENERATED CATALOG DATA';

export interface NativeApiConsistencyInput {
  packageVersion: string;
  packageIntegrity: string;
  inventory: readonly NativeApiInventoryRow[];
  catalog: readonly NativeApiOperation[];
  exclusions: readonly NativeApiExclusion[];
}

function fail(message: string): never {
  throw new Error(`Native API catalog: ${message}`);
}

function inventoryPathFor(row: NativeApiInventoryRow): string {
  const path = row.amxMapping.split('(')[0]!.trim();
  if (row.decision === 'PROPOSE' && !path.startsWith('an.')) {
    return fail(`proposed inventory row has no qualified AMX mapping: ${row.packagePath}`);
  }
  return path;
}

function exclusionPathFor(row: NativeApiInventoryRow): string {
  const separator = row.packagePath.indexOf('::');
  let path = separator < 0 ? row.packagePath : row.packagePath.slice(separator + 2);
  const generatorMethod = path.match(/(?:^|\.)default_rng\(seed\)\.(.+)$/);
  if (generatorMethod) return `an.random.${generatorMethod[1]}`;
  const ndarrayMethod = path.match(/(?:^|\.)NDArray(?:Core)?\.prototype\.(.+)$/);
  if (ndarrayMethod) return `an.ndarray.${ndarrayMethod[1]}`;
  const generatorPrototypeMethod = path.match(/(?:^|\.)GeneratorApi\.prototype\.(.+)$/);
  if (generatorPrototypeMethod) return `an.random.${generatorPrototypeMethod[1]}`;
  path = path.replace(/\([^)]*\)/g, '');
  return `an.${path}`;
}

function rowKey(row: NativeApiInventoryRow): string {
  return JSON.stringify([
    row.packageEntry,
    row.packagePath,
    row.callableKind,
    row.signatureOverloads,
    row.inputCategories,
    row.outputCategory,
    row.sideEffects,
    row.async,
    row.randomState,
    row.dtypeBehavior,
    row.measurementApplicability,
    row.amxMapping,
    row.decision,
    row.rationale,
    row.source,
    row.runtimePresent
  ]);
}

function compareRows(
  expected: readonly NativeApiInventoryRow[],
  actual: readonly NativeApiInventoryRow[],
  description: string
): void {
  const expectedCounts = new Map<string, number>();
  const actualCounts = new Map<string, number>();
  for (const row of expected) expectedCounts.set(rowKey(row), (expectedCounts.get(rowKey(row)) ?? 0) + 1);
  for (const row of actual) actualCounts.set(rowKey(row), (actualCounts.get(rowKey(row)) ?? 0) + 1);
  const allKeys = new Set([...expectedCounts.keys(), ...actualCounts.keys()]);
  for (const key of allKeys) {
    if (expectedCounts.get(key) !== actualCounts.get(key)) {
      return fail(`${description} differs from the accepted inventory`);
    }
  }
}

export function assertNativeApiCatalogConsistent(input: NativeApiConsistencyInput): void {
  if (input.packageVersion !== '1.8.0') fail(`expected package version 1.8.0, got ${input.packageVersion}`);
  if (input.packageIntegrity !== packageIntegrity) fail('package integrity differs from the accepted Sprint 153 candidate');

  const proposedRows = input.inventory.filter(row => row.decision === 'PROPOSE');
  const excludedRows = input.inventory.filter(row => row.decision === 'EXCLUDE');
  const expectedPaths = new Set(proposedRows.map(inventoryPathFor));
  const catalogPaths = new Set<string>();

  for (const operation of input.catalog) {
    if (catalogPaths.has(operation.path)) fail(`duplicate canonical path '${operation.path}'`);
    catalogPaths.add(operation.path);
    if (!expectedPaths.has(operation.path)) fail(`undeclared catalog path '${operation.path}'`);
    if (!NATIVE_MEASUREMENT_RULE_IDS.some(rule => rule === operation.measurementRule)) {
      fail(`missing or invalid Measurement rule for '${operation.path}'`);
    }
    if (operation.measurementRule !== nativeMeasurementRuleForPath(operation.path)) {
      fail(`Measurement rule for '${operation.path}' differs from the shared policy`);
    }
    const expectedProvenance = proposedRows.filter(row => inventoryPathFor(row) === operation.path);
    compareRows(expectedProvenance, operation.provenance, `provenance for '${operation.path}'`);
    const expectedWrapper: NativeApiOperation['wrapper'] = operation.path.startsWith('an.ndarray.')
      ? 'ndarray'
      : expectedProvenance.some(row => row.callableKind === 'generator method') ? 'generator' : undefined;
    if (operation.wrapper !== expectedWrapper) fail(`wrapper metadata for '${operation.path}' is stale`);
    const expectedSignatures = new Map<string, NativeApiSignature>();
    for (const row of expectedProvenance) {
      for (const signature of parseSignatures(row, operation.path, expectedWrapper)) {
        expectedSignatures.set(signature.declaration, signature);
      }
    }
    const expectedMetadata = [...expectedSignatures.values()].sort((left, right) => left.declaration.localeCompare(right.declaration));
    const actualMetadata = [...operation.signatures].sort((left, right) => left.declaration.localeCompare(right.declaration));
    if (JSON.stringify(expectedMetadata) !== JSON.stringify(actualMetadata)) {
      fail(`signature metadata for '${operation.path}' differs from the accepted package declarations`);
    }
    const expectedResultShapeRule = nativeApiResultShapeRuleFor(operation.path, expectedWrapper, expectedMetadata);
    if (operation.resultShapeRule !== expectedResultShapeRule) {
      fail(`result-shape rule for '${operation.path}' differs from the shared catalog policy`);
    }
    if (expectedResultShapeRule === 'scalar-preserving'
      && !expectedMetadata.some(signature => signature.resultCategories.includes('array'))) {
      fail(`scalar-preserving result-shape rule for '${operation.path}' requires an array result signature`);
    }
    if (expectedResultShapeRule === 'optional-size'
      && (expectedWrapper !== 'generator'
        || !expectedMetadata.some(signature => signature.parameters.some(parameter =>
          parameter.name === 'size' && parameter.optional
        )))) {
      fail(`optional-size result-shape rule for '${operation.path}' requires a seeded Generator size parameter`);
    }
    const expectedRules = [...new Set(expectedProvenance.map(row => row.measurementApplicability))].sort();
    if (JSON.stringify(expectedRules) !== JSON.stringify(operation.measurementRules)) {
      fail(`Measurement rules for '${operation.path}' differ from the accepted inventory`);
    }
  }

  if (catalogPaths.size !== expectedPaths.size
    || [...expectedPaths].some(path => !catalogPaths.has(path))) {
    fail(`catalog path coverage mismatch: expected ${expectedPaths.size}, got ${catalogPaths.size}`);
  }
  for (const [path, rule] of NATIVE_MEASUREMENT_RULE_BY_PATH) {
    if (!expectedPaths.has(path)) fail(`Measurement rule references undeclared path '${path}'`);
    if (!NATIVE_MEASUREMENT_RULE_IDS.some(candidate => candidate === rule)) {
      fail(`invalid Measurement rule '${rule}' for '${path}'`);
    }
  }

  const exclusionRows = input.exclusions.map(({ candidatePath: _candidatePath, ...row }) => row);
  compareRows(excludedRows, exclusionRows, 'exclusion records');
  for (const exclusion of input.exclusions) {
    const expected = excludedRows.find(row => rowKey(row) === rowKey(exclusion));
    if (!expected || exclusion.candidatePath !== exclusionPathFor(expected)) {
      fail(`exclusion path for '${exclusion.packagePath}' is stale`);
    }
  }
}

function parseInventory(path: string): NativeApiInventoryRow[] {
  return parse(readFileSync(path, 'utf8'), { columns: true, skip_empty_lines: true, bom: true }) as NativeApiInventoryRow[];
}

function categoryForType(type: ts.TypeNode, source: ts.SourceFile): NativeApiValueCategory[] {
  if (ts.isParenthesizedTypeNode(type)) return categoryForType(type.type, source);
  if (ts.isUnionTypeNode(type)) {
    return [...new Set(type.types.flatMap(part => categoryForType(part, source)))];
  }
  if (ts.isIntersectionTypeNode(type)) {
    return [...new Set(type.types.flatMap(part => categoryForType(part, source)))];
  }
  if (ts.isArrayTypeNode(type) || ts.isTupleTypeNode(type)) return ['array'];
  if (ts.isTypeOperatorNode(type)) return categoryForType(type.type, source);
  if (type.kind === ts.SyntaxKind.NumberKeyword || ts.isLiteralTypeNode(type) && ts.isNumericLiteral(type.literal)) return ['number'];
  if (type.kind === ts.SyntaxKind.StringKeyword || ts.isLiteralTypeNode(type) && ts.isStringLiteral(type.literal)) return ['string'];
  if (type.kind === ts.SyntaxKind.BooleanKeyword
    || ts.isLiteralTypeNode(type) && (type.literal.kind === ts.SyntaxKind.TrueKeyword || type.literal.kind === ts.SyntaxKind.FalseKeyword)) return ['boolean'];
  if (type.kind === ts.SyntaxKind.NullKeyword || type.kind === ts.SyntaxKind.UndefinedKeyword
    || type.kind === ts.SyntaxKind.VoidKeyword) return ['null'];
  if (type.kind === ts.SyntaxKind.AnyKeyword || type.kind === ts.SyntaxKind.UnknownKeyword) return ['unknown'];
  if (ts.isTypeReferenceNode(type)) {
    const name = type.typeName.getText(source).split('.').at(-1);
    if (name === 'GeneratorApi') return ['generator'];
    if (name === 'Complex') return ['complex'];
    if (name === 'DType') return ['dtype'];
    if (name === 'SizeArg') return ['number', 'array'];
    if (name === 'Scalar') return ['number', 'complex'];
    if (name === 'UniqueResult') return ['array'];
    if (name && /^(ArrayInput|NDArray|NDArrayCore|NDArrayClass|NDArrayCoreClass|ArrayLike|ReadonlyArray|RngArray)$/.test(name)) return ['array'];
    if (name === 'Array') return ['array'];
    return ['object'];
  }
  if (ts.isTypeLiteralNode(type)) return ['object'];
  if (ts.isTypePredicateNode(type)) return ['boolean'];
  return ['unknown'];
}

function resultElementCategories(type: ts.TypeNode, source: ts.SourceFile): NativeApiValueCategory[] {
  const candidates = ts.isUnionTypeNode(type) ? type.types : [type];
  const categories = new Set<NativeApiValueCategory>();
  for (const candidate of candidates) {
    if (ts.isArrayTypeNode(candidate)) {
      categoryForType(candidate.elementType, source).forEach(category => categories.add(category));
      continue;
    }
    if (ts.isTupleTypeNode(candidate)) {
      candidate.elements.forEach(element => categoryForType(element, source).forEach(category => categories.add(category)));
      continue;
    }
    if (!ts.isTypeReferenceNode(candidate)) continue;
    const name = candidate.typeName.getText(source).split('.').at(-1);
    if (!name || !/^(ArrayInput|NDArray|NDArrayCore|NDArrayClass|NDArrayCoreClass|ArrayLike|ReadonlyArray|RngArray|Array)$/.test(name)) continue;
    const text = candidate.getText(source);
    let recognizedDtype = false;
    if (/"bool"/.test(text)) {
      categories.add('boolean');
      recognizedDtype = true;
    }
    if (/complex|Complex/.test(text)) {
      categories.add('complex');
      recognizedDtype = true;
    }
    if (/"(?:float|u?int)\d+"/.test(text)) {
      categories.add('number');
      recognizedDtype = true;
    }
    if (!recognizedDtype && /\bD\b|MathResult|Promote|Abs</.test(text)) continue;
    if (!recognizedDtype) categories.add('number');
  }
  return [...categories];
}

function parseSignature(declaration: string): NativeApiSignature {
  const source = ts.createSourceFile(
    'native-api-signature.ts',
    `interface NativeApiSignature { call${declaration}; }`,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS
  );
  const member = source.statements[0] && ts.isInterfaceDeclaration(source.statements[0])
    ? source.statements[0].members[0]
    : undefined;
  if (!member || !ts.isMethodSignature(member) || source.parseDiagnostics.length) {
    return fail(`cannot parse package signature '${declaration}'`);
  }
  const parameters: NativeApiParameter[] = member.parameters
    .filter(parameter => parameter.name.getText(source) !== 'this')
    .map(parameter => {
      const parameterType = parameter.type;
      return {
        name: parameter.name.getText(source).replace(/^\.\.\./, ''),
        sourceType: parameterType?.getText(source) ?? 'unknown',
        categories: parameterType ? categoryForType(parameterType, source) : ['unknown'],
        optional: !!parameter.questionToken || !!parameter.initializer,
        rest: !!parameter.dotDotDotToken
      };
    });
  const hasRest = parameters.some(parameter => parameter.rest);
  return {
    declaration,
    parameters,
    resultType: member.type?.getText(source) ?? 'unknown',
    resultCategories: member.type ? categoryForType(member.type, source) : ['unknown'],
    resultElementCategories: member.type ? resultElementCategories(member.type, source) : [],
    minimumArity: parameters.filter(parameter => !parameter.optional && !parameter.rest).length,
    maximumArity: hasRest ? null : parameters.length
  };
}

function parseSignatures(row: NativeApiInventoryRow, path: string, wrapper: NativeApiOperation['wrapper']): NativeApiSignature[] {
  const signatures = row.signatureOverloads.split(' || ').map(parseSignature);
  return signatures.map(signature => {
    const parameters = [...signature.parameters];
    if (wrapper) {
      parameters.unshift({
        name: wrapper === 'ndarray' ? 'values' : 'generator',
        sourceType: wrapper === 'ndarray' ? 'AMX list' : 'evaluation-scoped Generator',
        categories: [wrapper === 'ndarray' ? 'array' : 'generator'],
        optional: false,
        rest: false
      });
    }
    if (path === 'an.random.default_rng' && parameters.length) parameters[0] = { ...parameters[0]!, optional: false };
    const prefix = wrapper ? 1 : 0;
    return {
      ...signature,
      parameters,
      minimumArity: Math.max(path === 'an.random.default_rng' ? 1 : 0, signature.minimumArity + prefix),
      maximumArity: signature.maximumArity === null ? null : signature.maximumArity + prefix
    };
  });
}

function sourceRecord(row: NativeApiInventoryRow): NativeApiProvenance {
  return { ...row };
}

function generatedSource(inventory: readonly NativeApiInventoryRow[]): string {
  const groups = new Map<string, NativeApiInventoryRow[]>();
  for (const row of inventory.filter(item => item.decision === 'PROPOSE')) {
    const path = inventoryPathFor(row);
    const entries = groups.get(path) ?? [];
    entries.push(row);
    groups.set(path, entries);
  }
  const catalog: NativeApiOperationData[] = [...groups.entries()]
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([path, rows]) => {
      const wrapper: NativeApiOperation['wrapper'] = path.startsWith('an.ndarray.')
        ? 'ndarray'
        : rows.some(row => row.callableKind === 'generator method') ? 'generator' : undefined;
      const signatures = new Map<string, NativeApiSignature>();
      for (const row of rows) {
        for (const signature of parseSignatures(row, path, wrapper)) {
          signatures.set(signature.declaration, signature);
        }
      }
      const operationSignatures = [...signatures.values()];
      const resultShapeRule = nativeApiResultShapeRuleFor(path, wrapper, operationSignatures);
      return {
        path,
        signatures: operationSignatures,
        provenance: rows.map(sourceRecord),
        measurementRules: [...new Set(rows.map(row => row.measurementApplicability))].sort(),
        ...(resultShapeRule ? { resultShapeRule } : {}),
        wrapper
      };
    });
  const exclusions: NativeApiExclusion[] = inventory
    .filter(row => row.decision === 'EXCLUDE')
    .map(row => ({ ...row, candidatePath: exclusionPathFor(row) }));
  const existing = readFileSync('src/numeric/nativeApi.ts', 'utf8');
  const start = existing.indexOf(catalogStart);
  const end = existing.indexOf(catalogEnd);
  if (start < 0 || end < start) return fail('catalog data markers are missing');
  const generated = [
    catalogStart,
    `const NATIVE_API_CATALOG_DATA: readonly NativeApiOperationData[] = ${JSON.stringify(catalog, null, 2)};`,
    `export const NATIVE_API_EXCLUSIONS: readonly NativeApiExclusion[] = ${JSON.stringify(exclusions, null, 2)};`,
    catalogEnd
  ].join('\n');
  return `${existing.slice(0, start)}${generated}${existing.slice(end + catalogEnd.length)}`;
}

async function writeCatalog(): Promise<void> {
  const inventory = parseInventory(inventoryPath);
  const source = generatedSource(inventory);
  await Bun.write('src/numeric/nativeApi.ts', source);
  console.log(`Generated catalog from ${inventory.length} accepted inventory rows.`);
}

function compareInstalledPackage(inventory: readonly NativeApiInventoryRow[]): number {
  const rootPackage = JSON.parse(readFileSync('package.json', 'utf8')) as { dependencies?: Record<string, string> };
  if (rootPackage.dependencies?.['numpy-ts'] !== '1.8.0') fail('root package.json must pin numpy-ts to exactly 1.8.0');
  const lockText = readFileSync('bun.lock', 'utf8');
  if (!lockText.includes(`"numpy-ts": ["numpy-ts@1.8.0", "", {}, "${packageIntegrity}"]`)) {
    fail('bun.lock package version or integrity differs from the accepted candidate');
  }
  const installedRoot = 'node_modules/numpy-ts';
  const installedPackage = JSON.parse(readFileSync(`${installedRoot}/package.json`, 'utf8')) as {
    version: string;
    exports?: Record<string, unknown>;
  };
  if (installedPackage.version !== '1.8.0') fail(`installed package version is ${installedPackage.version}, expected 1.8.0`);
  for (const entry of ['.', './node', './core']) {
    if (!installedPackage.exports || !(entry in installedPackage.exports)) fail(`installed package is missing export '${entry}'`);
  }

  const expectedFiles = parse(readFileSync(packageFilesPath, 'utf8'), { columns: true, skip_empty_lines: true, bom: true }) as Array<{
    RelativePath: string;
    Bytes: string;
    SHA256: string;
  }>;
  for (const file of expectedFiles) {
    const relative = file.RelativePath.replace(/\\/g, '/');
    const path = `${installedRoot}/${relative}`;
    if (!existsSync(path)) fail(`installed package file is missing: ${relative}`);
    const contents = readFileSync(path);
    if (contents.byteLength !== Number(file.Bytes)) fail(`installed package file size differs: ${relative}`);
    const digest = createHash('sha256').update(contents).digest('hex').toUpperCase();
    if (digest !== file.SHA256.toUpperCase()) fail(`installed package file hash differs: ${relative}`);
  }

  const sourceReferences = new Set(inventory.map(row => row.source));
  for (const reference of sourceReferences) {
    const match = reference.match(/^(.*):(\d+)$/);
    if (!match) fail(`invalid package declaration source '${reference}'`);
    const declaration = `${installedRoot}/${match[1]!.replace(/\\/g, '/')}`;
    if (!existsSync(declaration)) fail(`package declaration is missing: ${match[1]}`);
    const lines = readFileSync(declaration, 'utf8').split(/\r?\n/);
    if (Number(match[2]) > lines.length) fail(`package declaration source line is missing: ${reference}`);
  }

  const actualFileCount = countFiles(installedRoot);
  if (actualFileCount !== expectedFiles.length) {
    fail(`installed package file count is ${actualFileCount}, expected ${expectedFiles.length}`);
  }
  return expectedFiles.length;
}

function countFiles(directory: string): number {
  return readdirSync(directory, { withFileTypes: true }).reduce((count, entry) => {
    const path = resolve(directory, entry.name);
    return count + (entry.isDirectory() ? countFiles(path) : entry.isFile() ? 1 : 0);
  }, 0);
}

async function checkCatalog(): Promise<void> {
  const inventory = parseInventory(inventoryPath);
  const catalogModule = await import('../src/numeric/nativeApi');
  assertNativeApiCatalogConsistent({
    packageVersion: catalogModule.NATIVE_API_VERSION,
    packageIntegrity: catalogModule.NATIVE_API_INTEGRITY,
    inventory,
    catalog: catalogModule.NATIVE_API_CATALOG,
    exclusions: catalogModule.NATIVE_API_EXCLUSIONS
  });
  const packageFileCount = compareInstalledPackage(inventory);
  const proposedCount = inventory.filter(row => row.decision === 'PROPOSE').length;
  const excludedCount = inventory.filter(row => row.decision === 'EXCLUDE').length;
  console.log(`Native API catalog PASS: ${catalogModule.NATIVE_API_CATALOG.length} paths; ${proposedCount} proposed rows; ${excludedCount} exclusions; ${packageFileCount} pinned package files verified.`);
}

export async function runNativeApiCatalogCheck(): Promise<void> {
  await checkCatalog();
}

if (import.meta.main) {
  if (Bun.argv.includes('--write-catalog')) await writeCatalog();
  else await checkCatalog();
}
