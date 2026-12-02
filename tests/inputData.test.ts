import { afterEach, describe, expect, it } from 'bun:test';
import { mkdtemp, rm } from 'fs/promises';
import { tmpdir } from 'os';
import * as path from 'path';
import { InputDeclarationNode, TypeDeclarationNode } from '../src/ast/types';
import { AmxError } from '../src/diagnostics/errors';
import { parseDocumentText } from '../src/parser/parseDocument';
import { parseStatements } from '../src/parser/parseStatements';
import { describeInputSchema, loadInputValues, parseStrictCsvText, parseStrictJsonText, serializeCsvText, validateInputText } from '../src/runtime/inputData';
import { checkDocument } from '../src/typechecker/checkDocument';

let directory = '';

async function createInput(source: string, filename: string, contents: string | Uint8Array, mode: 'aggregate' | 'fail-fast' = 'aggregate') {
  directory = await mkdtemp(path.join(tmpdir(), 'openamx-input-'));
  const filePath = path.join(directory, filename);
  await Bun.write(filePath, contents);
  const statements = parseStatements(source);
  const declarations = statements.filter((statement): statement is InputDeclarationNode => statement.type === 'inputDeclaration');
  const types = new Map(statements.filter((statement): statement is TypeDeclarationNode => statement.type === 'typeDeclaration').map(type => [type.name, type]));
  return loadInputValues(declarations, types, [`${declarations[0]?.name}=${filePath}`], mode, 'entry.amx');
}

afterEach(async () => {
  if (directory) await rm(directory, { recursive: true, force: true });
  directory = '';
});

describe('Sprint 036 in-memory input validation', () => {
  it('reuses strict JSON conversion, defaults, field order, and duplicate-key diagnostics', () => {
    const statements = parseStatements('type Row {\n  id: String\n  score: Number = 4\n}\ninput rows: Row[]');
    const declaration = statements.find((statement): statement is InputDeclarationNode => statement.type === 'inputDeclaration')!;
    const types = new Map(statements.filter((statement): statement is TypeDeclarationNode => statement.type === 'typeDeclaration').map(type => [type.name, type]));
    expect(describeInputSchema(declaration, types)).toEqual({
      name: 'rows', type: 'Row[]', acceptedFormats: ['json', 'csv'],
      fields: [{ name: 'id', type: 'String', optional: false, hasDefault: false }, { name: 'score', type: 'Number', optional: false, hasDefault: true }]
    });

    const valid = validateInputText('[{"score":2,"id":"A"}]', 'json', declaration, types, 'aggregate', { file: 'entry.amx', dataFile: 'virtual.json' });
    expect(valid).toEqual({ value: [{ id: 'A', score: 2 }], diagnostics: [] });
    const invalid = validateInputText('[{"id":"A","id":"B"}]', 'json', declaration, types, 'aggregate', { file: 'entry.amx', dataFile: 'virtual.json' });
    expect(invalid.value).toBeUndefined();
    expect(invalid.diagnostics[0]).toMatchObject({ code: 'AMX4003', inputName: 'rows', dataPath: '/0/id', dataFile: 'virtual.json' });
  });

  it('uses RI-V01 effective fields for input schema and JSON validation', () => {
    const typeDocument = parseDocumentText('```amx\nexport type Identifier {\n  id: String\n}\nexport type Asset extends Identifier {\n  name: String\n}\n```\n');
    const types = checkDocument(typeDocument).exportedTypes;
    const declaration = parseStatements('input assets: Asset[]')
      .find((statement): statement is InputDeclarationNode => statement.type === 'inputDeclaration')!;

    expect(describeInputSchema(declaration, types)).toMatchObject({
      name: 'assets',
      fields: [
        { name: 'id', type: 'String', optional: false, hasDefault: false },
        { name: 'name', type: 'String', optional: false, hasDefault: false }
      ]
    });
    expect(validateInputText('[{"name":"Pump","id":"A-1"}]', 'json', declaration, types))
      .toEqual({ value: [{ id: 'A-1', name: 'Pump' }], diagnostics: [] });
  });

  it('exposes strict raw-editor parsing without relaxing duplicate-key or RFC 4180 behavior', () => {
    const duplicate = parseStrictJsonText('{"name":"A","name":"B"}');
    expect(duplicate.value).toBeUndefined();
    expect(duplicate.issue).toMatchObject({ duplicate: true, dataPath: '/name' });

    const source = '\ufeffname,note\r\n"North, Station","line one\nline two"\r\n';
    const parsed = parseStrictCsvText(source);
    expect(parsed.issue).toBeUndefined();
    expect(parsed.value?.map(row => row.map(cell => cell.value))).toEqual([
      ['name', 'note'], ['North, Station', 'line one\nline two']
    ]);
    expect(parsed.value?.[1]?.[0]?.quoted).toBe(true);
    expect(parseStrictCsvText(serializeCsvText(parsed.value ?? [])).value).toEqual(parsed.value);
    expect(parseStrictCsvText('name\rvalue\n').issue).toMatchObject({ line: 1 });
  });

  it('reuses RFC 4180 CSV parsing and preserves diagnostic locations in memory', () => {
    const statements = parseStatements('type Row {\n  name: String\n  score: Number\n}\ninput rows: Row[]');
    const declaration = statements.find((statement): statement is InputDeclarationNode => statement.type === 'inputDeclaration')!;
    const types = new Map(statements.filter((statement): statement is TypeDeclarationNode => statement.type === 'typeDeclaration').map(type => [type.name, type]));
    const valid = validateInputText('name,score\r\n"North,\nStation",2\r\n', 'csv', declaration, types);
    expect(valid).toEqual({ value: [{ name: 'North,\nStation', score: 2 }], diagnostics: [] });
    const invalid = validateInputText('name,score\nStation,nope\n', 'csv', declaration, types);
    expect(invalid.diagnostics[0]).toMatchObject({ code: 'AMX4003', inputName: 'rows', dataPath: 'record[1].score', recordNumber: 1 });
  });
});

