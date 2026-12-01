import { useLocale } from '../i18n/locale';
type Props = { id: string; label: string; value: string; error?: string; onChange: (value: string) => void; onToday: () => void };
export function DateField({ id, label, value, error, onChange, onToday }: Props) {
  const { t } = useLocale();
  return <div className="field"><label htmlFor={id}>{label}</label><div className="field-row"><input id={id} type="date" min="0001-01-01" max="9999-12-31" value={value} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} onChange={e => onChange(e.target.value)}/><button type="button" className="secondary compact" onClick={onToday}>{t('today')}</button></div>{error && <p className="error" id={`${id}-error`} role="alert">{error}</p>}</div>;
}
