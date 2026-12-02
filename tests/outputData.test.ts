import { afterEach, describe, expect, it } from 'bun:test';
import { rm } from 'fs/promises';
import { TypeDeclarationNode } from '../src/ast/types';
import { AmxError } from '../src/diagnostics/errors';
import { parseDocumentText } from '../src/parser/parseDocument';
import { parseStatements } from '../src/parser/parseStatements';
import { Environment } from '../src/runtime/environment';
import { describeOutputSchemas, prepareOutputs, serializeOutputs } from '../src/runtime/outputData';
import { checkDocument, type CheckedType } from '../src/typechecker/checkDocument';
import { createComplex } from '../src/runtime/complex';
import { join, resolve } from 'node:path';

const directories: string[] = [];

async function outputDirectory(): Promise<string> {
  const root = resolve(process.env.OPENAMX_S141_ARTIFACT_ROOT ?? 'node_modules/.cache/openamx-output-tests');
  const directory = join(root, `output-test-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  await Bun.write(join(directory, '.keep'), '');
  directories.push(directory);
  return directory;
}

afterEach(async () => {
  for (const directory of directories) await rm(directory, { recursive: true, force: true });
  directories.length = 0;
});

function types(source: string): Map<string, TypeDeclarationNode> {
  return new Map(parseStatements(source)
    .filter((statement): statement is TypeDeclarationNode => statement.type === 'typeDeclaration')
    .map(declaration => [declaration.name, declaration]));
}

function captureError(action: () => unknown, code: string): AmxError {
  try {
    action();
  } catch (error) {
    expect(error).toBeInstanceOf(AmxError);
    expect((error as AmxError).code).toBe(code);
    return error as AmxError;
  }
  throw new Error(`Expected ${code} but no error was thrown`);
}

describe('Sprint 017 output serialization', () => {
  it('describes only explicitly exported values with supported JSON and CSV formats', () => {
    const recordTypes = types('type Row {\n  id: String\n  amount: Number?\n}\ntype Nested {\n  child: Row\n}');
    const exported = new Map<string, CheckedType>([
      ['rows', { kind: 'list', element: { kind: 'named', name: 'Row' } }],
      ['nested', { kind: 'named', name: 'Nested' }],
      ['notExportable', { kind: 'named', name: 'Missing' }]
    ]);

    expect(describeOutputSchemas(exported, recordTypes)).toEqual([
      { name: 'rows', type: 'Row[]', formats: ['json', 'csv'] },
      { name: 'nested', type: 'Nested', formats: ['json'] }
    ]);
  });

  it('writes deterministic JSON with declaration-order fields, DateTime, null, and final LF', () => {
    const recordTypes = types('type Item {\n  label: String\n  created: DateTime\n  note: String?\n  values: Number[]\n}');
    const environment = new Environment(recordTypes);
    environment.set('items', [{ label: 'A', created: '2026-09-29T12:00:00Z', note: null, values: [1, 2] }]);
    const itemType: CheckedType = { kind: 'list', element: { kind: 'named', name: 'Item' } };
    const outputs = prepareOutputs(['items=items.json'], new Map([['items', itemType]]), recordTypes);
    const [serialized] = serializeOutputs(outputs, environment);
    expect(serialized.contents).toBe('[\n  {\n    "label": "A",\n    "created": "2026-09-29T12:00:00Z",\n    "note": null,\n    "values": [\n      1,\n      2\n    ]\n  }\n]\n');
  });

  it('preserves full DateTime precision in JSON and CSV and rejects invalid output values', () => {
    const recordTypes = types('type Item {\n  created: DateTime\n}');
    const environment = new Environment(recordTypes);
    const itemType: CheckedType = { kind: 'list', element: { kind: 'named', name: 'Item' } };
    const value = '2024-02-29T12:30:00.123456789-00:00';
    environment.set('items', [{ created: value }]);
    const exported = new Map([['items', itemType]]);
    const jsonOutputs = prepareOutputs(['items=items.json'], exported, recordTypes);
    const csvOutputs = prepareOutputs(['items=items.csv'], exported, recordTypes);
    expect(serializeOutputs(jsonOutputs, environment)[0].contents).toContain(`"created": "${value}"`);
    expect(serializeOutputs(csvOutputs, environment)[0].contents).toBe(`created\n${value}\n`);

    environment.set('items', [{ created: '2024-02-29T12:30:00' }]);
    expect(() => serializeOutputs(jsonOutputs, environment)).toThrow(AmxError);
  });

  it('uses RI-V01 effective fields and their order in output schemas and serialization', () => {
    const document = parseDocumentText([
      '```amx',
      'type Identifier {',
      '  id: String',
      '}',
      'type Asset extends Identifier {',
      '  name: String',
      '}',
      'export let assets: Asset[] = []',
      '```',
      ''
    ].join('\n'));
    const statements = document.nodes.flatMap(node => node.type === 'executableCodeBlock' ? node.statements : []);
    const checked = checkDocument(document);
    const recordTypes = new Map(statements
      .filter((statement): statement is TypeDeclarationNode => statement.type === 'typeDeclaration')
      .map(declaration => [declaration.name, declaration]));
    const environment = new Environment(recordTypes);
    environment.set('assets', [{ id: 'A-1', name: 'Pump' }]);
    const schemas = describeOutputSchemas(checked.exportedBindings, recordTypes);
    expect(schemas).toEqual([{ name: 'assets', type: 'Asset[]', formats: ['json', 'csv'] }]);
    const outputs = prepareOutputs(['assets=assets.csv'], checked.exportedBindings, recordTypes);
    expect(serializeOutputs(outputs, environment)[0].contents).toBe('id,name\nA-1,Pump\n');
  });

  it('writes declaration-order CSV headers and preserves null versus quoted empty strings', () => {
    const recordTypes = types('type Row {\n  title: String\n  note: String?\n  amount: Number\n}');
    const environment = new Environment(recordTypes);
    environment.set('rows', [
      { title: 'North, station', note: null, amount: 2 },
      { title: '', note: '', amount: 3 },
      { title: ' leading ', note: 'say "hi"\nnext', amount: 4 }
    ]);
    const rowType: CheckedType = { kind: 'list', element: { kind: 'named', name: 'Row' } };
    const outputs = prepareOutputs(['rows=rows.csv'], new Map([['rows', rowType]]), recordTypes);
    expect(serializeOutputs(outputs, environment)[0].contents).toBe('title,note,amount\n"North, station",,2\n"","",3\n" leading ","say ""hi""\nnext",4\n');
  });

  it('serializes branded Complex values as JSON objects and canonical CSV text', () => {
    const recordTypes = types('type Row {\n  value: Complex\n  optional: Complex?\n}');
    const rowType: CheckedType = { kind: 'list', element: { kind: 'named', name: 'Row' } };
    const complexType: CheckedType = { kind: 'named', name: 'Complex' };
    const environment = new Environment(recordTypes);
    environment.set('value', createComplex(2, 3));
    environment.set('rows', [{ value: createComplex(2, -3), optional: createComplex(0, -1) }]);

    const json = prepareOutputs(['value=value.json', 'rows=rows.json'], new Map([
      ['value', complexType],
      ['rows', rowType]
    ]), recordTypes);
    const csv = prepareOutputs(['rows=rows.csv'], new Map([['rows', rowType]]), recordTypes);
    expect(serializeOutputs(json, environment).map(output => output.contents)).toEqual([
      '{\n  "real": 2,\n  "imaginary": 3\n}\n',
      '[\n  {\n    "value": {\n      "real": 2,\n      "imaginary": -3\n    },\n    "optional": {\n      "real": 0,\n      "imaginary": -1\n    }\n  }\n]\n'
    ]);
    expect(serializeOutputs(csv, environment)[0].contents).toBe('value,optional\n2-3im,-im\n');

    environment.set('value', { real: 2, imaginary: 3 });
    expect(() => serializeOutputs(json.slice(0, 1), environment)).toThrow(expect.objectContaining({ code: 'AMX6002' }));
  });

  it('emits declared CSV headers for empty record lists and rejects unsupported shapes', () => {
    const recordTypes = types('type Row {\n  title: String\n}');
    const rowType: CheckedType = { kind: 'list', element: { kind: 'named', name: 'Row' } };
    const environment = new Environment(recordTypes);
    environment.set('rows', []);
    const empty = prepareOutputs(['rows=rows.csv'], new Map([['rows', rowType]]), recordTypes);
    expect(serializeOutputs(empty, environment)[0].contents).toBe('title\n');
    captureError(() => prepareOutputs(['rows=rows.csv'], new Map([['rows', { kind: 'named', name: 'Row' }]]), recordTypes), 'AMX6001');
    captureError(() => prepareOutputs(['rows=rows.json'], new Map([['rows', rowType]]), new Map()), 'AMX6001');
    const nestedTypes = types('type Inner {\n  value: String\n}\ntype Outer {\n  inner: Inner\n}');
    const nestedList: CheckedType = { kind: 'list', element: { kind: 'named', name: 'Outer' } };
    captureError(() => prepareOutputs(['rows=rows.csv'], new Map([['rows', nestedList]]), nestedTypes), 'AMX6001');
  });

  it('rejects non-finite JSON values and verifies mappings and render path conflicts', async () => {
    const recordTypes = new Map<string, TypeDeclarationNode>();
    const number: CheckedType = { kind: 'named', name: 'Number' };
    const environment = new Environment(recordTypes);
    environment.set('value', Infinity);
    const outputs = prepareOutputs(['value=value.json'], new Map([['value', number]]), recordTypes);
    captureError(() => serializeOutputs(outputs, environment), 'AMX6002');
    await outputDirectory();
    captureError(() => prepareOutputs(['value=a.json', 'other=./a.json'], new Map([['value', number], ['other', number]]), recordTypes), 'AMX6001');
    captureError(() => prepareOutputs(['value=a.json'], new Map([['value', number]]), recordTypes, 'a.json'), 'AMX6001');
    captureError(() => prepareOutputs(['value=a.JSON'], new Map([['value', number]]), recordTypes), 'AMX6001');
  });
});