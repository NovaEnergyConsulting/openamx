export interface ParsedDateTime {
  readonly year: number;
  readonly month: number;
  readonly day: number;
  readonly hour: number;
  readonly minute: number;
  readonly second: number;
  readonly fraction: string;
  readonly offsetText: string;
  readonly offsetMinutes: number;
  readonly instantNanoseconds: bigint;
}

const nanosecondsPerSecond = 1_000_000_000n;
const nanosecondsPerMinute = 60n * nanosecondsPerSecond;
const nanosecondsPerHour = 60n * nanosecondsPerMinute;
const secondsPerDay = 86_400n;
const nanosecondsPerDay = secondsPerDay * nanosecondsPerSecond;
const dateTimePattern = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.(\d{1,9}))?(Z|[+-]\d{2}:\d{2})$/;
export const dateTimeUnitValues = ['years', 'months', 'days', 'hours', 'minutes', 'seconds'] as const;
export type DateTimeUnit = typeof dateTimeUnitValues[number];

interface CalendarParts {
  readonly year: bigint;
  readonly month: number;
  readonly day: number;
  readonly hour: number;
  readonly minute: number;
  readonly second: number;
}

function floorDivide(value: bigint, divisor: bigint): bigint {
  const quotient = value / divisor;
  return value % divisor < 0n ? quotient - 1n : quotient;
}

function daysFromCivil(year: bigint, month: number, day: number): bigint {
  let adjustedYear = year;
  if (month <= 2) adjustedYear -= 1n;
  const era = floorDivide(adjustedYear, 400n);
  const yearOfEra = adjustedYear - era * 400n;
  const monthOfYear = BigInt(month + (month > 2 ? -3 : 9));
  const dayOfYear = (153n * monthOfYear + 2n) / 5n + BigInt(day - 1);
  const dayOfEra = yearOfEra * 365n + yearOfEra / 4n - yearOfEra / 100n + dayOfYear;
  return era * 146097n + dayOfEra - 719468n;
}

function isLeapYear(year: bigint): boolean {
  return year % 4n === 0n && (year % 100n !== 0n || year % 400n === 0n);
}

