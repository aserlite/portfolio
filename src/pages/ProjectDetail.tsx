import { useParams, Link } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import i18n from '../services/i18n';
import { getProjectById } from '../services/projectService';
import { getImageUrl } from '../utils/assetUtils';
import { absoluteUrl } from '../utils/siteUrl';
import { usePageMeta } from '../hooks/usePageMeta';
import ProjectDetailHeader from '../components/Project/ProjectDetailHeader';
import ProjectDetailCover from '../components/Project/ProjectDetailCover';
import ProjectDetailContent from '../components/Project/ProjectDetailContent';
import ProjectDetailGallery from '../components/Project/ProjectDetailGallery';
import styles from '../styles/pages/ProjectDetail.module.css';

export default function ProjectDetail() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const lang = i18n.language;
  const project = useMemo(
    () => (id ? getProjectById(id, lang) : undefined),
    [id, lang]
  );

  usePageMeta({
    title: project ? project.title : t('projectDetail.metaFallbackTitle'),
    description: project
      ? project.description.slice(0, 160)
      : t('projectDetail.metaFallbackDescription'),
    // og:image = cover du projet, en URL absolue de production.
    image: project ? absoluteUrl(project.coverImage) : undefined,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveImage(null);
      }
    };
    if (activeImage) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImage]);

  useEffect(() => {
    if (activeImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeImage]);

  if (!id) return null;

  if (!project) {
    return (
      <div className="error-container">
        <h1>{t('projectDetail.notFoundTitle')}</h1>
        <p>{t('projectDetail.notFoundMessage', { id })}</p>
        <Link to="/projects" className={styles.backLink}>
          {t('projectDetail.back')}
        </Link>
      </div>
    );
  }

  return (
    <article className={styles.section}>
      <Link to="/projects" className={styles.backLink}>
        {t('projectDetail.back')}
      </Link>

      <ProjectDetailHeader project={project} />
      <ProjectDetailCover
        project={project}
        onClick={() => setActiveImage(getImageUrl(project.coverImage))}
      />
      <ProjectDetailContent project={project} />
      <ProjectDetailGallery
        project={project}
        onImageClick={(url) => setActiveImage(url)}
      />

      {activeImage &&
        createPortal(
          <div
            className={styles.modalOverlay}
            onClick={() => setActiveImage(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className={styles.modalContent}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImage}
                alt={t('projectDetail.zoomAlt')}
                className={styles.modalImage}
              />
              <button
                className={styles.modalClose}
                onClick={() => setActiveImage(null)}
                aria-label={t('projectDetail.closeModal')}
              >
                &times;
              </button>
            </div>
          </div>,
          document.body
        )}
    </article>
  );
}
