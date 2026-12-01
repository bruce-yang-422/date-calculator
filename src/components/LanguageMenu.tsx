import { useEffect, useRef, useState } from 'react';
import { languages, type Locale, useLocale } from '../i18n/locale';

export function LanguageMenu({ onChange }: { onChange: (locale: Locale) => void }) {
  const { locale, t } = useLocale();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div className="language-picker" ref={root} onKeyDown={(event) => {
      if (open && event.key === 'Escape') { event.preventDefault(); close(); }
    }} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button ref={trigger} type="button" className="language-trigger" aria-label={t('language')}
        aria-expanded={open} aria-controls="languages" onClick={() => setOpen(!open)}>
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
          <path d="M3 12h18" />
        </svg>
      </button>
      <ul id="languages" className="language-options" hidden={!open}>
        {Object.entries(languages).map(([code, name]) => (
          <li key={code}><button type="button" lang={code} aria-pressed={code === locale}
            onClick={() => { onChange(code as Locale); close(); }}>
            {name}{code === locale && <span aria-hidden="true">✓</span>}
          </button></li>
        ))}
      </ul>
    </div>
  );
}
