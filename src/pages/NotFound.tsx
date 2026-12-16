import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from '../styles/pages/NotFound.module.css';

export default function NotFound() {
  const { t } = useTranslation();

  usePageMeta({ title: t('notFound.metaTitle') });

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            {t('notFound.title')}
            <br />
            <span className={styles.titleAccent}>{t('notFound.subtitle')}</span>
          </h1>
          <p className={styles.subtitle}>
            {t('notFound.description')}
          </p>
          <div className={styles.cta}>
            <Link to="/" className={`${styles.btn} ${styles.btnPrimary}`}>
              {t('notFound.cta')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
