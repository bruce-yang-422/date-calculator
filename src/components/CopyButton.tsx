import { useLocale } from '../i18n/locale';
import { useState } from 'react';
import { downloadResultImage } from '../utils/download-result-image';
export function CopyButton({ text, mode }: { text: string; mode: 'diff' | 'offset' }) {
  const { t } = useLocale();
  const [status, setStatus] = useState('');
  async function copy() { try { await navigator.clipboard.writeText(text); setStatus(t('copied')); } catch { setStatus(t('copyError')); } window.setTimeout(() => setStatus(''), 2500); }
  async function download(format: 'png' | 'jpg') {
    try {
      await downloadResultImage(text, format, { title: t('title'), mode: t(mode), basis: t('basis') }, mode);
      setStatus(t('downloaded', { format: format.toUpperCase() }));
    } catch {
      setStatus(t('downloadError'));
    }
  }

  return (
    <>
      <button type="button" className="primary" onClick={copy}>{t('copy')}</button>
      <button type="button" className="secondary" onClick={() => download('png')}>{t('download', { format: 'PNG' })}</button>
      <button type="button" className="secondary" onClick={() => download('jpg')}>{t('download', { format: 'JPG' })}</button>
      <span className="copy-status" role="status">{status}</span>
    </>
  );
}
