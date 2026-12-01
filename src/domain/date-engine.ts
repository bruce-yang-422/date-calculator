import { Temporal } from '@js-temporal/polyfill';

export type Unit = 'days' | 'weeks' | 'months' | 'years';
export type Direction = 1 | -1;
export type Overflow = 'constrain' | 'reject';
const MIN = Temporal.PlainDate.from('0001-01-01');
const MAX = Temporal.PlainDate.from('9999-12-31');

function bounded(date: Temporal.PlainDate): Temporal.PlainDate {
  if (Temporal.PlainDate.compare(date, MIN) < 0 || Temporal.PlainDate.compare(date, MAX) > 0) throw new RangeError('DATE_RANGE');
  return date;
}

export function parseDate(value: string): Temporal.PlainDate {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('DATE_FORMAT');
  try { return bounded(Temporal.PlainDate.from(value, { overflow: 'reject' })); }
  catch (error) { if (error instanceof Error && ['DATE_FORMAT', 'DATE_RANGE'].includes(error.message)) throw error; throw new Error('DATE_INVALID'); }
}

export function today(timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone): string {
  return bounded(Temporal.Now.plainDateISO(timeZone)).toString();
}

export function diff(start: string, end: string, inclusive = false) {
  const a = parseDate(start); const b = parseDate(end);
  const signedDays = a.until(b, { largestUnit: 'day' }).days;
  const elapsedDays = Math.abs(signedDays);
  const direction = Math.sign(signedDays);
  const [lo, hi] = signedDays < 0 ? [b, a] : [a, b];
  const period = lo.until(hi, { largestUnit: 'year' });
  const count = elapsedDays + Number(inclusive);
  return { signedDays, elapsedDays, direction, count, weeks: Math.floor(count / 7), remainderDays: count % 7, calendarPeriod: { years: period.years, months: period.months, days: period.days } };
}

export function offset(start: string, direction: Direction, amount: number, unit: Unit, overflow: Overflow = 'constrain') {
  if (!Number.isSafeInteger(amount) || amount < 0 || amount > 3652058) throw new RangeError('AMOUNT_RANGE');
  const a = parseDate(start);
  let b: Temporal.PlainDate;
  try { b = bounded(a.add({ [unit]: direction * amount }, { overflow })); }
  catch (error) { if (error instanceof Error && error.message === 'DATE_RANGE') throw error; throw new RangeError(overflow === 'reject' ? 'OVERFLOW_REJECT' : 'DATE_RANGE'); }
  return { date: b.toString(), weekday: b.dayOfWeek, adjusted: (unit === 'months' || unit === 'years') && a.day !== b.day };
}
