import { useEffect } from 'react';
import { advance } from '@react-three/fiber';

/**
 * Rend UNE frame puis fige le canvas (à utiliser avec frameloop="never").
 * Les fonds WebGL l'utilisent sous prefers-reduced-motion : l'image reste
 * visible mais totalement statique (pattern Dither généralisé).
 */
export default function StaticFrame() {
  useEffect(() => {
    advance(0, true);
  }, []);

  return null;
}
