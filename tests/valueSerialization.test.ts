import { describe, expect, it } from 'bun:test';
import { formatAmxValue } from '../src/runtime/valueSerialization';
import { createComplex } from '../src/runtime/complex';

describe('AMX value serialization', () => {
  it('pretty-prints objects recursively', () => {
    expect(formatAmxValue({ name: 'Transformer', details: { voltage: 132 } })).toBe(
      '{\n  "name": "Transformer",\n  "details": {\n    "voltage": 132\n  }\n}'
    );
  });

  it('keeps arrays comma-separated and supports formatted objects inside arrays', () => {
    expect(formatAmxValue([1, 2, 3])).toBe('1, 2, 3');
    expect(formatAmxValue([{ name: 'Transformer' }, 3])).toBe('{\n  "name": "Transformer"\n}, 3');
  });

  it('preserves caller-selected null formatting', () => {
    expect(formatAmxValue(null)).toBe('');
    expect(formatAmxValue(null, '(null)')).toBe('(null)');
  });

  it('keeps offset-bearing DateTime values as scalar text', () => {
    expect(formatAmxValue('2024-02-29T12:30:00.123456789-00:00'))
      .toBe('2024-02-29T12:30:00.123456789-00:00');
  });

  it('formats Complex values canonically in reports and nested display values', () => {
    expect(formatAmxValue(createComplex(2, -3))).toBe('2-3im');
    expect(formatAmxValue([createComplex(0, 5), createComplex(0, -1), createComplex(-0, -0)]))
      .toBe('5im, -im, 0');
  });
});
