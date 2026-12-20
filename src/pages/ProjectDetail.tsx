import { useParams, Link } from 'react-router-dom';
import { useState, useMemo, useRef, type RefObject } from 'react';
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
import Lightbox, { type LightboxImage } from '../components/Project/Lightbox';
import styles from '../styles/pages/ProjectDetail.module.css';

// Hors composant : mémorise le déclencheur de la lightbox pour restituer
// le focus à sa fermeture (les règles de pureté du render ne s'appliquent
// pas au code module).
function rememberTrigger(ref: RefObject<HTMLElement | null>, el: HTMLElement) {
  ref.current = el;
}

export default function ProjectDetail() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [activeImage, setActiveImage] = useState<LightboxImage | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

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
        onClick={(trigger) => {
          rememberTrigger(triggerRef, trigger);
          setActiveImage({
            src: getImageUrl(project.coverImage),
            alt: project.title,
          });
        }}
      />
      <ProjectDetailContent project={project} />
      <ProjectDetailGallery
        project={project}
        onImageClick={(trigger, src, alt) => {
          rememberTrigger(triggerRef, trigger);
          setActiveImage({ src, alt });
        }}
      />

      {activeImage && (
        <Lightbox
          image={activeImage}
          onClose={() => setActiveImage(null)}
          triggerRef={triggerRef}
        />
      )}
    </article>
  );
}
