import { useTranslation } from 'react-i18next';
import TypingText from '../components/TypingText';
import LatestProjects from '../components/LatestProjects';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../utils/assetUtils';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from '../styles/pages/Home.module.css';

export default function Home() {
  const { t } = useTranslation();

  usePageMeta({
    title: t('home.metaTitle'),
    description: t('home.metaDescription'),
  });

  return (
    <>
      <section id="accueil" className={styles.hero}>
        <div className={styles.inner}>

          <div className={styles.portrait} aria-hidden="true">
            {/* Image hero = LCP : eager + fetchpriority high (pas de lazy) */}
            <img
              src={getImageUrl('/images/acw.webp')}
              alt="Arthur Cuvillon"
              className={styles.portraitImg}
              fetchPriority="high"
            />
          </div>

          {/* Contenu texte */}
          <div className={styles.content}>
            <h1 className={styles.title}>
              Portfolio
              <br />
              <span className={styles.titleAccent}>Arthur</span>
              <br />
              Cuvillon
            </h1>

            <div className={styles.typing}>
              <TypingText />
            </div>

            <div className={styles.cta}>
              <Link to="/projects" className={`${styles.btn} ${styles.btnPrimary}`}>
                {t('home.ctaProjects')}
              </Link>
              <Link to="/contact" className={`${styles.btn} ${styles.btnGhost}`}>
                {t('home.ctaContact')}
              </Link>
            </div>
          </div>
        </div>

        <a href="#derniers-projets" className={styles.scrollHint}>
          <span className={styles.scrollHintText}>{t('home.scrollHint')}</span>
          <svg
            className={styles.scrollHintArrow}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 2v11M3.5 8.5 8 13l4.5-4.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </section>

      <LatestProjects />
    </>
  );
}
