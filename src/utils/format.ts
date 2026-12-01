import type { Unit } from '../domain/date-engine';
import { translate, type Locale } from '../i18n/locale';

function formatDate(value: string, locale: Locale, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(locale, { calendar: 'gregory', timeZone: 'UTC', ...options })
    .format(new Date(value + 'T00:00:00Z'));
}

export function longDate(value: string, locale: Locale) {
  return formatDate(value, locale, { year: 'numeric', month: 'long', day: 'numeric' });
}

export function weekday(value: string, locale: Locale) {
  return formatDate(value, locale, { weekday: 'long' });
}

export function duration(value: number, unit: Unit, locale: Locale) {
  const singular = { days: 'day', weeks: 'week', months: 'month', years: 'year' } as const;
  return new Intl.NumberFormat(locale, { style: 'unit', unit: singular[unit], unitDisplay: 'long' }).format(value);
}

export function periodText(parts: [number, Unit][], locale: Locale) {
  const nonzero = parts.filter(([value]) => value !== 0);
  if (!nonzero.length) return duration(0, 'days', locale);
  return new Intl.ListFormat(locale).format(nonzero.map(([value, unit]) => duration(value, unit, locale)));
}

export function errorText(error: unknown, locale: Locale) {
  const code = error instanceof Error ? error.message : '';
  if (code === 'DATE_FORMAT' || code === 'DATE_INVALID') return translate(locale, 'dateError');
  if (code === 'AMOUNT_RANGE') return translate(locale, 'amountError');
  if (code === 'OVERFLOW_REJECT') return translate(locale, 'reject');
  return translate(locale, 'rangeError');
}
