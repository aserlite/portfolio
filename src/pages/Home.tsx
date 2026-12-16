import { useTranslation } from 'react-i18next';
import TypingText from '../components/TypingText';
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
    <section id="accueil" className={styles.hero}>
      <div className={styles.inner}>

        <div className={styles.portrait} aria-hidden="true">
          <img src={getImageUrl('/images/acw.jpg')} alt="Arthur Cuvillon" className={styles.portraitImg} />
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
    </section>
  );
}
