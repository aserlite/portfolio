import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../services/i18n';
import { getProjects } from '../services/projectService';
import { getImageUrl } from '../utils/assetUtils';
import type { Project } from '../types/Project';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from '../styles/pages/Projects.module.css';

function Separator() {
  return (
    <div className={styles.separator} aria-hidden="true">
      <div className={styles.separatorLine} />
    </div>
  );
}

interface RowProps {
  project: Project;
  index: number;
}

function ProjectRow({ project, index }: RowProps) {
  const { t } = useTranslation();
  const isReversed = index % 2 !== 0;
  const CHARACTER_LIMIT = 150;
  const shouldTruncate = project.description.length > CHARACTER_LIMIT;

  const displayText = shouldTruncate
    ? `${project.description.slice(0, CHARACTER_LIMIT)}`
    : project.description;

  return (
    <div
      className={`${styles.row}${isReversed ? ` ${styles.rowReversed}` : ''}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className={styles.imageWrap}>
        <div className={styles.imageRatio}>
          <img
            src={getImageUrl(project.coverImage)}
            alt={project.title}
            className={styles.img}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <div className={`${styles.info}${isReversed ? ` ${styles.infoRight}` : ''}`}>
        <h2 className={styles.rowTitle}>{project.title}</h2>

        <ul className={styles.tags}>
          {project.tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>

        <p className={styles.desc}>
          {displayText}
          {shouldTruncate && (
            <Link to={`/project/${project.id}`} className={styles.seeMoreBtn}>
              {t('projects.seeMore')}
            </Link>
          )}
        </p>

        <div className={`${styles.rowLinks}${isReversed ? ` ${styles.rowLinksRight}` : ''}`}>
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.rowLink} ${styles.rowLinkPrimary}`}
            >
              {t('projects.viewProject')}
            </a>
          )}
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.rowLink}
            >
              GitHub
            </a>
          )}
          <Link to={`/project/${project.id}`} className={styles.rowLink}>
            {t('projects.detail')}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { t } = useTranslation();
  const lang = i18n.language;
  const allProjects = useMemo(() => getProjects(lang), [lang]);

  usePageMeta({
    title: t('projects.metaTitle'),
    description: t('projects.metaDescription'),
  });

  const categories = useMemo(
    () => [t('projects.filterAll'), ...Array.from(new Set(allProjects.flatMap((p) => p.tags)))],
    [allProjects, t],
  );

  const [activeFilter, setActiveFilter] = useState<string>(() => {
    return sessionStorage.getItem('projects-filter') ?? t('projects.filterAll');
  });

  const handleFilter = (cat: string) => {
    setActiveFilter(cat);
    sessionStorage.setItem('projects-filter', cat);
  };

  const filtered =
    activeFilter === t('projects.filterAll') || !categories.includes(activeFilter)
      ? allProjects
      : allProjects.filter((p) => p.tags.includes(activeFilter));

  return (
    <section id="projets" className={styles.section}>
      <div className={styles.inner}>
        <h1 className={styles.heading}>
          {t('projects.heading')}
          <br />
          <span className={styles.headingAccent}>{t('projects.headingAccent')}</span>
        </h1>

        <div className={styles.filters} role="group" aria-label={t('projects.filterAll')}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              className={`${styles.filterBtn}${activeFilter === cat ? ` ${styles.filterBtnActive}` : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div>
          {filtered.map((project, i) => (
            <div key={project.id}>
              <ProjectRow project={project} index={i} />
              {i < filtered.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
