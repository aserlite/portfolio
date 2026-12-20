import { usePrefersReducedMotion } from './usePrefersReducedMotion';
import { usePageVisibility } from './usePageVisibility';

/**
 * Pattern Dither généralisé : un fond animé ne bouge que si l'utilisateur
 * n'a PAS demandé la réduction de mouvement ET que l'onglet est visible.
 * false → frameloop="never" (+ frame statique unique via <StaticFrame />).
 * Sans préférence OS et onglet visible : true, comportement inchangé.
 */
export function useShouldAnimate(): boolean {
  const reduced = usePrefersReducedMotion();
  const visible = usePageVisibility();
  return !reduced && visible;
}
