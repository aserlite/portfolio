import { Suspense, lazy } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navigation from '../components/Navigation';
import { useTheme } from '../contexts/ThemeContext';

// Backgrounds chargés à la demande : three.js / R3F / drei restent hors du chunk initial.
const FluidBackground = lazy(() => import('../themes/fluid/FluidBackground'));
const BlueprintBackground = lazy(
  () => import('../themes/blueprint/BlueprintBackground')
);
const AsciiBackground = lazy(() => import('../themes/ascii/AsciiBackground'));
const LidarBackground = lazy(() => import('../themes/lidar/LidarBackground'));
const HighwayBackground = lazy(
  () => import('../themes/highway/HighwayBackground')
);
const KineticBackground = lazy(
  () => import('../themes/Kinetic/KineticBackground')
);
const DitherBackground = lazy(
  () => import('../themes/Dither/DitherBackground')
);

export default function MainLayout() {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const location = useLocation();

  const isDiscreet =
    location.pathname.startsWith('/projects') ||
    location.pathname.startsWith('/project') ||
    location.pathname.startsWith('/me');

  return (
    <div className="app-container">
      {/* Skip-link : premier élément focusable du layout, visible
          uniquement au focus clavier (CSS global .skip-link). */}
      <a href="#main-content" className="skip-link">
        {t('a11y.skipLink')}
      </a>
      {/* fallback null : les backgrounds sont en position fixed/absolute (z-index négatif),
          aucun layout shift pendant le chargement du chunk */}
      <Suspense fallback={null}>
        {theme === 'fluid' && <FluidBackground isDiscreet={isDiscreet} />}
        {theme === 'blueprint' && <BlueprintBackground />}
        {theme === 'ascii' && <AsciiBackground isDiscreet={isDiscreet} />}
        {theme === 'lidar' && <LidarBackground />}
        {theme === 'highway' && <HighwayBackground />}
        {theme === 'kinetic' && <KineticBackground />}
        {theme === 'dither' && <DitherBackground isDiscreet={isDiscreet} />}
      </Suspense>
      <Navigation />
      <main id="main-content" className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
