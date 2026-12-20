import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../services/i18n';
import { getProjects } from '../services/projectService';
import { getImageUrl } from '../utils/assetUtils';
import styles from '../styles/components/LatestProjects.module.css';

const CHARACTER_LIMIT = 120;

export default function LatestProjects() {
  const { t } = useTranslation();
  const lang = i18n.language;
  // getProjects renvoie les projets du plus récent au plus ancien
  const latest = useMemo(() => getProjects(lang).slice(0, 3), [lang]);

  return (
    <section id="derniers-projets" className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.heading}>
          {t('home.latestHeading')}
          <br />
          <span className={styles.headingAccent}>{t('home.latestHeadingAccent')}</span>
        </h2>

        <div className={styles.grid}>
          {latest.map((project, index) => {
            const shouldTruncate = project.description.length > CHARACTER_LIMIT;
            const displayText = shouldTruncate
              ? `${project.description.slice(0, CHARACTER_LIMIT)}…`
              : project.description;

            return (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className={styles.card}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className={styles.imageWrap}>
                  <img
                    src={getImageUrl(project.coverImage)}
                    alt={project.title}
                    className={styles.img}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className={styles.info}>
                  <h3 className={styles.cardTitle}>{project.title}</h3>

                  <ul className={styles.tags}>
                    {project.tags.map((tag) => (
                      <li key={tag} className={styles.tag}>
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <p className={styles.desc}>{displayText}</p>

                  <span className={styles.cardLink}>{t('projects.detail')}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className={styles.more}>
          <Link to="/projects" className={`${styles.btn} ${styles.btnGhost}`}>
            {t('home.viewAllProjects')}
          </Link>
        </div>
      </div>
    </section>
  );
}
