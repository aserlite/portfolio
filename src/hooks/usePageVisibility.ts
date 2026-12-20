import { useEffect, useState } from 'react';

/**
 * true si l'onglet est visible. Listener live sur visibilitychange
 * (généralise le pattern inline du thème Dither).
 */
export function usePageVisibility(): boolean {
  const [visible, setVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return visible;
}