describe('AMX enum input validation', () => {
  it('validates JSON enum members recursively and applies enum defaults', () => {
    const enumDocument = parseDocumentText('```amx\nexport enum Status = {\n  READY = "ready",\n  FAILED = "failed"\n}\n```\n');
    const enums = checkDocument(enumDocument).exportedEnums;
    const statements = parseStatements('type Row {\n  status: Status = Status.READY\n}\ninput rows: Row[]');
    const declaration = statements.find((statement): statement is InputDeclarationNode => statement.type === 'inputDeclaration')!;
    const types = new Map(statements.filter((statement): statement is TypeDeclarationNode => statement.type === 'typeDeclaration').map(type => [type.name, type]));

    expect(validateInputText('[{"status":"ready"}]', 'json', declaration, types, 'aggregate', {}, undefined, enums))
      .toEqual({ value: [{ status: 'ready' }], diagnostics: [] });
    expect(validateInputText('[{"status":"unknown"}]', 'json', declaration, types, 'aggregate', {}, undefined, enums).diagnostics[0])
      .toMatchObject({ code: 'AMX4003', dataPath: '/0/status', expected: 'Status' });
    expect(validateInputText('[{}]', 'json', declaration, types, 'aggregate', {}, undefined, enums))
      .toEqual({ value: [{ status: 'ready' }], diagnostics: [] });
  });

  it('validates CSV enum record fields using their resolved primitive values', () => {
    const enumDocument = parseDocumentText('```amx\nexport enum Status = {\n  READY = "ready",\n  FAILED = "failed"\n}\n```\n');
    const enums = checkDocument(enumDocument).exportedEnums;
    const statements = parseStatements('type Row {\n  status: Status\n}\ninput rows: Row[]');
    const declaration = statements.find((statement): statement is InputDeclarationNode => statement.type === 'inputDeclaration')!;
    const types = new Map(statements.filter((statement): statement is TypeDeclarationNode => statement.type === 'typeDeclaration').map(type => [type.name, type]));

    expect(describeInputSchema(declaration, types, undefined, enums).acceptedFormats).toEqual(['json', 'csv']);
    expect(validateInputText('status\nready\n', 'csv', declaration, types, 'aggregate', {}, undefined, enums))
      .toEqual({ value: [{ status: 'ready' }], diagnostics: [] });
    expect(validateInputText('status\nunknown\n', 'csv', declaration, types, 'aggregate', {}, undefined, enums).diagnostics[0])
      .toMatchObject({ code: 'AMX4003', dataPath: 'record[1].status', expected: 'Status' });
  });
});

