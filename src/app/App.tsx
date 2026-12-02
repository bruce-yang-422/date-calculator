import { initialLocale, LocaleContext, saveLocale, translate, type Locale } from '../i18n/locale';
import { LanguageMenu } from '../components/LanguageMenu';
import { useEffect, useState } from 'react';
import { DateDiffPanel } from '../features/date-diff/DateDiffPanel';
import { DateOffsetPanel } from '../features/date-offset/DateOffsetPanel';
import '../styles/brand.css';
import '../styles/mobile.css';
import '../styles/result-actions.css';
import '../styles/language.css';
import '../styles/geo.css';

type Mode = 'diff' | 'offset';

export default function App() {
  const [locale, setLocale] = useState(initialLocale);
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  function changeLocale(value: Locale) {
    setLocale(value);
    saveLocale(value);
  }
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = locale === 'zh-TW'
      ? '日期計算器｜日期差、天數與日期加減'
      : translate(locale, 'title');
  }, [locale]);
  const [mode, setMode] = useState<Mode>('diff');
  const [seed, setSeed] = useState<string>();

  function continueWith(date: string) {
    setSeed(date);
    setMode('offset');
  }

  return (
    <LocaleContext.Provider value={locale}>
      <header>
        <div className="brand">
          <img className="brand-mark" src="./assets/logo.svg" alt="" width="40" height="40" />
          <div><strong>{t('title')}</strong>{locale === 'zh-TW' && <span>Date Calculator</span>}</div>
        </div>
        <LanguageMenu onChange={changeLocale} />
      </header>
      <main>
        <div className="hero">
          <h1>{t('heading')}</h1>
        </div>
        <nav className="tabs" aria-label={t('heading')}>
          <button type="button" aria-current={mode === 'diff' ? 'page' : undefined} onClick={() => setMode('diff')}>{t('diff')}</button>
          <button type="button" aria-current={mode === 'offset' ? 'page' : undefined} onClick={() => setMode('offset')}>{t('offset')}</button>
        </nav>
        {mode === 'diff' ? <DateDiffPanel onContinue={continueWith} /> : <DateOffsetPanel key={seed} seed={seed} />}
        <p className="disclaimer">{t('disclaimer')}</p>
      </main>
      <footer><span>{t('privacy')}</span><span>{t('range')}</span></footer>
    </LocaleContext.Provider>
  );
}