function daysInMonth(year: bigint, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

function civilFromDays(daysSinceEpoch: bigint): { year: bigint; month: number; day: number } {
  const shiftedDays = daysSinceEpoch + 719468n;
  const era = floorDivide(shiftedDays, 146097n);
  const dayOfEra = shiftedDays - era * 146097n;
  const yearOfEra = (dayOfEra - dayOfEra / 1460n + dayOfEra / 36524n - dayOfEra / 146096n) / 365n;
  let year = yearOfEra + era * 400n;
  const dayOfYear = dayOfEra - (365n * yearOfEra + yearOfEra / 4n - yearOfEra / 100n);
  const monthPrime = (5n * dayOfYear + 2n) / 153n;
  const day = Number(dayOfYear - (153n * monthPrime + 2n) / 5n + 1n);
  const month = Number(monthPrime + (monthPrime < 10n ? 3n : -9n));
  if (month <= 2) year += 1n;
  return { year, month, day };
}

function localParts(parsed: ParsedDateTime): CalendarParts {
  return {
    year: BigInt(parsed.year), month: parsed.month, day: parsed.day,
    hour: parsed.hour, minute: parsed.minute, second: parsed.second
  };
}

function localNanoseconds(parts: CalendarParts, fraction: string): bigint {
  const seconds = daysFromCivil(parts.year, parts.month, parts.day) * secondsPerDay
    + BigInt(parts.hour * 3600 + parts.minute * 60 + parts.second);
  return seconds * nanosecondsPerSecond + BigInt(fraction.padEnd(9, '0') || '0');
}

function offsetText(offsetMinutes: number): string {
  const sign = offsetMinutes < 0 ? '-' : '+';
  const magnitude = Math.abs(offsetMinutes);
  return `${sign}${String(Math.floor(magnitude / 60)).padStart(2, '0')}:${String(magnitude % 60).padStart(2, '0')}`;
}

function formatParts(parts: CalendarParts, fraction: string, offset: string): string {
  if (parts.year < 0n || parts.year > 9999n) throw new RangeError('DateTime result is outside the supported four-digit-year range');
  const date = `${String(parts.year).padStart(4, '0')}-${String(parts.month).padStart(2, '0')}-${String(parts.day).padStart(2, '0')}`;
  const time = `${String(parts.hour).padStart(2, '0')}:${String(parts.minute).padStart(2, '0')}:${String(parts.second).padStart(2, '0')}`;
  return `${date}T${time}${fraction ? `.${fraction}` : ''}${offset}`;
}

function partsAtInstant(instantNanoseconds: bigint, offsetMinutes: number): CalendarParts & { fractionNanoseconds: bigint } {
  const local = instantNanoseconds + BigInt(offsetMinutes) * nanosecondsPerMinute;
  const days = floorDivide(local, nanosecondsPerDay);
  let withinDay = local - days * nanosecondsPerDay;
  const date = civilFromDays(days);
  const hour = Number(withinDay / nanosecondsPerHour);
  withinDay %= nanosecondsPerHour;
  const minute = Number(withinDay / nanosecondsPerMinute);
  withinDay %= nanosecondsPerMinute;
  const second = Number(withinDay / nanosecondsPerSecond);
  return {
    ...date, hour, minute, second,
    fractionNanoseconds: withinDay % nanosecondsPerSecond
  };
}

function formatInstant(parsed: ParsedDateTime, instantNanoseconds: bigint): string {
  const parts = partsAtInstant(instantNanoseconds, parsed.offsetMinutes);
  return formatParts(parts, parsed.fraction, parsed.offsetText);
}

function shiftedCalendarParts(parsed: ParsedDateTime, monthDelta: bigint): CalendarParts {
  const source = localParts(parsed);
  const targetMonthIndex = source.year * 12n + BigInt(source.month - 1) + monthDelta;
  const targetYear = floorDivide(targetMonthIndex, 12n);
  const targetMonth = Number(targetMonthIndex - targetYear * 12n) + 1;
  return {
    ...source,
    year: targetYear,
    month: targetMonth,
    day: Math.min(source.day, daysInMonth(targetYear, targetMonth))
  };
}

function instantForCalendarParts(parts: CalendarParts, fraction: string, offsetMinutes: number): bigint {
  return localNanoseconds(parts, fraction) - BigInt(offsetMinutes) * nanosecondsPerMinute;
}

function requireParsedDateTime(value: string): ParsedDateTime {
  const parsed = parseDateTime(value);
  if (!parsed) throw new RangeError('Invalid offset-bearing DateTime value');
  return parsed;
}

function localOffset(date: Date): string {
  return offsetText(-date.getTimezoneOffset());
}

export function parseDateTime(value: unknown): ParsedDateTime | undefined {
  if (typeof value !== 'string') return undefined;
  const parts = dateTimePattern.exec(value);
  if (!parts) return undefined;

  const [, yearText, monthText, dayText, hourText, minuteText, secondText, fraction = '', offsetText] = parts;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const second = Number(secondText);
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(BigInt(year), month)
    || hour > 23 || minute > 59 || second > 59) return undefined;

  let offsetMinutes = 0;
  if (offsetText !== 'Z') {
    const offsetHour = Number(offsetText.slice(1, 3));
    const offsetMinute = Number(offsetText.slice(4, 6));
    if (offsetHour > 23 || offsetMinute > 59) return undefined;
    const magnitude = offsetHour * 60 + offsetMinute;
    offsetMinutes = offsetText[0] === '-' ? -magnitude : magnitude;
  }

  const localSeconds = daysFromCivil(BigInt(year), month, day) * secondsPerDay
    + BigInt(hour * 3600 + minute * 60 + second);
  const fractionalNanoseconds = BigInt(fraction.padEnd(9, '0') || '0');
  const instantNanoseconds = (localSeconds - BigInt(offsetMinutes * 60)) * nanosecondsPerSecond
    + fractionalNanoseconds;

  return {
    year, month, day, hour, minute, second, fraction,
    offsetText, offsetMinutes, instantNanoseconds
  };
}

export function isValidDateTime(value: unknown): value is string {
  return parseDateTime(value) !== undefined;
}

export function isDateTimeUnit(value: unknown): value is DateTimeUnit {
  return typeof value === 'string' && (dateTimeUnitValues as readonly string[]).includes(value);
}

