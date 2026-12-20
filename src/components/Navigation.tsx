import { useState, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../contexts/ThemeContext';
import LanguageSwitcher from './LanguageSwitcher';
import styles from '../styles/components/Navigation.module.css';

const NAV_ITEMS = [
  { labelKey: 'nav.projects', to: '/projects' },
  { labelKey: 'nav.me', to: '/me' },
  { labelKey: 'nav.contact', to: '/contact' },
] as const;

export default function Navigation() {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  // Escape ferme le menu mobile et rend le focus au hamburger.
  useEffect(() => {
    if (!isMobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileOpen(false);
        hamburgerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileOpen]);

  return (
    <>
      <nav
        className={`${styles.nav}${isScrolled ? ` ${styles.navScrolled}` : ''}`}
      >
        <div className={styles.inner}>
          <Link to="/" className={styles.logo}>
            AC<span className={styles.logoDot}>.</span>
          </Link>

          <div className={styles.links}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.labelKey}
                to={item.to}
                className={({ isActive }) =>
                  `${styles.link}${isActive ? ` ${styles.linkActive}` : ''}`
                }
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
            <LanguageSwitcher />
            <button onClick={toggleTheme} className={styles.themeBtn}>
              {theme.charAt(0).toUpperCase() + theme.slice(1)}
            </button>
          </div>

          <button
            ref={hamburgerRef}
            className={`${styles.hamburger}${isMobileOpen ? ` ${styles.hamburgerOpen}` : ''}`}
            onClick={() => setIsMobileOpen((v) => !v)}
            aria-label={t('nav.menuToggle')}
            aria-expanded={isMobileOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        className={`${styles.mobile}${isMobileOpen ? ` ${styles.mobileVisible}` : ''}`}
        /* inert (React 19) : retiré du tab order ET de l'arbre a11y quand
           fermé, tout en préservant les animations CSS d'ouverture/fermeture.
           Remplace aria-hidden qui laissait les liens tabulables. */
        inert={!isMobileOpen}
      >
        <div className={styles.mobileLinks}>
          {NAV_ITEMS.map((item, i) => (
            <NavLink
              key={item.labelKey}
              to={item.to}
              className={styles.mobileLink}
              onClick={() => setIsMobileOpen(false)}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
          <LanguageSwitcher />
          <button
            onClick={toggleTheme}
            className={styles.themeBtnMobile}
            style={{ animationDelay: `${NAV_ITEMS.length * 0.08}s` }}
          >
            {t('nav.theme')}: {theme.charAt(0).toUpperCase() + theme.slice(1)}
          </button>
        </div>
      </div>
    </>
  );
}
