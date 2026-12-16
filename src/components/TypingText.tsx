import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import styles from '../styles/components/TypingText.module.css';

export default function TypingText() {
  const { t, i18n } = useTranslation();
  const roles = t('home.typedWords', { returnObjects: true }) as string[];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Reset propre quand la langue change (évite un mot hybride FR/EN)
  // Pattern "adjust state during render" : pas d'effect, pas de setState synchrone
  const [prevLang, setPrevLang] = useState(i18n.language);
  if (prevLang !== i18n.language) {
    setPrevLang(i18n.language);
    setCurrentIndex(0);
    setDisplayText('');
    setIsDeleting(false);
  }

  useEffect(() => {
    const currentRole = roles[currentIndex % roles.length];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentIndex, roles]);

  return (
    <div className={styles.root}>
      <span className={styles.content}>
        {displayText}
        <span className={styles.cursor} aria-hidden="true" />
      </span>
    </div>
  );
}
