import { useCallback, useState } from 'react';
import { profile } from '../data';

export function useResumeDownload() {
  const [status, setStatus] = useState<'idle' | 'checking' | 'missing'>('idle');

  const handleDownload = useCallback(async () => {
    setStatus('checking');
    try {
      const res = await fetch(profile.resumeUrl, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || contentType.includes('text/html')) {
        setStatus('missing');
        setTimeout(() => setStatus('idle'), 4500);
        return false;
      }
      const link = document.createElement('a');
      link.href = profile.resumeUrl;
      link.download = profile.resumeFileName;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setStatus('idle');
      return true;
    } catch {
      setStatus('missing');
      setTimeout(() => setStatus('idle'), 4500);
      return false;
    }
  }, []);

  return { status, handleDownload, dismiss: () => setStatus('idle') };
}