async function captureError(promise: Promise<unknown>): Promise<AmxError> {
  try {
    await promise;
  } catch (error) {
    expect(error).toBeInstanceOf(AmxError);
    return error as AmxError;
  }
  throw new Error('Expected input validation to fail');
}

describe('Sprint 016 JSON input conversion', () => {
  it('materializes nested records, nullable omissions, declaration order, and fresh defaults', async () => {
    const values = await createInput(
      'type Detail {\n  count: Number\n}\ntype Asset {\n  id: String\n  detail: Detail\n  note?: String?\n  tags: String[] = []\n}\ninput assets: Asset[]',
      'assets.json',
      '[{"detail":{"count":2},"id":"A"},{"id":"B","detail":{"count":3}}]'
    );
    const assets = values.get('assets') as Array<Record<string, any>>;
    expect(assets).toEqual([
      { id: 'A', detail: { count: 2 }, note: null, tags: [] },
      { id: 'B', detail: { count: 3 }, note: null, tags: [] }
    ]);
    expect(Object.keys(assets[0])).toEqual(['id', 'detail', 'note', 'tags']);
    expect(assets[0].tags).not.toBe(assets[1].tags);
  });

  it('rejects duplicate keys with pointer and data coordinates', async () => {
    const error = await captureError(createInput(
      'type Item {\n  id: Number\n}\ninput items: Item[]',
      'items.json',
      '[{\n"id": 1, "id": 2\n}]'
    ));
    expect(error.code).toBe('AMX4003');
    expect(error.diagnostics?.[0]).toMatchObject({ dataPath: '/0/id', dataLine: 2, inputName: 'items', dataFile: expect.any(String) });
  });

  it('preserves field declaration order for aggregates and shares traversal with fail-fast', async () => {
    const source = 'type Item {\n  first: Number\n  second: Boolean\n}\ninput items: Item[]';
    const json = '[{"second":"bad","first":"bad"},{"second":2,"first":false}]';
    const aggregate = await captureError(createInput(source, 'aggregate.json', json));
    expect(aggregate.diagnostics?.map(item => item.dataPath)).toEqual(['/0/first', '/0/second', '/1/first', '/1/second']);
    expect(aggregate.diagnostics?.[0]).toMatchObject({ declarationSource: { line: 5 }, fieldSource: { line: 2 } });
    const first = await captureError(createInput(source, 'fail-fast.json', json, 'fail-fast'));
    expect(first.diagnostics).toHaveLength(1);
    expect(first.diagnostics?.[0].dataPath).toBe('/0/first');
  });

  it('rejects malformed JSON and invalid DateTime values with distinct diagnostic families', async () => {
    const malformed = await captureError(createInput('input value: Number', 'invalid.json', '{'));
    expect(malformed.code).toBe('AMX4002');
    const date = await captureError(createInput('input value: DateTime', 'date.json', '"2023-02-29T12:00:00Z"'));
    expect(date.code).toBe('AMX4003');
    const nullable = await createInput('input value: Number?', 'null.json', 'null');
    expect(nullable.get('value')).toBeNull();
    const scalar = await createInput('input value: Number', 'scalar.json', '12.5');
    expect(scalar.get('value')).toBe(12.5);
    const invalidUtf8 = await captureError(createInput('input value: Number', 'invalid-utf8.json', new Uint8Array([0xff])));
    expect(invalidUtf8.code).toBe('AMX4002');
    const invalidDefault = await captureError(createInput(
      'type Item {\n  amount: Number = 1 / 0\n}\ninput item: Item',
      'default.json',
      '{}'
    ));
    expect(invalidDefault.diagnostics?.[0]).toMatchObject({ code: 'AMX4003', dataPath: '/amount' });
  });

  it('preserves nine-digit DateTime fractions and rejects offset-free input', () => {
    const declaration = parseStatements('input value: DateTime')
      .find((statement): statement is InputDeclarationNode => statement.type === 'inputDeclaration')!;
    const types = new Map<string, TypeDeclarationNode>();
    const value = '2024-02-29T12:30:00.123456789-00:00';
    const accepted = validateInputText(JSON.stringify(value), 'json', declaration, types, 'aggregate', {
      file: 'date.amx', dataFile: 'date.json'
    });
    expect(accepted).toEqual({ value, diagnostics: [] });

    const rejected = validateInputText(JSON.stringify('2024-02-29T12:30:00.123456789'), 'json', declaration, types, 'aggregate', {
      file: 'date.amx', dataFile: 'date.json'
    });
    expect(rejected.diagnostics[0]).toMatchObject({ code: 'AMX4003', inputName: 'value' });
  });

  it('uses shared DateTime validation for CSV cells', () => {
    const source = 'type Row {\n  observed: DateTime\n}\ninput rows: Row[]';
    const statements = parseStatements(source);
    const declaration = statements.find((statement): statement is InputDeclarationNode => statement.type === 'inputDeclaration')!;
    const types = new Map(statements
      .filter((statement): statement is TypeDeclarationNode => statement.type === 'typeDeclaration')
      .map(type => [type.name, type]));
    const context = { file: 'date.amx', dataFile: 'dates.csv' };
    const value = '2024-02-29T12:30:00.123456789-00:00';
    const accepted = validateInputText(`observed\n${value}\n`, 'csv', declaration, types, 'aggregate', context);
    expect(accepted.value).toEqual([{ observed: value }]);
    expect(accepted.diagnostics).toEqual([]);

    const rejected = validateInputText('observed\n2024-02-29T12:30:00\n', 'csv', declaration, types, 'aggregate', context);
    expect(rejected.diagnostics[0]).toMatchObject({ code: 'AMX4003', inputName: 'rows' });
  });
});

