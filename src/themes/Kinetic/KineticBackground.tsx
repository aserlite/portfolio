import { useTranslation } from 'react-i18next';
import styles from './Kinetic.module.css';

const FALLBACK_WORDS = ['ASERLITE', 'HARDCORE', 'WEBGL', 'PHOTO'];

const LAYERS = ['layer1', 'layer2', 'layer3'] as const;

export default function KineticBackground() {
  const { t } = useTranslation();
  const translated = t('themes.kineticWords', { returnObjects: true }) as string[];
  const words = Array.isArray(translated) && translated.length > 0 ? translated : FALLBACK_WORDS;

  return (
    <div className={styles.root} aria-hidden="true">
      {LAYERS.map((layer) => (
        <div key={layer} className={`${styles.layer} ${styles[layer]}`}>
          <div className={styles.track}>
            {[0, 1].map((copy) => (
              <span key={copy} className={styles.seq}>
                {words.map((word) => (
                  <span key={word} className={styles.word}>
                    {word}
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
