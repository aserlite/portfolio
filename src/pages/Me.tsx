import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useMousePosition } from '../hooks/useMousePosition';
import { getImageUrl } from '../utils/assetUtils';
import { usePageMeta } from '../hooks/usePageMeta';
import ExperienceList from '../components/ExperienceList';
import styles from '../styles/pages/Me.module.css';

interface Passion {
  id: number;
  labelKey: 'me.passions.music' | 'me.passions.dev' | 'me.passions.cars' | 'me.passions.handball';
  image: string;
}

const PASSIONS: Passion[] = [
  { id: 1, labelKey: 'me.passions.music', image: '/images/dj.webp' },
  { id: 2, labelKey: 'me.passions.dev', image: '/images/web.webp' },
  { id: 3, labelKey: 'me.passions.cars', image: '/images/car.webp' },
  { id: 4, labelKey: 'me.passions.handball', image: '/images/hand.webp' },
];

export default function Me() {
  const { t } = useTranslation();
  const [hoveredPassion, setHoveredPassion] = useState<Passion | null>(null);
  const [randomRotation, setRandomRotation] = useState<number>(0);
  const { x, y } = useMousePosition();

  usePageMeta({
    title: t('me.metaTitle'),
    description: t('me.metaDescription'),
  });

  return (
    <section id="moi" className={styles.section}>
      <div className={styles.inner}>
        <h1 className={styles.heading}>{t('me.heading')}</h1>

        <p className={styles.intro}>
          {t('me.intro')}
        </p>

        <div className={styles.passions}>
          {PASSIONS.map((passion, i) => (
            <div
              key={passion.id}
              className={`${styles.passion}${hoveredPassion?.id === passion.id ? ` ${styles.passionActive}` : ''}`}
              onMouseEnter={() => {
                setHoveredPassion(passion);
                const angle = Math.random() * 30 - 15;
                setRandomRotation(angle);
              }}
              onMouseLeave={() => setHoveredPassion(null)}
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <span className={styles.label}>{t(passion.labelKey)}</span>
            </div>
          ))}
        </div>

        <p className={styles.outro}>
          {t('me.outroBefore')}{' '}
          <Link to="/contact" className={styles.outroLink}>
            {t('me.outroLink')}
          </Link>
          {t('me.outroAfter')}
        </p>

        <ExperienceList />
      </div>

      <div
        className={`${styles.floatingImageContainer} ${hoveredPassion ? styles.floatingImageVisible : ''}`}
        style={{ transform: `translate3d(${x}px, ${y}px, 0) rotate(${randomRotation}deg)` }}
        aria-hidden="true"
      >
        {hoveredPassion && (
          <img
            src={getImageUrl(hoveredPassion.image)}
            alt={t(hoveredPassion.labelKey)}
            className={styles.floatingImage}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
    </section>
  );
}
