import { evaluateBinaryValues, evaluateBuiltinValues, evaluateUnaryValue } from "../src/runtime/evaluateExpression";
/**
 * Evaluator tests for Sprint 003: Variable Declarations + Basic Arithmetic Expressions.
 *
 * Covers:
 * - Literals (number, string, boolean)
 * - Simple arithmetic (+ - * / % ^)
 * - Operator precedence
 * - Parentheses
 * - Variable references (previous declarations)
 * - Forward references produce undefined error
 * - Undefined identifier produces AMX1004-style error with location
 * - Right-associativity of ^
 * - Unary minus
 *
 * No comparisons, logicals, conditionals, calls, lists, or stdlib tested here.
 */

import { describe, it, expect, beforeEach } from "bun:test";
import { parseStatements } from "../src/parser/parseStatements";
import { evaluateDocument, evaluateDocumentEnvironment } from "../src/runtime/evaluateDocument";
import { OpenAmxDocument } from "../src/ast/types";
import { AmxError } from "../src/diagnostics/errors";
import { Environment } from "../src/runtime/environment";
import { evaluateStatements } from "../src/runtime/evaluateExpression";
import { parseExpression } from "../src/parser/parseExpression";
import { evaluateExpression } from "../src/runtime/evaluateExpression";
import { parseDocumentText } from "../src/parser/parseDocument";
import { checkDocument, checkingActivated } from "../src/typechecker/checkDocument";
import { renderHtml } from "../src/renderer/renderHtml";
import { addToDateTime, createLocalDateTime, dateTimeDifference, isValidDateTime, parseDateTime, subtractFromDateTime } from "../src/runtime/dateTime";

describe("S122 shared operation value adapters", () => {
  it("routes generated values through existing AMX operator semantics", () => {
    expect(evaluateBinaryValues('^', 2, 3)).toBe(8);
    expect(evaluateBinaryValues('+', '2', 3)).toBe(5);
    expect(evaluateBinaryValues('and', 1, 'x')).toBe(true);
    expect(evaluateUnaryValue('not', '')).toBe(true);
    expect(evaluateBuiltinValues('sum', [[1, 2, 3]])).toBe(6);
    expect(evaluateBuiltinValues('trim', ['  AMX  '])).toBe('AMX');
  });
});

describe('S140 shared DateTime arithmetic', () => {
  it('parses offsets and all accepted fractional-second precision exactly', () => {
    const parsed = parseDateTime('2024-02-29T12:30:00.123456789+05:30');
    expect(parsed).toMatchObject({ fraction: '123456789', offsetText: '+05:30', offsetMinutes: 330 });
    expect(parsed?.instantNanoseconds).toBe(parseDateTime('2024-02-29T07:00:00.123456789Z')?.instantNanoseconds);
    expect(isValidDateTime('2023-02-29T12:30:00Z')).toBe(false);
    expect(isValidDateTime('2024-02-29T12:30:60Z')).toBe(false);
    expect(isValidDateTime('2024-02-29T12:30:00.1234567890Z')).toBe(false);
    expect(isValidDateTime('2024-02-29T12:30:00')).toBe(false);
    expect(isValidDateTime('2024-02-29T12:30:00+24:00')).toBe(false);
  });

  it('uses elapsed nanoseconds for smaller-unit differences and preserves fractional values', () => {
    expect(dateTimeDifference(
      '2024-01-01T00:00:00.123456789Z',
      '2024-01-01T00:00:01.123456788Z',
      'seconds'
    )).toBe(0);
    expect(dateTimeDifference(
      '2024-01-01T00:00:00.123456789Z',
      '2024-01-01T00:00:01.123456789Z',
      'seconds'
    )).toBe(1);
    expect(addToDateTime('2024-01-01T00:00:00.123456789-00:00', 24, 'hours'))
      .toBe('2024-01-02T00:00:00.123456789-00:00');
    expect(subtractFromDateTime('2024-01-02T00:00:00.123456789+00:00', -24, 'hours'))
      .toBe('2024-01-03T00:00:00.123456789+00:00');

    const start = '2024-01-01T00:00:00.123456789Z';
    const exactBoundaries = [
      ['years', '2025-01-01T00:00:00.123456789Z'],
      ['months', '2024-02-01T00:00:00.123456789Z'],
      ['days', '2024-01-02T00:00:00.123456789Z'],
      ['hours', '2024-01-01T01:00:00.123456789Z'],
      ['minutes', '2024-01-01T00:01:00.123456789Z'],
      ['seconds', '2024-01-01T00:00:01.123456789Z']
    ] as const;
    for (const [unit, target] of exactBoundaries) {
      expect(dateTimeDifference(start, target, unit)).toBe(1);
      expect(dateTimeDifference(target, start, unit)).toBe(-1);
    }
    expect(dateTimeDifference(start, '2024-01-01T23:59:59.123456789Z', 'days')).toBe(0);
    expect(dateTimeDifference('2024-01-01T23:59:59.123456789Z', start, 'days')).toBe(0);
  });

  it('clamps calendar additions and counts completed anchored anniversaries', () => {
    expect(addToDateTime('2024-01-31T12:30:00.1200+05:30', 1, 'months'))
      .toBe('2024-02-29T12:30:00.1200+05:30');
    expect(addToDateTime('2024-02-29T12:30:00.1200Z', 1, 'years'))
      .toBe('2025-02-28T12:30:00.1200Z');
    expect(dateTimeDifference('2024-01-31T12:30:00Z', '2024-02-28T12:30:00Z', 'months')).toBe(0);
    expect(dateTimeDifference('2024-02-29T12:30:00Z', '2025-02-28T12:30:00Z', 'years')).toBe(1);
    expect(dateTimeDifference('2024-03-31T12:30:00Z', '2024-02-27T12:30:00Z', 'months')).toBe(-1);

    const anchor = '2024-01-02T03:04:05.123456789+05:30';
    const elapsedUnits = [
      ['days', '2024-01-03T03:04:05.123456789+05:30', '2024-01-01T03:04:05.123456789+05:30'],
      ['hours', '2024-01-02T04:04:05.123456789+05:30', '2024-01-02T02:04:05.123456789+05:30'],
      ['minutes', '2024-01-02T03:05:05.123456789+05:30', '2024-01-02T03:03:05.123456789+05:30'],
      ['seconds', '2024-01-02T03:04:06.123456789+05:30', '2024-01-02T03:04:04.123456789+05:30']
    ] as const;
    for (const [unit, added, subtracted] of elapsedUnits) {
      expect(addToDateTime(anchor, 1, unit)).toBe(added);
      expect(subtractFromDateTime(anchor, 1, unit)).toBe(subtracted);
    }
    expect(addToDateTime(anchor, -1, 'days')).toBe(subtractFromDateTime(anchor, 1, 'days'));
    expect(subtractFromDateTime(anchor, -1, 'days')).toBe(addToDateTime(anchor, 1, 'days'));
  });

  it('constructs validated host-local values with an explicit offset', () => {
    const created = createLocalDateTime(29, 2, 2024);
    expect(created).toMatch(/^2024-02-29T00:00:00[+-]\d{2}:\d{2}$/);
    expect(isValidDateTime(created)).toBe(true);
    expect(() => createLocalDateTime(29, 2, 2023)).toThrow(RangeError);
    expect(() => createLocalDateTime(1, 1, 2024, 24)).toThrow(RangeError);
  });
});