export function nowLocalDateTime(): string {
  const now = new Date();
  const parts: CalendarParts = {
    year: BigInt(now.getFullYear()), month: now.getMonth() + 1, day: now.getDate(),
    hour: now.getHours(), minute: now.getMinutes(), second: now.getSeconds()
  };
  return formatParts(parts, String(now.getMilliseconds()).padStart(3, '0'), localOffset(now));
}

export function createLocalDateTime(
  day: number,
  month: number,
  year: number,
  hours = 0,
  minutes = 0,
  seconds = 0
): string {
  if (![day, month, year, hours, minutes, seconds].every(Number.isInteger)
    || year < 0 || year > 9999 || month < 1 || month > 12
    || day < 1 || day > daysInMonth(BigInt(year), month)
    || hours < 0 || hours > 23 || minutes < 0 || minutes > 59 || seconds < 0 || seconds > 59) {
    throw new RangeError('Invalid DateTime calendar or clock fields');
  }
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  date.setHours(hours, minutes, seconds, 0);
  if (!Number.isFinite(date.getTime())) throw new RangeError('DateTime fields are outside the host date range');
  const parts: CalendarParts = {
    year: BigInt(date.getFullYear()), month: date.getMonth() + 1, day: date.getDate(),
    hour: date.getHours(), minute: date.getMinutes(), second: date.getSeconds()
  };
  return formatParts(parts, '', localOffset(date));
}

export function dateTimeDifference(fromValue: string, toValue: string, unit: DateTimeUnit): number {
  const from = requireParsedDateTime(fromValue);
  const to = requireParsedDateTime(toValue);
  const elapsed = to.instantNanoseconds - from.instantNanoseconds;
  if (unit === 'days') return Number(elapsed / nanosecondsPerDay);
  if (unit === 'hours') return Number(elapsed / nanosecondsPerHour);
  if (unit === 'minutes') return Number(elapsed / nanosecondsPerMinute);
  if (unit === 'seconds') return Number(elapsed / nanosecondsPerSecond);

  const target = partsAtInstant(to.instantNanoseconds, from.offsetMinutes);
  const monthDelta = (target.year - BigInt(from.year)) * 12n + BigInt(target.month - from.month);
  let completed: bigint;
  if (unit === 'months') {
    completed = monthDelta;
    const anniversary = shiftedCalendarParts(from, completed);
    const anniversaryInstant = instantForCalendarParts(anniversary, from.fraction, from.offsetMinutes);
    if (completed > 0n && anniversaryInstant > to.instantNanoseconds) completed -= 1n;
    else if (completed < 0n && anniversaryInstant < to.instantNanoseconds) completed += 1n;
  } else {
    completed = target.year - BigInt(from.year);
    const anniversary = shiftedCalendarParts(from, completed * 12n);
    const anniversaryInstant = instantForCalendarParts(anniversary, from.fraction, from.offsetMinutes);
    if (completed > 0n && anniversaryInstant > to.instantNanoseconds) completed -= 1n;
    else if (completed < 0n && anniversaryInstant < to.instantNanoseconds) completed += 1n;
  }
  return Number(completed);
}

function adjustDateTime(value: string, amount: number, unit: DateTimeUnit, sign: 1n | -1n): string {
  const parsed = requireParsedDateTime(value);
  if (!Number.isFinite(amount) || !Number.isInteger(amount)) throw new RangeError('DateTime arithmetic value must be a finite integer');
  const displacement = BigInt(amount) * sign;
  if (unit === 'years' || unit === 'months') {
    const monthDelta = unit === 'years' ? displacement * 12n : displacement;
    return formatParts(shiftedCalendarParts(parsed, monthDelta), parsed.fraction, parsed.offsetText);
  }
  const multiplier = unit === 'days' ? nanosecondsPerDay
    : unit === 'hours' ? nanosecondsPerHour
      : unit === 'minutes' ? nanosecondsPerMinute : nanosecondsPerSecond;
  return formatInstant(parsed, parsed.instantNanoseconds + displacement * multiplier);
}

export function addToDateTime(value: string, amount: number, unit: DateTimeUnit): string {
  return adjustDateTime(value, amount, unit, 1n);
}

export function subtractFromDateTime(value: string, amount: number, unit: DateTimeUnit): string {
  return adjustDateTime(value, amount, unit, -1n);
}