describe('Sprint 016 CSV input conversion', () => {
  it('handles BOM, CRLF, quoted commas/newlines, nullable blanks, quoted empty strings, and conversions', async () => {
    const values = await createInput(
      'type Row {\n  name: String\n  amount: Number\n  optional: Number?\n  label: String\n}\ninput rows: Row[]',
      'rows.csv',
      '\ufefflabel,optional,name,amount\r\n"",,"North,\nStation",2.5\r\n'
    );
    expect(values.get('rows')).toEqual([{ name: 'North,\nStation', amount: 2.5, optional: null, label: '' }]);
  });

  it('aggregates scalar conversion and row-width failures, and rejects nested CSV shapes', async () => {
    const error = await captureError(createInput(
      'type Row {\n  amount: Number\n  active: Boolean\n}\ninput rows: Row[]',
      'bad.csv',
      'active,amount\nTRUE,nope,extra\n'
    ));
    expect(error.diagnostics?.map(item => item.code)).toEqual(['AMX4003', 'AMX4003', 'AMX4003']);
    expect(error.diagnostics?.map(item => item.dataPath)).toEqual(['record[1]', 'record[1].amount', 'record[1].active']);

    const nested = await captureError(createInput(
      'type Inner {\n  name: String\n}\ntype Outer {\n  inner: Inner\n}\ninput rows: Outer[]',
      'nested.csv',
      'inner\n{}\n'
    ));
    expect(nested.code).toBe('AMX4003');
  });

  it('validates header names, omitted defaults, RFC separators, and quoted empty scalar cells', async () => {
    const defaulted = await createInput(
      'type Row {\n  id: String\n  count: Number = 4\n  maybe?: Number?\n}\ninput rows: Row[]',
      'defaults.csv',
      'id\nA\n'
    );
    expect(defaulted.get('rows')).toEqual([{ id: 'A', count: 4, maybe: null }]);

    const headerError = await captureError(createInput(
      'type Row {\n  id: String\n  count: Number\n}\ninput rows: Row[]',
      'headers.csv',
      'id,id,unknown\nA,A,x\n'
    ));
    expect(headerError.diagnostics?.some(item => item.message.includes('Duplicate CSV header'))).toBe(true);
    expect(headerError.diagnostics?.some(item => item.message.includes('Unknown CSV header'))).toBe(true);
    expect(headerError.diagnostics?.some(item => item.message.includes('missing required field'))).toBe(true);

    const quotedNumber = await captureError(createInput(
      'type Row {\n  count: Number\n}\ninput rows: Row[]',
      'quoted.csv',
      'count\n""\n'
    ));
    expect(quotedNumber.diagnostics?.[0].message).toContain('Quoted empty');

    const bareCarriageReturn = await captureError(createInput(
      'type Row {\n  id: String\n}\ninput rows: Row[]',
      'bare-cr.csv',
      'id\rA\n'
    ));
    expect(bareCarriageReturn.code).toBe('AMX4002');
  });
});