describe("Sprint 014 activated checking and records", () => {
  const document = (source: string) => parseDocumentText(`\`\`\`amx\n${source}\n\`\`\``);
  const run = (source: string) => evaluateDocument(document(source), 'case.amx');
  const fixtureDocument = (id: string, source: string) =>
    parseDocumentText(`---\nfixture: ${id}\n---\n\`\`\`amx\n${source}\n\`\`\`\n`);

  it("preserves enum types while evaluating primitive values and implicit numbering", () => {
    const values = run([
      'enum Status = {',
      '  DRAFT,',
      '  ACTIVE,',
      '  CLOSED',
      '}',
      'enum Priority = {',
      '  LOW = 10,',
      '  NORMAL = 20,',
      '  HIGH = 30',
      '}',
      'enum State = {',
      '  OPEN = "open",',
      '  CLOSED = "closed"',
      '}',
      'let first: Status = Status.DRAFT',
      'let second: Status = Status.ACTIVE',
      'let third: Status = Status.CLOSED',
      'let priority: Priority = Priority.HIGH',
      'let state: State = State.OPEN'
    ].join('\n'));
    expect(values).toMatchObject({ first: 1, second: 2, third: 3, priority: 30, state: 'open' });
    expect(typeof values.state).toBe('string');
    expect(typeof values.priority).toBe('number');
  });

  it('uses enum members as their underlying primitive types without losing enum annotations', () => {
    const values = run([
      'enum Status = {',
      '  DRAFT,',
      '  ACTIVE',
      '}',
      'enum State = {',
      '  OPEN = "open",',
      '  CLOSED = "closed"',
      '}',
      'let numericStatus: Number = Status.ACTIVE',
      'let stringState: String = State.OPEN',
      'let typedStatus: Status = Status.ACTIVE',
      'let nextStatus: Status = Status.ACTIVE'
    ].join('\n'));
    expect(values).toMatchObject({
      numericStatus: 2,
      stringState: 'open',
      typedStatus: 2,
      nextStatus: 2
    });
  });

  it('exposes DateTimeUnit with static enum identity and primitive string values', () => {
    const source = [
      'let units: DateTimeUnit[] = [',
      '  DateTimeUnit.years, DateTimeUnit.months, DateTimeUnit.days,',
      '  DateTimeUnit.hours, DateTimeUnit.minutes, DateTimeUnit.seconds',
      ']'
    ].join('\n');
    const input = document(source);
    expect(checkDocument(input, 'date-time-unit.amx').bindingTypes.get('units')).toEqual({
      kind: 'list',
      element: { kind: 'named', name: 'DateTimeUnit' }
    });
    expect(run(source).units).toEqual(['years', 'months', 'days', 'hours', 'minutes', 'seconds']);
  });

  it('registers the DateTime APIs with local construction, signed arithmetic, and exact units', () => {
    const values = run([
      'let current: DateTime = now()',
      'let constructed: DateTime = createDateTime(29, 2, 2024, 12, 30, 0)',
      'let defaulted: DateTime = createDateTime(1, 1, 2024)',
      'let monthEnd: DateTime = addToDateTime("2024-01-31T12:30:00.123456789-00:00", 1, DateTimeUnit.months)',
      'let negativeSubtract: DateTime = subtractFromDateTime("2024-02-01T00:00:00+00:00", -1, DateTimeUnit.days)',
      'let elapsed: Number = dateDiff("2024-01-01T00:00:00.123456789+02:00", "2024-01-01T00:00:01.123456789+02:00", DateTimeUnit.seconds)',
      'let anniversary: Number = dateDiff("2024-01-31T12:00:00+02:00", "2024-02-29T12:00:00Z", DateTimeUnit.months)'
    ].join('\n'));

    const current = parseDateTime(values.current as string);
    expect(current).toBeDefined();
    expect(current?.offsetMinutes).toBe(-new Date().getTimezoneOffset() || 0);
    expect(values.constructed).toMatch(/^2024-02-29T12:30:00[+-]\d{2}:\d{2}$/);
    expect(values.defaulted).toMatch(/^2024-01-01T00:00:00[+-]\d{2}:\d{2}$/);
    expect(values.monthEnd).toBe('2024-02-29T12:30:00.123456789-00:00');
    expect(values.negativeSubtract).toBe('2024-02-02T00:00:00+00:00');
    expect(values.elapsed).toBe(1);
    expect(values.anniversary).toBe(1);

    const expectedLocal = new Date(0);
    expectedLocal.setFullYear(2024, 1, 29);
    expectedLocal.setHours(12, 30, 0, 0);
    expect(parseDateTime(values.constructed as string)?.offsetMinutes)
      .toBe(-expectedLocal.getTimezoneOffset() || 0);
  });

  it('rejects invalid DateTime signatures statically and invalid calendar or integer values at runtime', () => {
    expect(() => run('let value: DateTime = now(1)'))
      .toThrow(expect.objectContaining({ code: 'AMX3004' }));
    expect(() => run('let value: DateTime = createDateTime(1, 1)'))
      .toThrow(expect.objectContaining({ code: 'AMX3004' }));
    expect(() => run('let value: Number = dateDiff("2024-01-01T00:00:00Z", "2024-01-02T00:00:00Z", "days")'))
      .toThrow(expect.objectContaining({ code: 'AMX3002' }));
    expect(() => run('let value: DateTime = addToDateTime("2024-01-01T00:00:00Z", "1", DateTimeUnit.days)'))
      .toThrow(expect.objectContaining({ code: 'AMX3002' }));
    expect(() => run('let value: DateTime = createDateTime(29, 2, 2023)'))
      .toThrow(expect.objectContaining({ code: 'AMX3002' }));
    expect(() => run('let value: DateTime = createDateTime(1.5, 1, 2024)'))
      .toThrow(expect.objectContaining({ code: 'AMX3002' }));
    expect(() => run('let value: DateTime = createDateTime(1, 1, 2024, 0, 60)'))
      .toThrow(expect.objectContaining({ code: 'AMX3002' }));
    expect(() => run('let value: DateTime = createDateTime(1, 1, 2024, 0, 0, 60)'))
      .toThrow(expect.objectContaining({ code: 'AMX3002' }));
    expect(() => run('let value: DateTime = addToDateTime("9999-12-31T00:00:00Z", 1, DateTimeUnit.years)'))
      .toThrow(expect.objectContaining({ code: 'AMX3002' }));
    expect(() => evaluateBuiltinValues('createDateTime', [1, 1, 2024, Number.POSITIVE_INFINITY]))
      .toThrow(expect.objectContaining({ code: 'AMX3002' }));
    expect(() => evaluateBuiltinValues('dateDiff', ['2024-01-01T00:00:00Z', '2024-01-02T00:00:00Z', 'fortnights']))
      .toThrow(expect.objectContaining({ code: 'AMX3002' }));
  });

  it('evaluates Complex arithmetic, promotion, exact comparisons, and principal powers', () => {
    const values = run(`let imaginary: Complex = 5im
let sum = 2 + 3im
let difference = 5im - 2
let product = 2 * 3im
let quotient = 5im / 2
let complexProduct = 2im * 3im
let unaryPlus = +5im
let unaryMinus = -5im
let principalPower = (-1 + 0im) ^ 0.5
let equalMixed = 2 == 2 + 0im
let unequal = 2im != 3im
let exactUnequal = 0im != 0.0000000000000001im`);

    expect(values.imaginary).toMatchObject({ real: 0, imaginary: 5 });
    expect(values.sum).toMatchObject({ real: 2, imaginary: 3 });
    expect(values.difference).toMatchObject({ real: -2, imaginary: 5 });
    expect(values.product).toMatchObject({ real: 0, imaginary: 6 });
    expect(values.quotient).toMatchObject({ real: 0, imaginary: 2.5 });
    expect(values.complexProduct).toMatchObject({ real: -6, imaginary: 0 });
    expect(values.unaryPlus).toMatchObject({ real: 0, imaginary: 5 });
    expect(values.unaryMinus).toMatchObject({ real: 0, imaginary: -5 });
    expect(values.principalPower.imaginary).toBeCloseTo(1);
    expect(values.equalMixed).toBe(true);
    expect(values.unequal).toBe(true);
    expect(values.exactUnequal).toBe(true);
  });

  it('dispatches approved Complex functions and preserves real math overloads', () => {
    const values = run(`let magnitude = abs(3 + 4im)
let reflected = conjugate(3 + 4im)
let angle = arg(-1 + 0im)
let root = sqrt(-4 + 0im)
let exponential = exp(0 + 0im)
let logarithm = log(-1 + 0im)
let sine = sin(0 + 0im)
let cosine = cos(0 + 0im)
let complexExponential = exp(1 + 2im)
let complexSine = sin(1 + 2im)
let complexCosine = cos(1 + 2im)
let realLog = log(100)`);

    expect(values.magnitude).toBe(5);
    expect(values.reflected).toMatchObject({ real: 3, imaginary: -4 });
    expect(values.angle).toBe(Math.PI);
    expect(values.root).toMatchObject({ real: 0, imaginary: 2 });
    expect(values.exponential).toMatchObject({ real: 1, imaginary: 0 });
    expect(values.logarithm).toMatchObject({ real: 0, imaginary: expect.closeTo(Math.PI / Math.LN10) });
    expect(values.sine).toMatchObject({ real: 0, imaginary: 0 });
    expect(values.cosine).toMatchObject({ real: 1, imaginary: 0 });
    expect(values.complexExponential.real).toBeCloseTo(Math.exp(1) * Math.cos(2));
    expect(values.complexExponential.imaginary).toBeCloseTo(Math.exp(1) * Math.sin(2));
    expect(values.complexSine.real).toBeCloseTo(Math.sin(1) * Math.cosh(2));
    expect(values.complexSine.imaginary).toBeCloseTo(Math.cos(1) * Math.sinh(2));
    expect(values.complexCosine.real).toBeCloseTo(Math.cos(1) * Math.cosh(2));
    expect(values.complexCosine.imaginary).toBeCloseTo(-Math.sin(1) * Math.sinh(2));
    expect(values.realLog).toBe(2);
  });

  it('renders Complex report-table cells with canonical text', () => {
    const report = fixtureDocument('complex-report', `type Row {
  value: Complex
}
let rows: Row[] = [Row { value = 2 - 3im }]
table complexRows = table(rows) {
  title: "Complex values"
  column value as "Value"
}
show complexRows`);
    expect(renderHtml(report, 'complex-report.amx')).toContain('2-3im');
  });

  it('does not implicitly interpolate Complex values as strings', () => {
    expect(() => run('let text = "value ${5im}"')).toThrow(AmxError);
  });

  it('rejects Complex domains with source-located standard math diagnostics', () => {
    for (const [source, column] of [
      ['let value = 1im / 0', 17],
      ['let value = 0im ^ -1', 17],
      ['let value = arg(0im)', 17],
      ['let value = log(0im)', 13]
    ]) {
      expect(() => run(source)).toThrow(expect.objectContaining({
        code: 'AMXSL001',
        line: 2,
        column
      }));
    }
    expect(() => run('let value = exp(1000 + 0im)')).toThrow(expect.objectContaining({
      code: 'AMXSL002',
      line: 2,
      column: 13
    }));
  });

  it("rejects EN-I01 through EN-I07 with the approved diagnostics and fixture locations", () => {
    const cases: Array<{ id: string; source: string; code: string; message: string; line: number; column: number }> = [
      { id: 'EN-I01', source: 'enum Empty = {\n}', code: 'AMX3015', message: 'Enums need at least one value', line: 6, column: 1 },
      { id: 'EN-I02', source: 'enum Status = {\n  ACTIVE = 1,\n  ACTIVE = 2\n}', code: 'AMX3016', message: 'Enum members names have to be unique', line: 7, column: 3 },
      { id: 'EN-I03', source: 'enum Priority = {\n  NORMAL = 20,\n  HIGH = 20\n}', code: 'AMX3017', message: 'All enum members must have unique values', line: 7, column: 10 },
      { id: 'EN-I04', source: 'enum State = {\n  OPEN = "open",\n  CLOSED = 2\n}', code: 'AMX3018', message: 'Enum members should all have the same value types, all Number or String', line: 7, column: 12 },
      { id: 'EN-I05', source: 'enum Priority = {\n  LOW,\n  HIGH = 10\n}', code: 'AMX3019', message: 'All members should have explicitly assigned values', line: 6, column: 3 },
      { id: 'EN-I06', source: 'enum Priority = {\n  LOW = 1,\n  HIGH = 1 + 1\n}', code: 'AMX3020', message: 'Only constant values can be assigned to enum members', line: 7, column: 10 },
    ];
    for (const fixture of cases) {
      try {
        evaluateDocument(fixtureDocument(fixture.id, fixture.source), `${fixture.id}.amx`);
        throw new Error(`Expected ${fixture.code} for ${fixture.id}`);
      } catch (error) {
        expect(error).toBeInstanceOf(AmxError);
        expect(error).toMatchObject({
          code: fixture.code,
          message: fixture.message,
          file: `${fixture.id}.amx`,
          line: fixture.line,
          column: fixture.column
        });
      }
    }
    try {
      evaluateDocument(fixtureDocument('EN-I07', 'enum Status = {\n  = 1\n}'), 'EN-I07.amx');
      throw new Error('Expected AMX3006 for EN-I07');
    } catch (error) {
      expect(error).toBeInstanceOf(AmxError);
      expect(error).toMatchObject({ code: 'AMX3006', line: 6, column: 3 });
    }
  });

  it("rejects duplicate string enum values", () => {
    expect(() => evaluateDocument(fixtureDocument('EN-I03-STRING', 'enum State = {\n  OPEN = "same",\n  CLOSED = "same"\n}'), 'EN-I03-STRING.amx')).toThrow(
      expect.objectContaining({
        code: 'AMX3017',
        message: 'All enum members must have unique values',
        line: 7,
        column: 12
      })
    );
  });

  it("rejects EN-I08 forward enum references at the receiver and preserves source order", () => {
    expect(() => evaluateDocument(fixtureDocument('EN-I08', 'let active: Number = Status.ACTIVE\nenum Status = {\n  ACTIVE\n}'), 'EN-I08.amx')).toThrow(
      expect.objectContaining({ code: 'AMX3001', file: 'EN-I08.amx', line: 5, column: 22 })
    );
  });

  it("materializes defaults, nullable omissions and nested records in declaration order with fresh copies", () => {
    const values = run(`type Inner {\n  name: String\n}\ntype Outer {\n  id: Number\n  inner: Inner = Inner { name = "A" }\n  tags: String[] = []\n  note?: String?\n}\nlet first: Outer = Outer { id = 1 }\nlet second: Outer = Outer { id = 2, note = null }\nlet name: String = first.inner.name`);
    expect(values).toMatchObject({ first: { id: 1, inner: { name: 'A' }, tags: [], note: null }, second: { id: 2, note: null }, name: 'A' });
    expect(Object.keys(values.first as object)).toEqual(['id', 'inner', 'tags', 'note']);
    expect((values.first as any).tags).not.toBe((values.second as any).tags);
    expect((values.first as any).inner).not.toBe((values.second as any).inner);
  });

  it("implements RI-V01 through RI-V03 with transitive, ordered effective fields and complete overrides", () => {
    const transitive = run([
      'type Identifier {',
      '  id: String',
      '}',
      'type Asset extends Identifier {',
      '  tag: String',
      '}',
      'type Pump extends Asset {',
      '  duty: Number',
      '}',
      'let pump: Pump = Pump { id = "P-1", tag = "feed", duty = 4 }'
    ].join('\n'));
    expect(transitive.pump).toEqual({ id: 'P-1', tag: 'feed', duty: 4 });
    expect(Object.keys(transitive.pump as object)).toEqual(['id', 'tag', 'duty']);

    const multipleParents = run([
      'type Identifier {',
      '  id: String',
      '}',
      'type Named {',
      '  id: String',
      '  name: String',
      '}',
      'type Asset extends Identifier, Named {',
      '  override id: String',
      '}',
      'let asset: Asset = Asset { id = "A-1", name = "Pump" }'
    ].join('\n'));
    expect(multipleParents.asset).toEqual({ id: 'A-1', name: 'Pump' });
    expect(Object.keys(multipleParents.asset as object)).toEqual(['id', 'name']);

    const replacedContract = run([
      'type Identifier {',
      '  id?: String = "unset"',
      '}',
      'type Asset extends Identifier {',
      '  override id: Number',
      '  tag?: String = "general"',
      '}',
      'let asset: Asset = Asset { id = 42 }'
    ].join('\n'));
    expect(replacedContract.asset).toEqual({ id: 42, tag: 'general' });
    expect(() => run('type Identifier {\n  id?: String = "unset"\n}\ntype Asset extends Identifier {\n  override id: Number\n}\nlet asset: Asset = Asset { }')).toThrow(
      expect.objectContaining({ code: 'AMX3002' })
    );
  });

  it("keeps the approved effective-field order across multiple parents and child-only fields", () => {
    const values = run([
      'type Left {',
      '  first: String',
      '  shared: String',
      '}',
      'type Right {',
      '  second: Number',
      '  shared: String',
      '}',
      'type Child extends Left, Right {',
      '  override shared: Number',
      '  last: Boolean',
      '}',
      'let child: Child = Child { last = true, second = 2, shared = 1, first = "a" }'
    ].join('\n'));
    expect(Object.keys(values.child as object)).toEqual(['first', 'shared', 'second', 'last']);
    expect(values.child).toEqual({ first: 'a', shared: 1, second: 2, last: true });
  });

  it("rejects RI-I04 through RI-I06, RI-I08, and RI-I09 at the fixture source locations", () => {
    const cases: Array<{ id: string; source: string; code: string; line: number; column: number }> = [
      { id: 'RI-I04', source: 'type Asset extends Missing {\n  id: String\n}', code: 'AMX3001', line: 5, column: 20 },
      { id: 'RI-I05', source: 'type Asset extends Identifier {\n  tag: String\n}\ntype Identifier {\n  id: String\n}', code: 'AMX3001', line: 5, column: 20 },
      { id: 'RI-I06', source: 'let count: Number = 1\ntype Asset extends count {\n  id: String\n}', code: 'AMX3001', line: 6, column: 20 },
      {
        id: 'RI-I08',
        source: 'type Identifier {\n  id: String\n}\ntype Asset extends Identifier {\n  tag: String\n}\nlet asset: Asset = Asset { id = "A-1", tag = "pump" }\nlet identifier: Identifier = asset',
        code: 'AMX3002', line: 12, column: 30
      },
      {
        id: 'RI-I09',
        source: 'type Identifier {\n  id: String\n}\ntype Asset extends Identifier {\n  duty: Number\n}\nlet asset: Asset = Asset { duty = 2 }',
        code: 'AMX3002', line: 11, column: 20
      }
    ];
    for (const fixture of cases) {
      try {
        evaluateDocument(fixtureDocument(fixture.id, fixture.source), `${fixture.id}.amx`);
        throw new Error(`Expected ${fixture.code} for ${fixture.id}`);
      } catch (error) {
        expect(error).toBeInstanceOf(AmxError);
        expect(error).toMatchObject({
          code: fixture.code,
          file: `${fixture.id}.amx`,
          line: fixture.line,
          column: fixture.column
        });
      }
    }
  });

  it("reports approved RI-I01, RI-I02, RI-I03, and RI-I07 diagnostics at fixture locations", () => {
    const cases: Array<{
      id: string;
      source: string;
      code: string;
      message: string;
      line: number;
      column: number;
      declarationSource?: { line: number; column: number };
    }> = [
      {
        id: 'RI-I01',
        source: 'type Left {\n  id: String\n}\ntype Right {\n  id: String\n}\ntype Asset extends Left, Right {\n}',
        code: 'AMX3011',
        message: "Parent Left and Parent Right have the same property: 'id'",
        line: 9,
        column: 3,
        declarationSource: { line: 6, column: 3 }
      },
      {
        id: 'RI-I02',
        source: 'type Identifier {\n  id: String\n}\ntype Asset extends Identifier {\n  id: Number\n}',
        code: 'AMX3012',
        message: 'This type declared \'id\' which is also declared by "Identifier", use the override keyword to declare this property.',
        line: 9,
        column: 3,
        declarationSource: { line: 6, column: 3 }
      },
      {
        id: 'RI-I03',
        source: 'type Identifier {\n  id: String\n}\ntype Asset extends Identifier {\n  override tag: String\n}',
        code: 'AMX3013',
        message: 'No inherited type includes "tag", override is not necessary',
        line: 9,
        column: 12
      },
      {
        id: 'RI-I07',
        source: 'type First extends Second {\n  first: String\n}\ntype Second extends First {\n  second: String\n}',
        code: 'AMX3014',
        message: 'The inherited type causes a circular dependency',
        line: 8,
        column: 21,
        declarationSource: { line: 5, column: 6 }
      }
    ];
    for (const fixture of cases) {
      try {
        evaluateDocument(fixtureDocument(fixture.id, fixture.source), `${fixture.id}.amx`);
        throw new Error(`Expected ${fixture.code} for ${fixture.id}`);
      } catch (error) {
        expect(error).toBeInstanceOf(AmxError);
        expect(error).toMatchObject({
          code: fixture.code,
          message: fixture.message,
          file: `${fixture.id}.amx`,
          line: fixture.line,
          column: fixture.column,
          ...(fixture.declarationSource ? { declarationSource: fixture.declarationSource } : {})
        });
      }
    }
  });

  it("evaluates canonical nested multiline record constructors without changing field values", () => {
    const values = run([
      'type Point {',
      '  x: Number',
      '  y: Number',
      '}',
      'type Shape {',
      '  origin: Point',
      '  values: Number[]',
      '}',
      'let shape: Shape = Shape {',
      '  origin = Point {',
      '    x = (1 + 2),',
      '    y = 4,',
      '  },',
      '  values = [1, (2 + 3), 6],',
      '}'
    ].join('\n'));
    expect(values.shape).toEqual({ origin: { x: 3, y: 4 }, values: [1, 5, 6] });
  });

  it("narrows a nullable record only within the checked if branch", () => {
    expect(run('type Item {\n  price: Number = -2\n}\nlet item: Item? = Item { }\nlet price: Number = if item != null then item.price else 0').price).toBe(-2);
    expect(run('type Item {\n  price: Number\n}\nlet item: Item? = null\nlet price: Number = if item == null then 0 else item.price').price).toBe(0);
    expect(() => run('type Item {\n  price: Number\n}\nlet item: Item? = null\nlet price = item.price')).toThrow(AmxError);
  });

  it("checks operators, conditions, loops, match, standard library, bindings and DateTime", () => {
    expect(run(`let now: DateTime = "2024-02-29T12:30:00.123Z"\nlet dates: DateTime?[] = [now, null]\nlet numbers: Number[] = [1 to 3]\nlet total: Number = sum(numbers)\nlet doubled: Number[] = for item in numbers {\n  return item * 2\n}\nfor number in doubled {\n  total += number\n}\nlet answer: Number = if total > 3 and not false then match total {\n  case 18 => round(total / 2)\n  default => 0\n} else 0\nlet same: Boolean = now == "2024-02-29T12:30:00.123Z"`).answer).toBe(9);
  });

  it("rejects each static category before evaluation, with source and file", () => {
    const cases: [string, string][] = [
      ['let value: Number = unknown', 'AMX3001'],
      ['let value = null', 'AMX3002'],
      ['let value = [null]', 'AMX3003'],
      ['let value: Number = "bad"', 'AMX3002'],
      ['let value: Number = if 1 then 2 else 3', 'AMX3002'],
      ['let value: Number = 1 + true', 'AMX3007'],
      ['let value: Boolean = [1] == [1]', 'AMX3003'],
      ['let value: Number = mystery(1)', 'AMX3004'],
      ['let value: Number = round(1, true)', 'AMX3002'],
      ['let value: Number[] = [1, "x"]', 'AMX3002'],
      ['let value: Number = match 1 {\n case "1" => 1\n default => 2\n}', 'AMX3002'],
      ['let value: Number = match 1 {\n case 1 => "wrong"\n default => 2\n}', 'AMX3002'],
      ['let value: Number[] = for item in 1 {\n return item\n}', 'AMX3003'],
      ['let value: DateTime = "2023-02-29T12:00:00Z"', 'AMX3002'],
      ['type A {\n  id: Number\n}\nlet a: A = A { id = 1, id = 2 }', 'AMX3005'],
      ['type A {\n  id: Number\n}\nlet a: A = A { extra = 1 }', 'AMX3001'],
      ['type A {\n  id: Number\n}\nlet a: A = A { }', 'AMX3002'],
      ['type A {\n  id: Number\n}\nlet a: A = A { id = 1 }\nlet b = a.missing', 'AMX3001'],
      ['type A {\n  id?: Number\n}', 'AMX3005'],
      ['type A {\n  id: Number = unknown\n}', 'AMX3005'],
      ['type A {\n  id: A\n}', 'AMX3001'],
      ['let value: Number = 1\nvalue = "wrong"', 'AMX3002']
    ];
    for (const [source, code] of cases) {
      try {
        run(source);
        throw new Error(`Expected ${code}: ${source}`);
      } catch (error) {
        expect(error).toBeInstanceOf(AmxError);
        expect((error as AmxError).code).toBe(code);
        expect((error as AmxError).file).toBe('case.amx');
        expect((error as AmxError).line).toBeGreaterThan(0);
      }
    }
  });

  it("checks all blocks before evaluation, including inferred and previously unchecked expressions", () => {
    const invalid = parseDocumentText('```amx\nlet values = min([])\n```\n```amx\nlet bad: Number = "x"\n```');
    expect(() => checkDocument(invalid, 'case.amx')).toThrow(AmxError);
    expect(() => evaluateDocument(invalid, 'case.amx')).toThrow(AmxError);
    expect(() => renderHtml(invalid)).toThrow(AmxError);
    const inferred = document('let count = 3\nlet next = count + 1');
    expect(checkingActivated(inferred)).toBe(true);
    expect(evaluateDocument(inferred)).toMatchObject({ count: 3, next: 4 });
    const previouslyUnchecked = document('let count = "three" + 1');
    expect(() => evaluateDocument(previouslyUnchecked, 'untyped.amx')).toThrow(expect.objectContaining({
      code: 'AMX3007', file: 'untyped.amx'
    }));
  });

  it("evaluates checked double-quoted AMX expressions and keeps single quotes literal", () => {
    const values = run([
      'let name: String = "Pump"',
      'let count: Number = 1 + 2',
      'let ratio: Number = 2.5',
      'let active: Boolean = false',
      'let missing: String? = null',
      'let message: String = "Answer: ${count}; ${ratio}; ${name}; ${active}; ${missing}; ${null}"',
      'let nested: String = "${"${1 + 2}"}"',
      "let literal: String = '${missing}'",
      'let matchLabel: String = match 1 {',
      '  case 1 => "value=${if true then "brace }" else "other"}"',
      '  default => "none"',
      '}',
      'let loopLabels: String[] = for item in [1] {',
      '  return "value=${if item == 1 then "brace }" else "other"}"',
      '}',
      'fn label(value: Number): String = "N=${value}"',
      'let fromFunction: String = label(4)'
    ].join('\n'));

    expect(values.message).toBe('Answer: 3; 2.5; Pump; false; null; null');
    expect(values.nested).toBe('3');
    expect(values.literal).toBe('${missing}');
    expect(values.matchLabel).toBe('value=brace }');
    expect(values.loopLabels).toEqual(['value=brace }']);
    expect(values.fromFunction).toBe('N=4');
  });

  it("rejects unknown or invalid interpolation expressions before evaluation", () => {
    expect(() => run('let text = "${unknown}"')).toThrow(expect.objectContaining({ code: 'AMX3001' }));
    expect(() => run('let text = "${1 + true}"')).toThrow(expect.objectContaining({ code: 'AMX3007' }));
    expect(() => run('let values: Number[] = [1]\nlet text = "${values}"'))
      .toThrow(expect.objectContaining({ code: 'AMX3007', file: 'case.amx' }));
    expect(() => run('type Item {\n  value: Number\n}\nlet item = Item { value = 1 }\nlet text = "${item}"'))
      .toThrow(expect.objectContaining({ code: 'AMX3007' }));
  });
});

