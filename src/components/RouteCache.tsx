import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Restauration de scroll par entrée d'historique (location.key).
// Stockage dans UNE clé sessionStorage (map JSON) avec purge FIFO :
// les anciennes versions créaient une clé `scroll-<key>` par navigation,
// qui s'accumulaient sans limite pendant la session.
const STORAGE_KEY = 'scrollPositions';
const MAX_ENTRIES = 50;

type ScrollMap = Record<string, number>;

function readScrollMap(): ScrollMap {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ScrollMap) : {};
  } catch {
    return {};
  }
}

function saveScroll(key: string, y: number): void {
  const map = readScrollMap();
  map[key] = y;
  const keys = Object.keys(map);
  if (keys.length > MAX_ENTRIES) {
    for (const oldKey of keys.slice(0, keys.length - MAX_ENTRIES)) {
      delete map[oldKey];
    }
  }
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Stockage plein ou indisponible : la restauration de scroll est
    // une optimisation, on ignore silencieusement.
  }
}

export default function RouteCache() {
  const location = useLocation();

  useEffect(() => {
    const saved: number | undefined = readScrollMap()[location.key];
    let timeoutId: number | undefined;

    if (saved !== undefined) {
      timeoutId = window.setTimeout(() => window.scrollTo(0, saved), 10);
    } else {
      window.scrollTo(0, 0);
    }

    return () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      saveScroll(location.key, window.scrollY);
    };
  }, [location.pathname, location.key]);

  return null;
}
