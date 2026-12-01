import { createContext, useContext } from 'react';
import { messages } from './messages';

export const languages = {
  'zh-TW': '繁體中文',
  en: 'English',
  id: 'Bahasa Indonesia',
  vi: 'Tiếng Việt',
  th: 'ภาษาไทย',
  ja: '日本語',
  ko: '한국어',
  'zh-CN': '简体中文',
} as const;
export type Locale = keyof typeof languages;
export type Message = keyof typeof messages;
const locales = Object.keys(languages) as Locale[];
const preference = 'date-calculator-language';

export function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(preference);
    if (saved && locales.includes(saved as Locale)) return saved as Locale;
  } catch { /* Storage is optional. */ }
  for (const language of navigator.languages) {
    const tag = language.toLowerCase();
    if (tag.startsWith('zh')) return /hans|-(cn|sg|my)$/.test(tag) ? 'zh-CN' : 'zh-TW';
    const match = locales.find((locale) => locale === tag.split('-')[0]);
    if (match) return match;
  }
  return 'zh-TW';
}

export function saveLocale(locale: Locale) {
  try { localStorage.setItem(preference, locale); } catch { /* Storage is optional. */ }
}

export function translate(locale: Locale, key: Message, values: Record<string, string> = {}) {
  return messages[key][locales.indexOf(locale)].replace(/\{(\w+)\}/g, (_, name: string) => values[name] ?? '');
}

export const LocaleContext = createContext<Locale>('zh-TW');
export function useLocale() {
  const locale = useContext(LocaleContext);
  return { locale, t: (key: Message, values?: Record<string, string>) => translate(locale, key, values) };
}
