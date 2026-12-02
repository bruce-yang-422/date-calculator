import { useLocale } from '../i18n/locale';
import { useState } from 'react';
import { downloadResultImage, type ResultLines } from '../utils/download-result-image';
type Status = { key: 'copied' | 'copyError' | 'downloadError' } |
  { key: 'downloaded'; format: 'PNG' | 'JPG' };

export function CopyButton({ lines, mode }: { lines: ResultLines; mode: 'diff' | 'offset' }) {
  const { t } = useLocale();
  const [status, setStatus] = useState<Status | null>(null);
  async function copy() {
    let next: Status;
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      next = { key: 'copied' };
    } catch {
      next = { key: 'copyError' };
    }
    setStatus(next);
    window.setTimeout(() => setStatus((current) => current === next ? null : current), 2500);
  }
  async function download(format: 'png' | 'jpg') {
    try {
      await downloadResultImage(lines, format, { title: t('title'), mode: t(mode), basis: t('basis') }, mode);
      setStatus({ key: 'downloaded', format: format === 'png' ? 'PNG' : 'JPG' });
    } catch {
      setStatus({ key: 'downloadError' });
    }
  }

  return (
    <>
      <button type="button" className="primary" onClick={copy}>{t('copy')}</button>
      <button type="button" className="secondary" onClick={() => download('png')}>{t('download', { format: 'PNG' })}</button>
      <button type="button" className="secondary" onClick={() => download('jpg')}>{t('download', { format: 'JPG' })}</button>
      <span className="copy-status" role="status">
        {status && (status.key === 'downloaded' ? t(status.key, { format: status.format }) : t(status.key))}
      </span>
    </>
  );
}