describe("Sprint 016 logical input checking", () => {
  const check = (source: string) => checkDocument(parseDocumentText(`\`\`\`amx\n${source}\n\`\`\``), 'inputs.amx');

  it("makes inputs typed, immutable, and source-order constrained", () => {
    expect(() => check('let value: Number = 1\ninput later: Number')).toThrow(AmxError);
    expect(() => check('input value: Number\nlet value: Number = 1')).toThrow(/conflicts with an input/);
    expect(() => check('input value: Number\nvalue = 2')).toThrow(/immutable input/);
    expect(() => check('input value: Number\nimport { other } from "./other.amx"')).toThrow(/Import declarations must precede/);
    expect(() => check('input value: Number\ninput value: Number')).toThrow(/collides with another declaration/);
    expect(() => check('input value: Number\nlet result: Number = value')).not.toThrow();
  });

  it("validates typed computed bindings through direct document evaluation", () => {
    const document = parseDocumentText('```amx\nlet value: Number = 1 / 0\n```');
    expect(() => evaluateDocument(document, 'computed.amx')).toThrow(AmxError);
    try {
      evaluateDocument(document, 'computed.amx');
    } catch (error) {
      expect((error as AmxError).code).toBe('AMX4003');
    }
  });
});

describe("Sprint 021 visualization checking", () => {
  const document = (source: string) => parseDocumentText(`\`\`\`amx\n${source}\n\`\`\``);

  it("activates checking and accepts a typed record table shown after its declaration", () => {
    const doc = document(`type Asset {\n  id: String\n  score: Number?\n}\nlet assets: Asset[] = []\ntable register = table(assets) {\n  title: "Register"\n  column id as "Asset"\n  column score as "Score"\n}\nshow register`);
    expect(checkingActivated(doc)).toBe(true);
    expect(() => checkDocument(doc, 'visualization.amx')).not.toThrow();
  });

  it("typechecks and selects a direct record constructor in a match arm", () => {
    const values = evaluateDocument(document(`type Asset {\n  id: String\n}\nlet selected: Asset = match 1 {\n  case 1 => Asset { id = "first" }\n  case 1 => Asset { id = "second" }\n  default => Asset { id = "fallback" }\n}`), 'match-constructor.amx');
    expect(values.selected).toEqual({ id: 'first' });
  });

  it("captures ordered immutable show snapshots without changing plain-object bindings", () => {
    const doc = parseDocumentText(`\`\`\`amx\ntype Asset {\n  id: String\n}\nlet assets: Asset[] = [Asset { id = "A" }]\ntable register = table(assets) {\n  title: "Register"\n  column id as "Asset"\n}\n\`\`\`\nBefore first show\n\`\`\`amx\nshow register\n\`\`\`\nBetween shows\n\`\`\`amx\nassets = []\n\`\`\`\nAfter mutation\n\`\`\`amx\nshow register\n\`\`\``);
    const environment = evaluateDocumentEnvironment(doc, 'snapshot.amx');
    expect(environment.viewEmissions.map(emission => [emission.kind, emission.documentNodeIndex, emission.statementIndex])).toEqual([['table', 2, 0], ['table', 6, 0]]);
    expect(environment.viewEmissions.map(emission => emission.data)).toEqual([[{ id: 'A' }], []]);
    expect(Object.isFrozen(environment.viewEmissions[0].data)).toBe(true);
    expect(Object.isFrozen(environment.viewEmissions[0].data[0])).toBe(true);
    expect(evaluateDocument(doc, 'snapshot.amx')).toEqual({ assets: [] });
  });

  it("reports scalar chart label/value length mismatches at the labels option", () => {
    const doc = document(`let values: Number[] = [1, 2]\nlet labels: String[] = ["one"]\nchart amounts = bar(values) {\n  title: "Amounts"\n  description: "By label"\n  series "Amount"\n  labels: labels\n}\nshow amounts`);
    try {
      evaluateDocumentEnvironment(doc, 'chart-length.amx');
      throw new Error('Expected chart length validation to fail');
    } catch (error) {
      expect(error).toBeInstanceOf(AmxError);
      expect(error).toMatchObject({ code: 'AMX4003', file: 'chart-length.amx', line: 8, column: 3 });
      expect((error as Error).message).toContain('2 values but 1 labels');
    }
  });

  it("emits a typed scalar chart snapshot with its labels in statement order", () => {
    const doc = document(`let values: Number[] = [1, 2]\nlet labels: String[] = ["one", "two"]\nchart amounts = column(values) {\n  title: "Amounts"\n  description: "By label"\n  series "Value"\n  labels: labels\n}\nshow amounts`);
    const emission = evaluateDocumentEnvironment(doc, 'chart.amx').viewEmissions[0];
    expect(emission).toMatchObject({
      kind: 'chart', name: 'amounts', data: [1, 2], labels: ['one', 'two'], documentNodeIndex: 0, statementIndex: 3
    });
    expect(Object.isFrozen(emission.labels)).toBe(true);
  });

  it("resolves showTable once per emission and snapshots reassigned bindings independently", () => {
    const source = `let values: Number[] = [1, 2]\nlet enabled: Boolean = true\nlet threshold: Number = 10\nchart omitted = column(values) {\n  title: "Omitted"\n  description: "Default"\n  series "Value"\n}\nchart dynamic = column(values) {\n  title: "Dynamic"\n  description: "Current binding"\n  showTable threshold >= 10 and enabled\n  series "Value"\n}\nshow omitted\nshow dynamic\nenabled = false\nshow dynamic`;
    const emissions = evaluateDocumentEnvironment(document(source), 'show-table-snapshot.amx').viewEmissions;
    expect(emissions.map(emission => emission.kind === 'chart' ? emission.showTable : undefined)).toEqual([false, true, false]);
    expect(emissions.map(emission => emission.data)).toEqual([[1, 2], [1, 2], [1, 2]]);
    for (const emission of emissions) expect(Object.isFrozen(emission)).toBe(true);
  });

  it("emits literal showTable values for bar, column, line, and scatter charts", () => {
    const source = `let values: Number[] = [1]\ntype Point {\n  x: Number\n  y: Number\n}\nlet points: Point[] = [Point { x = 1, y = 2 }]\nchart bars = bar(values) {\n  title: "Bar"\n  description: "False"\n  showTable false\n  series "Value"\n}\nchart columns = column(values) {\n  title: "Column"\n  description: "True"\n  showTable true\n  series "Value"\n}\nchart lines = line(values) {\n  title: "Line"\n  description: "False"\n  showTable false\n  series "Value"\n}\nchart pointsChart = scatter(points) {\n  title: "Scatter"\n  description: "True"\n  showTable true\n  x: x\n  y: y\n}\nshow bars\nshow columns\nshow lines\nshow pointsChart`;
    const emissions = evaluateDocumentEnvironment(document(source), 'show-table-kinds.amx').viewEmissions;
    expect(emissions.map(emission => emission.kind === 'chart' ? emission.showTable : undefined)).toEqual([
      false, true, false, true
    ]);
  });

  it("checks showTable with exact Boolean typing and ordinary diagnostics", () => {
    const valid = `let values: Number[] = []\nlet enabled: Boolean = true\nlet threshold: Number = 10\nchart view = column(values) {\n  title: "Values"\n  description: "Typed option"\n  showTable threshold >= 10 and enabled\n  series "Value"\n}`;
    expect(() => checkDocument(document(valid), 'show-table-valid.amx')).not.toThrow();

    const invalid: Array<[string, string, string, number, number]> = [
      ['showTable 1', 'AMX3002', 'Expected Boolean, got Number', 6, 13],
      ['showTable "yes"', 'AMX3002', 'Expected Boolean, got String', 6, 13],
      ['showTable missing', 'AMX3001', "Unknown identifier 'missing'", 6, 13]
    ];
    invalid.push(['showTable [true]', 'AMX3002', 'Expected Boolean, got Boolean[]', 6, 13]);
    for (const [option, code, message, line, column] of invalid) {
      const source = `let values: Number[] = []\nchart invalid = column(values) {\n  title: "Values"\n  description: "Invalid"\n  ${option}\n  series "Value"\n}`;
      expect(() => checkDocument(document(source), 'show-table-invalid.amx')).toThrow(
        expect.objectContaining({ code, message, line, column })
      );
    }

    const nullable = `let values: Number[] = []\nlet maybe: Boolean? = null\nchart invalid = column(values) {\n  title: "Values"\n  description: "Nullable"\n  showTable maybe\n  series "Value"\n}`;
    expect(() => checkDocument(document(nullable), 'show-table-nullable.amx')).toThrow(
      expect.objectContaining({ code: 'AMX3002', message: 'Expected Boolean, got Boolean?', line: 7, column: 13 })
    );

    const record = `type Item {\n  id: String\n}\nlet item: Item = Item { id = "A" }\nlet values: Number[] = []\nchart invalid = column(values) {\n  title: "Values"\n  description: "Record"\n  showTable item\n  series "Value"\n}`;
    expect(() => checkDocument(document(record), 'show-table-record.amx')).toThrow(
      expect.objectContaining({ code: 'AMX3002', message: 'Expected Boolean, got Item', line: 10, column: 13 })
    );

    const call = `fn positive(value: Number): Boolean = value >= 0\nlet values: Number[] = []\nchart validCall = column(values) {\n  title: "Values"\n  description: "Valid call"\n  showTable positive(1)\n  series "Value"\n}`;
    expect(() => checkDocument(document(call), 'show-table-call.amx')).not.toThrow();
    const invalidCall = call.replace('positive(1)', 'positive("one")');
    expect(() => checkDocument(document(invalidCall), 'show-table-call-invalid.amx')).toThrow(
      expect.objectContaining({ code: 'AMX3002', message: 'Expected Number, got String', line: 7, column: 22 })
    );
    const invalidOperator = call.replace('positive(1)', '1 and true');
    expect(() => checkDocument(document(invalidOperator), 'show-table-operator-invalid.amx')).toThrow(
      expect.objectContaining({ code: 'AMX3007', message: 'Expected Boolean, got Number', line: 7, column: 13 })
    );

    const dimension = `dimension Length\nunit meter: Length\nlet values: Number[] = []\nchart invalid = column(values) {\n  title: "Values"\n  description: "Invalid"\n  showTable 1 meter\n  series "Value"\n}`;
    expect(() => checkDocument(document(dimension), 'show-table-measurement.amx')).toThrow(
      expect.objectContaining({
        code: 'AMX3002',
        message: 'Expected Boolean, got Measurement<["show-table-measurement.amx","Length"]^1>',
        line: 8,
        column: 13
      })
    );

    const duplicate = `let values: Number[] = []\nchart duplicate = column(values) {\n  title: "Values"\n  description: "Duplicate"\n  showTable true\n  showTable false\n  series "Value"\n}`;
    expect(() => checkDocument(document(duplicate), 'show-table-duplicate.amx')).toThrow(
      expect.objectContaining({ code: 'AMX3005', message: "Repeated 'showTable' option", line: 7, column: 3 })
    );

    const table = `type Item {\n  id: String\n}\nlet items: Item[] = []\ntable register = table(items) {\n  title: "Register"\n  showTable true\n  column id as "ID"\n}`;
    expect(() => checkDocument(document(table), 'show-table-table.amx')).toThrow(
      expect.objectContaining({ code: 'AMX3003', message: 'Option is not valid for a table', line: 8, column: 3 })
    );
  });

  it("accepts the contracted typed table and chart data shapes", () => {
    const doc = document(`type Point {\n  id: String\n  x: Number?\n  y: Number?\n  score: Number?\n  at: DateTime\n  group: String\n}\nlet points: Point[] = []\nlet values: Number[] = [1, 2]\nlet labels: String[] = ["one", "two"]\ntable register = table(points) {\n  title: "Register"\n  column id as "Point"\n  column score as "Score"\n}\nchart bars = bar(points) {\n  title: "Bars"\n  description: "Grouped values"\n  category: id\n  series score as "Score"\n}\nchart columns = column(values) {\n  title: "Columns"\n  description: "Scalar values"\n  series "Value"\n  labels: labels\n}\nchart linePoints = line(points) {\n  title: "Line"\n  description: "Time series"\n  x: at\n  series score as "Score"\n}\nchart lineValues = line(values) {\n  title: "Line values"\n  description: "Indexed values"\n  series "Value"\n}\nchart scatterPoints = scatter(points) {\n  title: "Scatter"\n  description: "Grouped points"\n  x: x\n  y: y\n  group: group\n}`);
    expect(() => checkDocument(doc, 'chart-shapes.amx')).not.toThrow();
  });

  it("rejects invalid visualization shapes, options, fields, and source order", () => {
    const invalid: [string, string][] = [
      ['let assets: Number[] = []\ntable view = table(assets) {\n  title: "T"\n  column id as "ID"\n}', 'AMX3002'],
      ['type Asset {\n  tags: String[]\n}\nlet assets: Asset[] = []\ntable view = table(assets) {\n  title: "T"\n  column tags as "Tags"\n}', 'AMX3002'],
      ['let assets: Number[] = []\ntable view = table(assets) {\n  title: "T"\n  column id as "ID"\n}', 'AMX3002'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\ntable view = table(assets) {\n  title: "T"\n  column missing as "Missing"\n}', 'AMX3001'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\ntable view = table(assets) {\n  title: "T"\n  column id as "ID"\n  column id as "Again"\n}', 'AMX3005'],
      ['table view = table(missing) {\n  title: "T"\n  column id as "ID"\n}', 'AMX3001'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\ntable view = table(assets) {\n  title: "T"\n  title: "Again"\n  column id as "ID"\n}', 'AMX3005'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\ntable view = table(assets) {\n  column id as "ID"\n}', 'AMX3003'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\ntable view = table(assets) {\n  title: "T"\n  column id as "ID"\n}\nview = assets', 'AMX3005'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\nchart view = bar(assets) {\n  title: "B"\n  description: "D"\n  category: id\n  category: id\n  series id as "ID"\n}', 'AMX3005'],
      ['let values: Number[] = []\nchart view = line(values) {\n  title: "L"\n  series "V"\n}', 'AMX3003'],
      ['type Asset {\n  name: String\n  score: Number\n}\nlet assets: Asset[] = []\nchart view = bar(assets) {\n  title: "B"\n  description: "D"\n  category: name\n  series name as "Name"\n}', 'AMX3002'],
      ['let values: Number[] = []\nchart view = scatter(values) {\n  title: "S"\n  description: "D"\n  x: x\n  y: y\n}', 'AMX3002'],
      ['let values: Number[] = []\nlet labels: Number[] = []\nchart view = line(values) {\n  title: "L"\n  description: "D"\n  series "V"\n  labels: labels\n}', 'AMX3002'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\ntable same = table(assets) {\n  title: "T"\n  column id as "ID"\n}\nlet same: Number = 1', 'AMX3005'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\ntable sum = table(assets) {\n  title: "T"\n  column id as "ID"\n}', 'AMX3005'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\ntable Number = table(assets) {\n  title: "T"\n  column id as "ID"\n}', 'AMX3005'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\nexport table view = table(assets) {\n  title: "T"\n  column id as "ID"\n}', 'AMX3005'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\nfor item in [1] {\n  table view = table(assets) {\n    title: "T"\n    column id as "ID"\n  }\n}', 'AMX3005'],
      ['type Asset {\n  id: String\n}\nlet assets: Asset[] = []\ntable view = table(assets) {\n  title: "T"\n  column id as "ID"\n}\nfor item in [1] {\n  show view\n}', 'AMX3005'],
      ['show later\ntable later = table(assets) {\n  title: "T"\n  column id as "ID"\n}', 'AMX3001'],
      ['let assets: Number[] = []\ntable later = table(assets) {\n  title: "T"\n  column id as "ID"\n}', 'AMX3002'],
      ['let values: Number[] = []\nchart view = line(values) {\n  title: "L"\n  description: "D"\n  category: values\n  series "V"\n}', 'AMX3003']
    ];
    for (const [source, code] of invalid) {
      expect(() => checkDocument(document(source), 'invalid-view.amx')).toThrow(expect.objectContaining({ code }));
    }
  });
});

describe("evaluator - match expressions", () => {
  const run = (text: string, env = new Environment()) => evaluateExpression(parseExpression(text), env);

  it("selects number, negative, decimal, string, and boolean cases without coercion", () => {
    for (const [value, pattern] of [['2', '2'], ['-2', '-2'], ['2.5', '2.5'], ['"a"', '"a"'], ['true', 'true'], ['false', 'false']]) {
      expect(run(`match ${value} {\ncase ${pattern} => 7\ndefault => 0\n}`)).toBe(7);
    }
    expect(run('match 1 {\ncase "1" => 9\ncase true => 8\ndefault => 3\n}')).toBe(3);
    expect(run('match true {\ncase 1 => 9\ndefault => 3\n}')).toBe(3);
  });

  it("uses first matching case even when default appears first or between cases", () => {
    expect(run('match 2 {\ndefault => 0\ncase 2 => 4\ncase 2 => 5\n}')).toBe(4);
    expect(run('match 2 {\ncase 1 => 1\ndefault => 0\ncase 2 => 6\n}')).toBe(6);
    expect(run('match 2 {\ncase 1 => 1\ndefault => 9\n}')).toBe(9);
    expect(run('match 2 {\ndefault => 8\n}')).toBe(8);
  });

  it("evaluates the scrutinee once and only the selected branch", () => {
    const env = new Environment();
    env.set('values', [1]);
    env.set('count', 0);
    expect(run('match (for item in values {\ncount += 1\nreturn item\n}) {\ncase 1 => missing\ndefault => 7\n}', env)).toBe(7);
    expect(env.get('count')).toBe(1);
    expect(run('match 1 {\ncase 1 => 4\ncase 1 => missing\ndefault => alsoMissing\n}')).toBe(4);
    expect(run('match 9 {\ncase 1 => missing\ndefault => 5\n}')).toBe(5);
    expect(() => run('match 1 {\ncase 1 => missing\ndefault => 0\n}')).toThrow(AmxError);
  });

  it("composes with arithmetic, boolean scrutinees, nesting, declarations and loop results", () => {
    expect(run('match (1 + 2 > 2) and not false {\ncase true => 10\ndefault => 0\n} + 1')).toBe(11);
    expect(run('match match 1 {\ncase 1 => 2\ndefault => 0\n} {\ncase 2 => match 3 {\ncase 3 => 4\ndefault => 0\n}\ndefault => 0\n}')).toBe(4);
    const env = new Environment();
    evaluateStatements(parseStatements('let values = for item in [1, 2] {\n  return match item {\n    case 1 => 10\n    default => 20\n  }\n}'), env);
    expect(env.get('values')).toEqual([10, 20]);
  });
});

function makeDocFromBody(body: string): OpenAmxDocument {
  const nodes: OpenAmxDocument["nodes"] = [];
  let narrativeLines: string[] = [];
  const lines = body.split(/\r?\n/);

  function flushNarrative() {
    if (narrativeLines.length > 0) {
      nodes.push({ type: "narrative", content: narrativeLines.join("\n") });
      narrativeLines = [];
    }
  }

  for (let index = 0; index < lines.length; index++) {
    if (/^\s*let\s+/.test(lines[index])) {
      flushNarrative();
      nodes.push({
        type: "executableCodeBlock",
        content: `${lines[index]}\n`,
        statements: parseStatements(lines[index], { line: index + 1, column: 1 }),
        source: { line: index + 1, column: 1 }
      });
    } else {
      narrativeLines.push(lines[index]);
    }
  }
  flushNarrative();
  return { metadata: {}, nodes };
}

describe("evaluator - literals", () => {
  it("evaluates number literal", () => {
    const doc = makeDocFromBody("let x = 42");
    const ctx = evaluateDocument(doc);
    expect(ctx.x).toBe(42);
  });

  it("evaluates decimal number literal", () => {
    const doc = makeDocFromBody("let pi = 3.14159");
    const ctx = evaluateDocument(doc);
    expect(ctx.pi).toBe(3.14159);
  });

  it("evaluates string literal", () => {
    const doc = makeDocFromBody('let name = "Transformer TX-001"');
    const ctx = evaluateDocument(doc);
    expect(ctx.name).toBe("Transformer TX-001");
  });

  it("evaluates boolean literals", () => {
    const doc = makeDocFromBody("let isCritical = true\nlet isApproved = false");
    const ctx = evaluateDocument(doc);
    expect(ctx.isCritical).toBe(true);
    expect(ctx.isApproved).toBe(false);
  });
});

describe("evaluator - arithmetic", () => {
  it("evaluates simple addition", () => {
    const doc = makeDocFromBody("let a = 10\nlet b = 5\nlet sum = a + b");
    const ctx = evaluateDocument(doc);
    expect(ctx.sum).toBe(15);
  });

  it("evaluates subtraction, multiplication, division", () => {
    const doc = makeDocFromBody("let r = (100 - 20) * 3 / 2");
    const ctx = evaluateDocument(doc);
    expect(ctx.r).toBe(120);
  });

  it("evaluates modulo", () => {
    const doc = makeDocFromBody("let m = 17 % 5");
    const ctx = evaluateDocument(doc);
    expect(ctx.m).toBe(2);
  });

  it("evaluates power (right-associative)", () => {
    // 2 ^ 3 ^ 2 should be 2 ^ (3 ^ 2) = 2 ^ 9 = 512
    const doc = makeDocFromBody("let p = 2 ^ 3 ^ 2");
    const ctx = evaluateDocument(doc);
    expect(ctx.p).toBe(512);
  });

  it("evaluates unary minus", () => {
    const doc = makeDocFromBody("let neg = -42\nlet diff = 10 + -3");
    const ctx = evaluateDocument(doc);
    expect(ctx.neg).toBe(-42);
    expect(ctx.diff).toBe(7);
  });
});

describe("evaluator - precedence and parentheses", () => {
  it("respects operator precedence (* before +)", () => {
    const doc = makeDocFromBody("let r = 10 + 5 * 2");
    const ctx = evaluateDocument(doc);
    expect(ctx.r).toBe(20);
  });

  it("parentheses override precedence", () => {
    const doc = makeDocFromBody("let r = (10 + 5) * 2");
    const ctx = evaluateDocument(doc);
    expect(ctx.r).toBe(30);
  });

  it("mixed precedence with power and unary", () => {
    // -2 ^ 3 should parse as -(2 ^ 3) because unary is higher than ^
    const doc = makeDocFromBody("let r = -2 ^ 3");
    const ctx = evaluateDocument(doc);
    expect(ctx.r).toBe(-8);
  });
});

describe("evaluator - variable references and order", () => {
  it("allows reference to previously declared variable", () => {
    const doc = makeDocFromBody(
      "let base = 100\nlet multiplier = 3\nlet result = base * multiplier"
    );
    const ctx = evaluateDocument(doc);
    expect(ctx.result).toBe(300);
  });

  it("rejects a forward reference during static checking", () => {
    const doc = makeDocFromBody("let a = b + 1\nlet b = 10");
    expect(() => evaluateDocument(doc)).toThrow(AmxError);
    try {
      evaluateDocument(doc);
    } catch (e: any) {
      expect(e.code).toBe("AMX3001");
      expect(e.message).toContain("Unknown identifier 'b'");
    }
  });

  it("rejects an undefined variable during static checking with its location", () => {
    const body = "let x = unknownVar";
    const doc = makeDocFromBody(body);
    try {
      evaluateDocument(doc);
      throw new Error("Expected error");
    } catch (e: any) {
      expect(e).toBeInstanceOf(AmxError);
      expect(e.code).toBe("AMX3001");
      expect(e.message).toContain("Unknown identifier 'unknownVar'");
      // Source location should be present (line 1 from the let)
      expect(e.line).toBe(1);
    }
  });
});

describe("evaluator - document evaluation", () => {
  it("evaluates document in source order and returns final context", () => {
    const body =
`let replacementCost = 1250000
let annualRiskCost = 85000
let projectLife = 25

let lifecycleRiskCost = annualRiskCost * projectLife
let totalLifecycleCost = replacementCost + lifecycleRiskCost`;
    const doc = makeDocFromBody(body);
    const ctx = evaluateDocument(doc);

    expect(ctx.replacementCost).toBe(1250000);
    expect(ctx.annualRiskCost).toBe(85000);
    expect(ctx.projectLife).toBe(25);
    expect(ctx.lifecycleRiskCost).toBe(2125000);
    expect(ctx.totalLifecycleCost).toBe(3375000);
  });

  it("ignores narrative nodes during evaluation", () => {
    const doc: OpenAmxDocument = {
      metadata: {},
      nodes: [{ type: "narrative", content: "# Heading\n\nlet value = 99\n\nMore narrative after." }]
    };
    const ctx = evaluateDocument(doc);
    expect(ctx.value).toBeUndefined();
    expect(Object.keys(ctx)).toHaveLength(0);
  });

  it("shares mutations between executable blocks and ignores bare declarations", () => {
    const doc: OpenAmxDocument = {
      metadata: {},
      nodes: [
        {
          type: "executableCodeBlock",
          content: "let total = 2\n",
          statements: parseStatements("let total = 2", { line: 2, column: 1 })
        },
        {
          type: "narrative",
          content: "let ignored = 100"
        },
        {
          type: "executableCodeBlock",
          content: "total += 3\n",
          statements: parseStatements("total += 3", { line: 5, column: 1 })
        }
      ]
    };
    const ctx = evaluateDocument(doc);

    expect(ctx).toEqual({ total: 5 });
  });

  it("evaluates ranges, loops, and match across later executable blocks", () => {
    const doc: OpenAmxDocument = {
      metadata: {},
      nodes: [
        {
          type: "executableCodeBlock",
          content: "let total = 0\nlet values = [1 to 3]\n",
          statements: parseStatements("let total = 0\nlet values = [1 to 3]", { line: 2, column: 1 })
        },
        {
          type: "executableCodeBlock",
          content: "for item in values {\n  total += item\n}\nlet label = match total {\ncase 6 => \"ok\"\ndefault => \"bad\"\n}\n",
          statements: parseStatements(
            "for item in values {\n  total += item\n}\nlet label = match total {\ncase 6 => \"ok\"\ndefault => \"bad\"\n}",
            { line: 6, column: 1 }
          )
        },
        {
          type: "executableCodeBlock",
          content: "total += 1\n",
          statements: parseStatements("total += 1", { line: 14, column: 1 })
        }
      ]
    };
    const ctx = evaluateDocument(doc);

    expect(ctx.total).toBe(7);
    expect(ctx.label).toBe("ok");
  });
});

describe("evaluator - comparisons", () => {
  it("evaluates all six comparison operators", () => {
    const doc = makeDocFromBody(
      "let eq = 5 == 5\nlet ne = 5 != 4\nlet gt = 5 > 4\nlet ge = 5 >= 5\nlet lt = 3 < 4\nlet le = 3 <= 3"
    );
    const ctx = evaluateDocument(doc);
    expect(ctx.eq).toBe(true);
    expect(ctx.ne).toBe(true);
    expect(ctx.gt).toBe(true);
    expect(ctx.ge).toBe(true);
    expect(ctx.lt).toBe(true);
    expect(ctx.le).toBe(true);
  });

  it("compares after arithmetic", () => {
    const doc = makeDocFromBody("let r = (2 + 3) > 4");
    const ctx = evaluateDocument(doc);
    expect(ctx.r).toBe(true);
  });
});

describe("evaluator - logicals", () => {
  it("evaluates and / or / not", () => {
    const doc = makeDocFromBody(
      "let a = true and false\nlet b = true or false\nlet c = not false\nlet d = not (1 == 2)"
    );
    const ctx = evaluateDocument(doc);
    expect(ctx.a).toBe(false);
    expect(ctx.b).toBe(true);
    expect(ctx.c).toBe(true);
    expect(ctx.d).toBe(true);
  });

  it("rejects non-Boolean logical operands before evaluation", () => {
    const doc = makeDocFromBody("let r = 5 and \"x\"");
    expect(() => evaluateDocument(doc)).toThrow(expect.objectContaining({ code: "AMX3007" }));
  });
});

describe("evaluator - conditionals", () => {
  it("selects consequent when test is truthy", () => {
    const doc = makeDocFromBody("let x = if 1 < 2 then 10 else 20");
    const ctx = evaluateDocument(doc);
    expect(ctx.x).toBe(10);
  });

  it("selects alternate when test is falsy", () => {
    const doc = makeDocFromBody("let y = if false then 1 else 2");
    const ctx = evaluateDocument(doc);
    expect(ctx.y).toBe(2);
  });

  it("supports nested expressions in branches", () => {
    const doc = makeDocFromBody("let z = if 3 > 1 then 1 + 2 else 0");
    const ctx = evaluateDocument(doc);
    expect(ctx.z).toBe(3);
  });
});

describe("evaluator - list literals", () => {
  it("evaluates simple list literal", () => {
    const doc = makeDocFromBody("let xs = [1, 2, 3]");
    const ctx = evaluateDocument(doc);
    expect(ctx.xs).toEqual([1, 2, 3]);
  });

  it("evaluates a homogeneous list with mixed expressions", () => {
    const doc = makeDocFromBody("let a = 10\nlet ys = [a + 1, 2 * 3, 4]");
    const ctx = evaluateDocument(doc);
    expect(ctx.ys).toEqual([11, 6, 4]);
  });

  it("supports empty list", () => {
    const doc = makeDocFromBody("let empty: Number[] = []");
    const ctx = evaluateDocument(doc);
    expect(ctx.empty).toEqual([]);
  });
});

describe("evaluator - standard library", () => {
  it("sum computes numeric sum of list", () => {
    const doc = makeDocFromBody("let s = sum([1, 2, 3, 4])");
    const ctx = evaluateDocument(doc);
    expect(ctx.s).toBe(10);
  });

  it("min / max return extremes", () => {
    const doc = makeDocFromBody("let mn = min([3, 1, 4, 1, 5])\nlet mx = max([3, 1, 4, 1, 5])");
    const ctx = evaluateDocument(doc);
    expect(ctx.mn).toBe(1);
    expect(ctx.mx).toBe(5);
  });

  it("mean computes arithmetic average", () => {
    const doc = makeDocFromBody("let m = mean([10, 20, 30])");
    const ctx = evaluateDocument(doc);
    expect(ctx.m).toBe(20);
  });

  it("round supports optional digits", () => {
    const doc = makeDocFromBody("let r1 = round(3.14159)\nlet r2 = round(3.14159, 2)");
    const ctx = evaluateDocument(doc);
    expect(ctx.r1).toBe(3);
    expect(ctx.r2).toBe(3.14);
  });

  it("abs, sqrt, pow work", () => {
    const doc = makeDocFromBody("let a = abs(-7)\nlet s = sqrt(16)\nlet p = pow(2, 3)");
    const ctx = evaluateDocument(doc);
    expect(ctx.a).toBe(7);
    expect(ctx.s).toBe(4);
    expect(ctx.p).toBe(8);
  });

  it("stdlib functions accept variables holding lists", () => {
    const doc = makeDocFromBody("let data = [2, 4, 6]\nlet total = sum(data)");
    const ctx = evaluateDocument(doc);
    expect(ctx.total).toBe(12);
  });
});

describe("evaluator - stdlib errors", () => {
  it("statically rejects a non-list standard-library argument", () => {
    const doc = makeDocFromBody("let bad = sum(42)");
    expect(() => evaluateDocument(doc)).toThrow(expect.objectContaining({ code: "AMX3002" }));
  });

  it("statically rejects an empty list with no inferable standard-library element type", () => {
    const doc = makeDocFromBody("let m = min([])");
    expect(() => evaluateDocument(doc)).toThrow(AmxError);
  });

  it("statically rejects a standard-library call with the wrong arity", () => {
    const doc = makeDocFromBody("let p = pow(2)");
    expect(() => evaluateDocument(doc)).toThrow(expect.objectContaining({ code: "AMX3004" }));
  });

  it("sqrt of negative produces AMX2005", () => {
    const doc = makeDocFromBody("let s = sqrt(-1)");
    expect(() => evaluateDocument(doc)).toThrow(AmxError);
    try { evaluateDocument(doc); } catch (e: any) {
      expect(e.code).toBe("AMX2005");
    }
  });
});

describe("evaluator - precedence mixing", () => {
  it("comparisons lower than arithmetic", () => {
    const doc = makeDocFromBody("let r = 1 + 2 == 3");
    const ctx = evaluateDocument(doc);
    expect(ctx.r).toBe(true);
  });

  it("and/or lower than comparisons", () => {
    const doc = makeDocFromBody("let r = 1 < 2 and 3 > 2");
    const ctx = evaluateDocument(doc);
    expect(ctx.r).toBe(true);
  });

  it("conditional has lowest precedence", () => {
    const doc = makeDocFromBody("let r = if 1 < 2 then 10 + 1 else 0");
    const ctx = evaluateDocument(doc);
    expect(ctx.r).toBe(11);
  });
});

describe("evaluator - full document integration", () => {
  it("evaluates document mixing arithmetic, comparisons, lists, calls, conditionals", () => {
    const body =
`let values = [10, 20, 30]
let total = sum(values)
let avg = mean(values)
let high = max(values)
let isHigh = high > 25
let label = if isHigh then "high" else "low"
let final = total + round(avg)`;
    const doc = makeDocFromBody(body);
    const ctx = evaluateDocument(doc);
    expect(ctx.total).toBe(60);
    expect(ctx.avg).toBe(20);
    expect(ctx.high).toBe(30);
    expect(ctx.isHigh).toBe(true);
    expect(ctx.label).toBe("high");
    expect(ctx.final).toBe(80);
  });
});

describe("evaluator - Sprint 008 mutation, ranges, and loops", () => {
  it("updates repeated declarations and applies assignment and += to existing bindings", () => {
    const env = new Environment();
    evaluateStatements(parseStatements("let total = 2\nlet total = total + 3\ntotal += 4\ntotal = total * 2"), env);
    expect(env.get("total")).toBe(18);
  });

  describe("Sprint 075 braced if fixtures", () => {
    const fixture = (id: string, source: string) =>
      parseDocumentText(`---\nfixture: ${id}\n---\n\`\`\`amx\n${source}\n\`\`\`\n`);
    const run = (id: string, source: string) => evaluateDocument(fixture(id, source), `${id}.amx`);

    it("evaluates IF-V01 through IF-V06 with local expression returns and scoped branches", () => {
      expect(run("IF-V01", 'let selected: String = if true then "yes" else "no"')).toMatchObject({ selected: "yes" });

      const explicit = run("IF-V02", [
        "let selected: Number = if true {",
        "  let answer = 42",
        "  return answer",
        "} else {",
        "  return 0",
        "}",
        "let after: Number = 1"
      ].join("\n"));
      expect(explicit).toMatchObject({ selected: 42, after: 1 });
      expect(explicit).not.toHaveProperty("answer");
      expect(run("IF-V02", [
        "let selected = if false {",
        "  let choice = 11",
        "  return choice",
        "} else {",
        "  let choice = 22",
        "  return choice",
        "}"
      ].join("\n"))).toMatchObject({ selected: 22 });

      expect(run("IF-V03", [
        "let count: Number = 0",
        "if true {",
        "  let local: Number = 2",
        "  count = count + local",
        "}",
        "let after: Number = count"
      ].join("\n"))).toMatchObject({ count: 2, after: 2 });

      expect(run("IF-V04", [
        "let selected: Number = if true {",
        "  let nested: Number = if false {",
        "    return 1",
        "  } else {",
        "    return 2",
        "  }",
        "  return nested",
        "} else {",
        "  return 3",
        "}"
      ].join("\n"))).toMatchObject({ selected: 2 });
      expect(run("IF-V05", [
        "let selected: Number = if true {",
        "  return 7",
        "} else {",
        "  return sqrt(-1)",
        "}"
      ].join("\n"))).toMatchObject({ selected: 7 });

      expect(run("IF-V06", [
        "let selected: Number = 0",
        "if true {",
        "  selected = 1",
        "} else {",
        "  selected = 2",
        "}"
      ].join("\n"))).toMatchObject({ selected: 1 });
      expect(run("IF-V06", [
        "let selected: Number = 0",
        "if false {",
        "  selected = 1",
        "} else {",
        "  selected = 2",
        "}"
      ].join("\n"))).toMatchObject({ selected: 2 });
      expect(run("IF-V06", [
        "let selected: Number = 0",
        "if true {",
        "  selected = 1",
        "} else {",
        "  selected = sqrt(-1)",
        "}"
      ].join("\n"))).toMatchObject({ selected: 1 });
    });

    it("keeps conditional returns local inside expression loops", () => {
      expect(run("IF-V02", [
        "let values = for item in [1, 2] {",
        "  return if item == 1 {",
        "    return 10",
        "  } else {",
        "    return 20",
        "  }",
        "}",
        "let after: Number = 3"
      ].join("\n"))).toMatchObject({ values: [10, 20], after: 3 });
    });

    it("reports IF-I01 through IF-I05 at the fixture-defined locations", () => {
      const cases = [
        {
          id: "IF-I01",
          source: "let selected: Number = if true {\n  return 1\n}",
          code: "AMX3006", line: 5, column: 24
        },
        {
          id: "IF-I02",
          source: "let selected: Number = if true {\n  return 1\n} else {\n  let fallback: Number = 2\n}",
          code: "AMX3021", message: "Every possible path in an if expression must return a value", line: 9, column: 1
        },
        {
          id: "IF-I03",
          source: "if true {\n  let local: Number = 2\n}\nlet after: Number = local",
          code: "AMX3001", line: 8, column: 21
        },
        {
          id: "IF-I04",
          source: "if 1 {\n  let selected: Number = 1\n}",
          code: "AMX3002", line: 5, column: 4
        },
        {
          id: "IF-I05",
          source: 'let selected = if true {\n  return 1\n} else {\n  return "one"\n}',
          code: "AMX3002", message: "Conditional branches have incompatible types", line: 5, column: 16
        }
      ];
      for (const expected of cases) {
        try {
          run(expected.id, expected.source);
          throw new Error(`Expected ${expected.id} diagnostic`);
        } catch (error: any) {
          expect(error).toBeInstanceOf(AmxError);
          expect(error.code).toBe(expected.code);
          if ("message" in expected) expect(error.message).toBe(expected.message);
          expect(error.line).toBe(expected.line);
          expect(error.column).toBe(expected.column);
        }
      }
    });

    it("preserves return restrictions outside expression-local and loop contexts", () => {
      expect(() => parseStatements("return 1")).toThrow(/Return is only valid inside a function or expression-form loop/);
    });
  });

  it("uses AMX1004 with source locations for undefined writes", () => {
    for (const statement of ["missing = 1", "missing += 1"]) {
      const env = new Environment();
      try {
        evaluateStatements(parseStatements(statement, { line: 8, column: 1 }), env);
        throw new Error("Expected assignment error");
      } catch (error: any) {
        expect(error).toBeInstanceOf(AmxError);
        expect(error.code).toBe("AMX1004");
        expect(error.line).toBe(8);
        expect(error.column).toBe(1);
      }
    }
  });

  it("evaluates ascending, descending, and equal inclusive ranges distinctly from lists", () => {
    const env = new Environment();
    evaluateStatements(parseStatements(
      "let ascending = [1 to 3]\nlet descending = [3 to 1]\nlet equal = [2 to 2]\nlet list = [1, 3]"
    ), env);
    expect(env.get("ascending")).toEqual([1, 2, 3]);
    expect(env.get("descending")).toEqual([3, 2, 1]);
    expect(env.get("equal")).toEqual([2]);
    expect(env.get("list")).toEqual([1, 3]);
  });

  it("rejects non-finite and non-integer range bounds with locations", () => {
    for (const expression of ["[1.5 to 3]", "[1 to 1 / 0]"]) {
      const env = new Environment();
      try {
        evaluateStatements(parseStatements(`let values = ${expression}`, { line: 6, column: 1 }), env);
        throw new Error("Expected range error");
      } catch (error: any) {
        expect(error).toBeInstanceOf(AmxError);
        expect(error.code).toBe("AMX1005");
        expect(error.line).toBe(6);
      }
    }
  });

  it("runs statement loops over lists and ranges with shared side effects", () => {
    const env = new Environment();
    evaluateStatements(parseStatements(
      "let total = 0\nfor item in [1, 2, 3] {\n  total += item\n  let observed = item\n}\nfor step in [1 to 2] {\n  total += step\n}"
    ), env);
    expect(env.get("total")).toBe(9);
    expect(env.get("observed")).toBe(3);
    expect(env.has("item")).toBe(false);
    expect(env.has("step")).toBe(false);
  });

  it("restores a shadowed binding after a braced branch", () => {
    const env = new Environment();
    env.set("value", 2);
    evaluateStatements(parseStatements("if true {\n  let value = 7\n}"), env);
    expect(env.get("value")).toBe(2);
  });

  it("collects one expression-loop return per iteration and runs later statements", () => {
    const env = new Environment();
    evaluateStatements(parseStatements(
      "let total = 0\nlet results = for item in [1 to 3] {\n  return item * 2\n  total += item\n}"
    ), env);
    expect(env.get("results")).toEqual([2, 4, 6]);
    expect(env.get("total")).toBe(6);
  });

  it("returns an empty list for an empty expression loop", () => {
    const env = new Environment();
    evaluateStatements(parseStatements("let results = for item in [] {\nreturn item\n}"), env);
    expect(env.get("results")).toEqual([]);
    expect(env.has("item")).toBe(false);
  });

  it("evaluates an expression loop inside a function argument", () => {
    const env = new Environment();
    evaluateStatements(parseStatements(
      "let total = sum(for item in [1 to 3] {\nreturn item\n})"
    ), env);
    expect(env.get("total")).toBe(6);
  });

  it("restores a shadowed iterator after success and evaluation failure", () => {
    const env = new Environment();
    env.set("item", 99);
    evaluateStatements(parseStatements("for item in [1, 2] {\nitem += 1\n}"), env);
    expect(env.get("item")).toBe(99);

    expect(() => evaluateStatements(parseStatements(
      "let values = for item in [1] {\nreturn item\nmissing = 2\n}"
    ), env)).toThrow(AmxError);
    expect(env.get("item")).toBe(99);
  });

  it("rejects non-list loop values with a source-located diagnostic", () => {
    const env = new Environment();
    try {
      evaluateStatements(parseStatements("for item in 3 {\n}\n", { line: 11, column: 1 }), env);
      throw new Error("Expected iterable error");
    } catch (error: any) {
      expect(error).toBeInstanceOf(AmxError);
      expect(error.code).toBe("AMX1006");
      expect(error.line).toBe(11);
    }
  });
});

describe("evaluator - Sprint 097 statement-body functions", () => {
  const runWithoutChecking = (source: string) => {
    const document = parseDocumentText(`\`\`\`amx\n${source}\n\`\`\`\n`);
    const env = new Environment();
    for (const node of document.nodes) {
      if (node.type === "executableCodeBlock") evaluateStatements(node.statements, env, "case.amx");
    }
    return env;
  };

  it("returns from a nested statement conditional at the function boundary", () => {
    const env = runWithoutChecking([
      "fn choose(value: Number): Number {",
      "  if value > 0 {",
      "    if value > 10 {",
      "      return 10",
      "    } else {",
      "      return value",
      "    }",
      "  } else {",
      "    return 0",
      "  }",
      "}",
      "let result = choose(4)",
      "let other = choose(0)"
    ].join("\n"));
    expect(env.get("result")).toBe(4);
    expect(env.get("other")).toBe(0);
  });

  it("returns from statement loops and runs fallback returns only for empty lists", () => {
    const env = runWithoutChecking([
      "fn first(values: Number[]): Number {",
      "  for value in values {",
      "    return value",
      "  }",
      "  return 0",
      "}",
      "let firstValue = first([7, 8])",
      "let emptyValue = first([])"
    ].join("\n"));
    expect(env.get("firstValue")).toBe(7);
    expect(env.get("emptyValue")).toBe(0);
  });

  it("restores a loop iterator that shadows a function parameter", () => {
    const env = runWithoutChecking([
      "fn preserve(value: Number): Number {",
      "  for value in [7] {",
      "    let observed = value",
      "  }",
      "  return value",
      "}",
      "let result = preserve(2)"
    ].join("\n"));
    expect(env.get("result")).toBe(2);
  });

  it("keeps outer function locals visible and restores nested shadows", () => {
    const env = runWithoutChecking([
      "fn update(value: Number): Number {",
      "  let result = value",
      "  if true {",
      "    result = 2",
      "    result += 1",
      "    let value = 7",
      "  }",
      "  return result + value",
      "}",
      "let result = update(2)"
    ].join("\n"));
    expect(env.get("result")).toBe(5);
  });

  it("keeps parameter assignment inside the isolated call frame", () => {
    const env = runWithoutChecking([
      "fn localValue(value: Number): Number {",
      "  value = value + 1",
      "  return value",
      "}",
      "let original = 4",
      "let result = localValue(original)"
    ].join("\n"));
    expect(env.get("result")).toBe(5);
    expect(env.get("original")).toBe(4);
  });

  it("does not expose branch locals after their lexical block", () => {
    expect(() => runWithoutChecking([
      "fn scoped(): Number {",
      "  if true {",
      "    let local = 8",
      "  }",
      "  return local",
      "}",
      "let result = scoped()"
    ].join("\n"))).toThrow(expect.objectContaining({ code: "AMX1004" }));
  });

  it("updates repeated let declarations in the same function scope", () => {
    const env = runWithoutChecking([
      "fn repeated(value: Number): Number {",
      "  let result = value",
      "  let result = result + 1",
      "  return result",
      "}",
      "let result = repeated(4)"
    ].join("\n"));
    expect(env.get("result")).toBe(5);
  });

  it("keeps braced-if expression returns local to the expression", () => {
    const env = runWithoutChecking([
      "fn choose(value: Number): Number {",
      "  let selected: Number = if value > 0 {",
      "    return 1",
      "  } else {",
      "    return 0",
      "  }",
      "  return selected + 10",
      "}",
      "let result = choose(1)"
    ].join("\n"));
    expect(env.get("result")).toBe(11);
  });

  it("raises the allocated diagnostic at statement-body fallthrough", () => {
    try {
      runWithoutChecking([
        "fn incomplete(): Number {",
        "  let value = 1",
        "}",
        "let result = incomplete()"
      ].join("\n"));
      throw new Error("Expected defensive function fallthrough diagnostic");
    } catch (error) {
      expect(error).toBeInstanceOf(AmxError);
      expect(error).toMatchObject({
        code: "AMXF4002",
        message: "Function finished without returning a valid expression",
        file: "case.amx",
        line: 4,
        column: 1
      });
    }
  });

  it("recursively copies nested list parameters", () => {
    const env = runWithoutChecking([
      "fn appendToRows(values: Number[][]): Number[][] {",
      "  for row in values {",
      "    add 9 to row",
      "  }",
      "  return values",
      "}",
      "let input = [[1], [2]]",
      "let result = appendToRows(input)"
    ].join("\n"));
    expect(env.get("input")).toEqual([[1], [2]]);
    expect(env.get("result")).toEqual([[1, 9], [2, 9]]);
  });

  it("copies repeated list arguments independently per parameter", () => {
    const env = runWithoutChecking([
      "fn changeOne(first: Number[], second: Number[]): Number[] {",
      "  add 9 to first",
      "  return second",
      "}",
      "let input = [1]",
      "let result = changeOne(input, input)"
    ].join("\n"));
    expect(env.get("input")).toEqual([1]);
    expect(env.get("result")).toEqual([1]);
  });

  it("returns mutated local lists directly", () => {
    const env = runWithoutChecking([
      "fn build(value: Number): Number[] {",
      "  let values = [value]",
      "  add 2 to values",
      "  remove 1 from values",
      "  return values",
      "}",
      "let result = build(1)"
    ].join("\n"));
    expect(env.get("result")).toEqual([1]);
  });

  it("does not execute statements after a function return", () => {
    const env = runWithoutChecking([
      "fn stop(values: Number[]): Number[] {",
      "  return values",
      "  add 9 to values",
      "}",
      "let input = [1]",
      "let result = stop(input)"
    ].join("\n"));
    expect(env.get("input")).toEqual([1]);
    expect(env.get("result")).toEqual([1]);
  });

  it("propagates runtime failures from a statement-body function", () => {
    expect(() => runWithoutChecking([
      "fn fail(): Number {",
      "  missing = 1",
      "  return 0",
      "}",
      "let result = fail()"
    ].join("\n"))).toThrow(expect.objectContaining({ code: "AMX1004" }));
  });

  it("validates the runtime result of a statement-body function", () => {
    expect(() => runWithoutChecking([
      "fn invalid(): Number {",
      "  return \"wrong\"",
      "}",
      "let result = invalid()"
    ].join("\n"))).toThrow(expect.objectContaining({ code: "AMX4003" }));
  });

  it("copies nullable list parameters and preserves null", () => {
    const env = runWithoutChecking([
      "fn append(values: Number[]?): Number[]? {",
      "  if values != null {",
      "    add 2 to values",
      "  }",
      "  return values",
      "}",
      "let input = [1]",
      "let result = append(input)",
      "let absent = append(null)"
    ].join("\n"));
    expect(env.get("input")).toEqual([1]);
    expect(env.get("result")).toEqual([1, 2]);
    expect(env.get("absent")).toBeNull();
  });

  it("keeps non-array list elements opaque during recursive copying", () => {
    const env = runWithoutChecking([
      "type Point {",
      "  x: Number",
      "}",
      "fn copy(values: Point[]): Point[] {",
      "  return values",
      "}",
      "let input = [Point { x = 1 }]",
      "let result = copy(input)"
    ].join("\n"));
    const input = env.get("input") as unknown[];
    const result = env.get("result") as unknown[];
    expect(result).not.toBe(input);
    expect(result[0]).toBe(input[0]);
  });
});

describe("evaluator - Sprint 118 affine diagnostics", () => {
  const definitions = [
    "dimension ThermodynamicTemperature",
    "unit kelvin: ThermodynamicTemperature",
    "unit celsius = kelvin - 273.15",
    "unit fahrenheit = 32 + (9 / 5) * (kelvin - 273.15)"
  ].join("\n");

  it("reports AFF operator/call diagnostics at exact source locations", () => {
    const cases = [
      { id: "AFF-ADD-01", expression: "10 celsius + 20 celsius", column: 26, message: "Direct addition of affine measurements is not supported" },
      { id: "AFF-MUL-01", expression: "2 * 10 celsius", column: 17, message: "Affine measurement multiplication is not supported" },
      { id: "AFF-DIV-01", expression: "10 celsius / 2", column: 26, message: "Affine measurement division is not supported" },
      { id: "AFF-POW-01 binary", expression: "10 celsius ^ 2", column: 26, message: "Affine measurement powers are not supported" },
      { id: "AFF-POW-01 call", expression: "pow(10 celsius, 2)", column: 15, message: "Affine measurement powers are not supported" }
    ];
    for (const fixture of cases) {
      try {
        evaluateDocument(parseDocumentText(`\`\`\`amx\n${definitions}\nlet invalid = ${fixture.expression}\n\`\`\``), `${fixture.id}.amx`);
        throw new Error(`Expected ${fixture.id} failure`);
      } catch (error) {
        expect(error).toBeInstanceOf(AmxError);
        expect(error).toMatchObject({
          code: "AMX3007",
          message: fixture.message,
          file: `${fixture.id}.amx`,
          line: 6,
          column: fixture.column
        });
      }
    }
  });

  it("preserves AFF-SQRT-01 and S118-CHECKER-FINITE-01 static anchors", () => {
    const sqrt = parseDocumentText(`\`\`\`amx\n${definitions}\nlet invalid = sqrt(10 celsius)\n\`\`\``);
    expect(() => checkDocument(sqrt, "AFF-SQRT-01.amx")).toThrow(expect.objectContaining({
      code: "AMX3007",
      file: "AFF-SQRT-01.amx",
      line: 6,
      column: 15
    }));

    const huge = `1${"0".repeat(308)}`;
    const finite = parseDocumentText(`\`\`\`amx
dimension Temperature
unit kelvin: Temperature
unit doubled = 2 * kelvin
let invalid = ${huge} doubled
\`\`\``);
    expect(() => checkDocument(finite, "S118-CHECKER-FINITE-01.amx")).toThrow(expect.objectContaining({
      code: "AMX3010",
      message: "Measurement physical value must be finite",
      file: "S118-CHECKER-FINITE-01.amx",
      line: 5,
      column: 15
    }));
  });
});
