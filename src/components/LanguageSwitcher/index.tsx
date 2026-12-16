import { useTranslation } from 'react-i18next';
import { SUPPORTED_LANGUAGES, type SupportedLanguage } from '../../services/i18n';
import styles from '../../styles/components/LanguageSwitcher.module.css';

const LABELS: Record<SupportedLanguage, string> = { fr: 'FR', en: 'EN' };

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const active = i18n.language.startsWith('en') ? 'en' : 'fr';

  return (
    <div
      className={styles.switcher}
      role="group"
      aria-label={t('languageSwitcher.label')}
    >
      {SUPPORTED_LANGUAGES.map((lng) => (
        <button
          key={lng}
          type="button"
          className={`${styles.btn}${active === lng ? ` ${styles.btnActive}` : ''}`}
          aria-pressed={active === lng}
          onClick={() => i18n.changeLanguage(lng)}
        >
          {LABELS[lng]}
        </button>
      ))}
    </div>
  );
}
