import { useLocale } from '../../i18n/locale';
import { useMemo, useState } from 'react';
import { Temporal } from '@js-temporal/polyfill';
import { DateField } from '../../components/DateField';
import { CopyButton } from '../../components/CopyButton';
import { diff, today } from '../../domain/date-engine';
import { duration, errorText, periodText } from '../../utils/format';

export function DateDiffPanel({ onContinue }: { onContinue: (date: string) => void }) {
  const { locale, t } = useLocale();
  const initial = today();
  const [start, setStart] = useState(initial);
  const [end, setEnd] = useState(() => Temporal.PlainDate.from(initial).add({ days: 7 }).toString());
  const [inclusive, setInclusive] = useState(false);
  const state = useMemo(() => { try { return { result: diff(start, end, inclusive), startError: '', endError: '' }; } catch (e) { let startError = ''; let endError = ''; try { diff(start, start); } catch (x) { startError = errorText(x, locale); } try { diff(end, end); } catch (x) { endError = errorText(x, locale); } return { result: null, startError, endError }; } }, [start, end, inclusive, locale]);
  const r = state.result;
  const direction = r?.direction === 1 ? t('later') : r?.direction === -1 ? t('earlier') : t('same');
  const count = r ? duration(r.count, 'days', locale) : '';
  const weeks = r ? periodText([[r.weeks, 'weeks'], [r.remainderDays, 'days']], locale) : '';
  const rule = t(inclusive ? 'inclusive' : 'exclusive');
  const copy = r ? [count, weeks, `${t('start')} · ${start}    ${t('end')} · ${end}`, direction, rule].join('\\n') : '';
  return <div className="workspace"><section className="input-card" aria-labelledby="diff-heading"><div className="eyebrow">{t('diff')}</div><h2 id="diff-heading">{t('diffHeading')}</h2><p className="intro">{t('diffIntro')}</p><DateField id="start" label={t('start')} value={start} error={state.startError} onChange={setStart} onToday={() => setStart(today())}/><button type="button" className="swap" onClick={() => { setStart(end); setEnd(start); }} aria-label={t('swap')}><span aria-hidden="true">⇅</span> {t('swap')}</button><DateField id="end" label={t('end')} value={end} error={state.endError} onChange={setEnd} onToday={() => setEnd(today())}/><details><summary>{t('rules')}</summary><label className="check"><input type="checkbox" checked={inclusive} onChange={e => setInclusive(e.target.checked)}/><span><strong>{t('inclusive')}</strong><small>{t('sameCounts')}</small></span></label></details></section><section className={`result-card ${!r ? 'invalid' : ''}`} aria-labelledby="diff-result"><div className="eyebrow">{t('result')}</div>{r ? <div aria-live="polite"><h2 id="diff-result" className="big-result"><strong>{count}</strong></h2><p className="sub-result">{weeks}</p><p className="direction"><span aria-hidden="true">{r.direction === -1 ? '←' : r.direction === 1 ? '→' : '•'}</span> {direction}</p><div className="explanation"><div><span>{t('period')}</span><strong>{periodText([[r.calendarPeriod.years, 'years'], [r.calendarPeriod.months, 'months'], [r.calendarPeriod.days, 'days']], locale)}</strong></div><div><span>{t('countRule')}</span><strong>{rule}</strong></div></div><div className="actions"><CopyButton text={copy} mode="diff"/><button type="button" className="secondary" onClick={() => onContinue(end)}>{t('continue')}</button></div></div> : <div aria-live="polite"><h2 id="diff-result">{t('invalid')}</h2><p>{t('invalidHint')}</p></div>}</section></div>;
}
