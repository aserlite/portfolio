import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import frTranslation from '../locales/fr/translation.json';
import enTranslation from '../locales/en/translation.json';

export const SUPPORTED_LANGUAGES = ['fr', 'en'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

const STORAGE_KEY = 'portfolio-lang';

function detectInitialLanguage(): SupportedLanguage {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'fr' || saved === 'en') return saved;

  const nav = navigator.language?.toLowerCase() ?? '';
  if (nav.startsWith('fr')) return 'fr';
  if (nav.startsWith('en')) return 'en';

  return 'fr';
}

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: frTranslation },
    en: { translation: enTranslation },
  },
  lng: detectInitialLanguage(),
  fallbackLng: 'fr',
  supportedLngs: [...SUPPORTED_LANGUAGES],
  interpolation: { escapeValue: false },
  returnNull: false,
});

function syncHtmlLang(lng: string): void {
  document.documentElement.lang = lng;
  // og:locale suit la langue active (fr_FR / en_US).
  const locale = lng.startsWith('en') ? 'en_US' : 'fr_FR';
  document
    .querySelector('meta[property="og:locale"]')
    ?.setAttribute('content', locale);
}

i18n.on('languageChanged', (lng) => {
  localStorage.setItem(STORAGE_KEY, lng);
  syncHtmlLang(lng);
});

syncHtmlLang(i18n.language);

export default i18n;
