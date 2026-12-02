import ComplexMath from 'complex.js';
import type { SourceLocation } from '../ast/types';
import { AmxError } from '../diagnostics/errors';

const complexValueBrand: unique symbol = Symbol('openamx-complex');

export interface ComplexValue {
  readonly [complexValueBrand]: true;
  readonly real: number;
  readonly imaginary: number;
}

type ComplexOperator = '+' | '-' | '*' | '/' | '^' | '==' | '!=';
type ComplexBuiltin = 'abs' | 'conjugate' | 'arg' | 'sqrt' | 'exp' | 'log' | 'sin' | 'cos';

function normalized(value: number): number {
  return value === 0 ? 0 : value;
}

function complexError(
  code: 'AMXSL001' | 'AMXSL002',
  message: string,
  source?: SourceLocation,
  file?: string
): never {
  throw new AmxError({ code, message, file, line: source?.line, column: source?.column });
}

function invalidDomain(source?: SourceLocation, file?: string, message = 'Invalid input for mathematical function'): never {
  return complexError('AMXSL001', message, source, file);
}

function nonFiniteResult(source?: SourceLocation, file?: string): never {
  return complexError('AMXSL002', 'Function evaluation results in infinite result', source, file);
}

function finite(value: number, source?: SourceLocation, file?: string): number {
  if (!Number.isFinite(value)) return nonFiniteResult(source, file);
  return normalized(value);
}

export function createComplex(real: number, imaginary: number, source?: SourceLocation, file?: string): ComplexValue {
  const value = {
    real: finite(real, source, file),
    imaginary: finite(imaginary, source, file)
  } as ComplexValue;
  Object.defineProperty(value, complexValueBrand, { value: true });
  return Object.freeze(value);
}

export function isComplex(value: unknown): value is ComplexValue {
  if (typeof value !== 'object' || value === null) return false;
  try {
    const candidate = value as ComplexValue;
    return candidate[complexValueBrand] === true
      && Object.isFrozen(value)
      && Number.isFinite(candidate.real)
      && Number.isFinite(candidate.imaginary)
      && !Object.is(candidate.real, -0)
      && !Object.is(candidate.imaginary, -0);
  } catch {
    return false;
  }
}

function fromLibrary(value: InstanceType<typeof ComplexMath>, source?: SourceLocation, file?: string): ComplexValue {
  return createComplex(value.re, value.im, source, file);
}

function toLibrary(value: ComplexValue): InstanceType<typeof ComplexMath> {
  return new ComplexMath(value.real, value.imaginary);
}

function promote(value: unknown, source?: SourceLocation, file?: string): ComplexValue {
  if (isComplex(value)) return value;
  if (typeof value === 'number') return createComplex(value, 0, source, file);
  return invalidDomain(source, file, 'Invalid input for Complex operation');
}

export function complexUnary(operator: '+' | '-', value: unknown, source?: SourceLocation, file?: string): ComplexValue {
  const operand = promote(value, source, file);
  return operator === '+'
    ? operand
    : createComplex(-operand.real, -operand.imaginary, source, file);
}

export function complexBinary(
  operator: ComplexOperator,
  leftValue: unknown,
  rightValue: unknown,
  source?: SourceLocation,
  file?: string
): ComplexValue | boolean {
  const left = promote(leftValue, source, file);
  if (operator === '==' || operator === '!=') {
    const right = promote(rightValue, source, file);
    const equal = left.real === right.real && left.imaginary === right.imaginary;
    return operator === '==' ? equal : !equal;
  }

  if (operator === '^') {
    if (typeof rightValue !== 'number' || !Number.isFinite(rightValue)) {
      return invalidDomain(source, file, 'Invalid Complex exponent');
    }
    if (left.real === 0 && left.imaginary === 0) {
      if (rightValue < 0) return invalidDomain(source, file, 'Zero cannot be raised to a negative exponent');
      return createComplex(rightValue === 0 ? 1 : 0, 0, source, file);
    }
    return fromLibrary(toLibrary(left).pow(rightValue), source, file);
  }

  const right = promote(rightValue, source, file);
  const leftComplex = toLibrary(left);
  const rightComplex = toLibrary(right);
  switch (operator) {
    case '+': return fromLibrary(leftComplex.add(rightComplex), source, file);
    case '-': return fromLibrary(leftComplex.sub(rightComplex), source, file);
    case '*': return fromLibrary(leftComplex.mul(rightComplex), source, file);
    case '/':
      if (right.real === 0 && right.imaginary === 0) {
        return invalidDomain(source, file, 'Complex division by zero');
      }
      return fromLibrary(leftComplex.div(rightComplex), source, file);
  }
}

export function complexBuiltin(
  name: ComplexBuiltin,
  value: ComplexValue,
  source?: SourceLocation,
  file?: string
): number | ComplexValue {
  if (name === 'abs') return finite(Math.hypot(value.real, value.imaginary), source, file);
  if (name === 'arg') {
    if (value.real === 0 && value.imaginary === 0) return invalidDomain(source, file, 'Argument of zero is undefined');
    const angle = Math.atan2(value.imaginary, value.real);
    return finite(angle <= -Math.PI ? Math.PI : angle, source, file);
  }
  if (name === 'log' && value.real === 0 && value.imaginary === 0) {
    return invalidDomain(source, file, 'Logarithm of zero is undefined');
  }

  const operand = toLibrary(value);
  switch (name) {
    case 'conjugate': return fromLibrary(operand.conjugate(), source, file);
    case 'sqrt': return fromLibrary(operand.sqrt(), source, file);
    case 'exp': return fromLibrary(operand.exp(), source, file);
    case 'log': {
      const naturalLog = operand.log();
      return createComplex(naturalLog.re / Math.LN10, naturalLog.im / Math.LN10, source, file);
    }
    case 'sin': return fromLibrary(operand.sin(), source, file);
    case 'cos': return fromLibrary(operand.cos(), source, file);
  }
}

export function formatComplex(value: ComplexValue): string {
  const real = normalized(value.real);
  const imaginary = normalized(value.imaginary);
  if (imaginary === 0) return real === 0 ? '0' : String(real);
  const coefficient = Math.abs(imaginary) === 1 ? '' : String(Math.abs(imaginary));
  const imaginaryTerm = `${coefficient}im`;
  if (real === 0) return imaginary < 0 ? `-${imaginaryTerm}` : imaginaryTerm;
  return `${String(real)}${imaginary < 0 ? '-' : '+'}${imaginaryTerm}`;
}